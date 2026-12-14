export class NearbyLocationError extends Error {
  reason: "denied" | "unavailable" | "timeout";
  constructor(reason: "denied" | "unavailable" | "timeout") { super(reason); this.reason = reason; }
}
