export type Weather = { temperature: number; code: number };
export function weatherKind(
  code: number,
): "clear" | "cloudy" | "foggy" | "rainy" | "snowy" {
  if (code === 0) return "clear";
  if (code <= 3) return "cloudy";
  if (code === 45 || code === 48) return "foggy";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "snowy";
  return "rainy";
}
export async function getIstanbulWeather(
  signal: AbortSignal,
): Promise<Weather> {
  const response = await fetch(
    "https://api.open-meteo.com/v1/forecast?latitude=41.0082&longitude=28.9784&current=temperature_2m,weather_code&timezone=Europe%2FIstanbul",
    { signal },
  );
  if (!response.ok) throw new Error("Weather unavailable");
  const data = await response.json();
  const temperature = data?.current?.temperature_2m;
  const code = data?.current?.weather_code;
  if (
    typeof temperature !== "number" ||
    typeof code !== "number" ||
    !Number.isFinite(temperature)
  )
    throw new Error("Invalid weather response");
  return { temperature: Math.round(temperature), code };
}
