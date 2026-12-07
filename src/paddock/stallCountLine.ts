const COUNT_WORDS = ["No", "One", "Two", "Three", "Four"] as const;

export function stallCountLine(marked: number): string {
  if (marked <= 0) {
    return "No stall is marked";
  }
  if (marked === 1) {
    return "One stall is marked";
  }
  const word = COUNT_WORDS[marked] ?? String(marked);
  return `${word} stalls are marked`;
}
