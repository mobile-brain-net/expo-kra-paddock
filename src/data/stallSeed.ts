import type { PaddockStall } from "../paddock/paddockTypes";

export const STALL_COUNT = 4;

export function seedPaddockStalls(): PaddockStall[] {
  return Array.from({ length: STALL_COUNT }, (_, index) => {
    const place = index + 1;
    return {
      id: `stall-${place}`,
      label: `Stall ${place}`,
      mark: index === 0 ? "marked" : "clear",
    };
  });
}

export function isPaddockRail(value: unknown): value is PaddockStall[] {
  if (!Array.isArray(value) || value.length !== STALL_COUNT) {
    return false;
  }
  return value.every((row, index) => {
    if (!row || typeof row !== "object") {
      return false;
    }
    const stall = row as Partial<PaddockStall>;
    const place = index + 1;
    return (
      stall.id === `stall-${place}` &&
      stall.label === `Stall ${place}` &&
      (stall.mark === "marked" || stall.mark === "clear")
    );
  });
}
