export type StallMark = "marked" | "clear";

export type PaddockStall = {
  id: string;
  label: string;
  mark: StallMark;
};
