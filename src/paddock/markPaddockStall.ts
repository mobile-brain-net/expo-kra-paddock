import type { PaddockStall } from "./paddockTypes";

export function markPaddockStall(stalls: PaddockStall[]): PaddockStall[] {
  const index = stalls.findIndex((stall) => stall.mark === "clear");
  if (index < 0) {
    return stalls;
  }
  return stalls.map((stall, place) =>
    place === index ? { ...stall, mark: "marked" } : stall,
  );
}
