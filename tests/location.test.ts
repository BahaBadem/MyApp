import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import ts from "typescript";
import { hasCoordinates } from "../src/utils/maps.ts";
import { NearbyLocationError } from "../src/services/locationErrors.ts";

const source = readFileSync(new URL("../src/services/location.web.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS } }).outputText;
function browserLocation(geolocation: unknown, secure = true) {
  const exports: any = {};
  runInNewContext(compiled, { exports, navigator: { geolocation }, window: { isSecureContext: secure },
    require: (name: string) => name.includes("locationErrors") ? { NearbyLocationError } : { hasCoordinates } });
  return exports.locateOnce as () => Promise<{ latitude: number; longitude: number }>;
}

test("browser location is requested only when called and uses a fresh foreground position", async () => {
  let calls = 0;
  const locate = browserLocation({ getCurrentPosition(success: Function, _failure: Function, options: any) {
    calls++; assert.equal(options.maximumAge, 0); assert.equal(options.timeout, 20000);
    success({ coords: { latitude: 41, longitude: 29 } });
  } });
  assert.equal(calls, 0);
  const point = await locate();
  assert.equal(point.latitude, 41); assert.equal(point.longitude, 29); assert.equal(calls, 1);
});

test("denied, unavailable, timeout and invalid browser positions produce actionable errors", async () => {
  for (const [code, reason] of [[1, "denied"], [2, "unavailable"], [3, "timeout"]] as const) {
    const locate = browserLocation({ getCurrentPosition(_success: Function, failure: Function) { failure({ code }); } });
    await assert.rejects(locate(), (error: any) => error instanceof NearbyLocationError && error.reason === reason);
  }
  const invalid = browserLocation({ getCurrentPosition(success: Function) { success({ coords: { latitude: NaN, longitude: 29 } }); } });
  await assert.rejects(invalid(), (error: any) => error.reason === "unavailable");
  await assert.rejects(browserLocation(undefined)(), (error: any) => error.reason === "unavailable");
  await assert.rejects(browserLocation({}, false)(), (error: any) => error.reason === "unavailable");
});

const nativeSource = readFileSync(new URL("../src/services/location.ts", import.meta.url), "utf8");
const nativeCompiled = ts.transpileModule(nativeSource, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS } }).outputText;
function nativeLocation(overrides: Record<string, unknown> = {}, timers = { setTimeout, clearTimeout }) {
  const calls: string[] = [];
  const provider = {
    Accuracy: { Balanced: 3 },
    hasServicesEnabledAsync: async () => { calls.push("services"); return true; },
    requestForegroundPermissionsAsync: async () => { calls.push("permission"); return { granted: true }; },
    getCurrentPositionAsync: async (options: any) => {
      calls.push("position"); assert.equal(options.accuracy, 3);
      return { coords: { latitude: 41, longitude: 29 } };
    },
    ...overrides,
  };
  const exports: any = {};
  runInNewContext(nativeCompiled, { exports, ...timers, require: (name: string) => name === "expo-location" ? provider
    : name.includes("locationErrors") ? { NearbyLocationError } : { hasCoordinates } });
  return { calls, locate: exports.locateOnce as () => Promise<{ latitude: number; longitude: number }> };
}

test("native location checks services and permission before requesting a single position", async () => {
  const native = nativeLocation();
  assert.deepEqual(native.calls, []);
  const point = await native.locate();
  assert.equal(point.latitude, 41); assert.equal(point.longitude, 29);
  assert.deepEqual(native.calls, ["services", "permission", "position"]);
});

test("native denied permission or disabled services never start a location measurement", async () => {
  let measurements = 0;
  const getCurrentPositionAsync = async () => { measurements++; return { coords: { latitude: 41, longitude: 29 } }; };
  const denied = nativeLocation({ requestForegroundPermissionsAsync: async () => ({ granted: false }), getCurrentPositionAsync });
  await assert.rejects(denied.locate(), (error: any) => error.reason === "denied");
  const disabled = nativeLocation({ hasServicesEnabledAsync: async () => false, getCurrentPositionAsync });
  await assert.rejects(disabled.locate(), (error: any) => error.reason === "unavailable");
  assert.deepEqual(disabled.calls, []);
  assert.equal(measurements, 0);
});

test("native location rejects invalid results and times out without waiting for a stalled provider", async () => {
  const invalid = nativeLocation({ getCurrentPositionAsync: async () => ({ coords: { latitude: NaN, longitude: 29 } }) });
  await assert.rejects(invalid.locate(), (error: any) => error.reason === "unavailable");
  let delay = 0;
  const stalled = nativeLocation({ getCurrentPositionAsync: () => new Promise(() => {}) }, {
    setTimeout: ((fn: () => void, ms: number) => { delay = ms; return setTimeout(fn, 1); }) as typeof setTimeout,
    clearTimeout,
  });
  await assert.rejects(stalled.locate(), (error: any) => error.reason === "timeout");
  assert.equal(delay, 20000);
});
