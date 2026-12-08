import { paddockColors } from "../theme/paddockTheme";
import type { PaddockStall } from "./paddockTypes";
import { stallCountLine } from "./stallCountLine";

function escapePaddockPage(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function renderPaddockPage(stalls: readonly PaddockStall[], markedCount: number): string {
  const rows = stalls
    .map((stall) => {
      const state = stall.mark === "marked" ? "Marked" : "Clear";
      return `<li><span>${escapePaddockPage(stall.label)}</span><em>${state}</em></li>`;
    })
    .join("");

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>
  body { margin: 0; padding: 24px 20px 48px; background: ${paddockColors.field}; color: ${paddockColors.navy}; font-family: sans-serif; }
  h1 { font-size: 28px; margin: 0 0 8px; }
  .lead { color: ${paddockColors.teal}; font-size: 16px; margin: 0; }
  ul { list-style: none; padding: 0; margin: 16px 0 0; }
  li { padding: 12px 0; border-top: 1px solid rgba(8,72,134,0.2); font-size: 18px; font-weight: 700; }
  em { font-style: normal; display: block; margin-top: 2px; color: ${paddockColors.teal}; font-size: 14px; font-weight: 600; }
</style>
</head>
<body>
  <h1>The stalls</h1>
  <p class="lead">${escapePaddockPage(stallCountLine(markedCount))}</p>
  <ul>${rows}</ul>
</body>
</html>`;
}
