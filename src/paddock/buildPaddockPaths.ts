import { Skia, type SkPath } from "@shopify/react-native-skia";

import type { StallMark } from "./paddockTypes";

export type PaddockPaths = {
  roof: SkPath;
  voidFill: SkPath;
  slab: SkPath;
  seam: SkPath;
  frame: SkPath;
  latch: SkPath;
  rail: SkPath;
};

function emptyPaths(): PaddockPaths {
  return {
    roof: Skia.PathBuilder.Make().build(),
    voidFill: Skia.PathBuilder.Make().build(),
    slab: Skia.PathBuilder.Make().build(),
    seam: Skia.PathBuilder.Make().build(),
    frame: Skia.PathBuilder.Make().build(),
    latch: Skia.PathBuilder.Make().build(),
    rail: Skia.PathBuilder.Make().build(),
  };
}

export function buildPaddockPaths(
  width: number,
  height: number,
  marks: readonly StallMark[],
): PaddockPaths {
  if (width < 8 || height < 48 || marks.length === 0) {
    return emptyPaths();
  }

  const count = marks.length;
  const side = width * 0.05;
  const gap = width * 0.028;
  const roofRise = Math.min(height * 0.07, 34);
  const railDrop = Math.min(height * 0.11, 46);
  const doorTop = roofRise;
  const doorH = height - doorTop - railDrop - 2;
  const doorW = (width - side * 2 - gap * (count - 1)) / count;
  if (doorW < 8 || doorH < 24) {
    return emptyPaths();
  }

  const roof = Skia.PathBuilder.Make();
  const voidFill = Skia.PathBuilder.Make();
  const slab = Skia.PathBuilder.Make();
  const seam = Skia.PathBuilder.Make();
  const frame = Skia.PathBuilder.Make();
  const latch = Skia.PathBuilder.Make();
  const rail = Skia.PathBuilder.Make();

  const roofLeft = side - 8;
  const roofRight = width - side + 8;
  roof.moveTo(roofLeft, doorTop);
  roof.lineTo(width / 2, 2);
  roof.lineTo(roofRight, doorTop);
  roof.close();

  marks.forEach((mark, index) => {
    const x = side + index * (doorW + gap);
    const post = Math.max(5, doorW * 0.11);
    const y = doorTop;
    const innerX = x + post + 1;
    const innerY = y + post;
    const innerW = doorW - post * 2 - 2;
    const innerH = doorH - post * 1.75;
    const splitY = y + doorH * 0.48;
    const splitH = Math.max(3, post * 0.32);

    frame.addRect(Skia.XYWHRect(x, y, post, doorH));
    frame.addRect(Skia.XYWHRect(x + doorW - post, y, post, doorH));
    frame.addRect(Skia.XYWHRect(x, y, doorW, post * 0.85));
    frame.addRect(Skia.XYWHRect(x, y + doorH - post * 0.7, doorW, post * 0.7));

    if (mark === "clear") {
      voidFill.addRect(Skia.XYWHRect(innerX, innerY, innerW, innerH));
      frame.addRect(Skia.XYWHRect(innerX, splitY, innerW, splitH));
      return;
    }

    slab.addRect(Skia.XYWHRect(innerX, innerY, innerW, innerH));
    seam.addRect(Skia.XYWHRect(innerX, splitY, innerW, splitH));
    const plank = Math.max(2, doorW * 0.025);
    seam.addRect(Skia.XYWHRect(innerX + innerW / 3, innerY, plank, innerH));
    seam.addRect(Skia.XYWHRect(innerX + (innerW / 3) * 2, innerY, plank, innerH));
    const latchSize = Math.min(18, innerW * 0.28);
    latch.addRect(
      Skia.XYWHRect(
        innerX + innerW - latchSize - 4,
        splitY - latchSize - 8,
        latchSize,
        latchSize,
      ),
    );
  });

  const railTop = doorTop + doorH + 3;
  const bar = Math.max(8, height * 0.02);
  const postW = Math.max(8, bar * 0.9);
  const postH = Math.max(12, railDrop - bar - 4);
  rail.addRect(Skia.XYWHRect(side, railTop, width - side * 2, bar));
  for (let index = 0; index <= count; index += 1) {
    const rawX = side + index * (doorW + gap) - postW / 2;
    const postX = Math.max(0, Math.min(rawX, width - postW));
    rail.addRect(Skia.XYWHRect(postX, railTop, postW, postH));
  }

  return {
    roof: roof.build(),
    voidFill: voidFill.build(),
    slab: slab.build(),
    seam: seam.build(),
    frame: frame.build(),
    latch: latch.build(),
    rail: rail.build(),
  };
}
