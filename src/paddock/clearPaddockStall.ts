import type { PaddockStall } from "./paddockTypes";

export function clearPaddockStall(stalls: PaddockStall[]): PaddockStall[] {
  let last = -1;
  stalls.forEach((stall, index) => {
    if (stall.mark === "marked") {
      last = index;
    }
  });
  if (last < 0) {
    return stalls;
  }
  return stalls.map((stall, index) =>
    index === last ? { ...stall, mark: "clear" } : stall,
  );
}
