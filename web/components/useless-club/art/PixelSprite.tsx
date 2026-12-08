import type { ReactElement } from "react";
// Draws a picture from rows of letters, one letter per pixel.
// "." is see-through; other letters are looked up in the palette.
type Props = { rows: string[]; palette: Record<string, string>; x?: number; y?: number };

export function PixelSprite({ rows, palette, x = 0, y = 0 }: Props) {
  const rects: ReactElement[] = [];
  rows.forEach((row, ry) => {
    // Merge runs of the same colour into one wide rectangle.
    let start = 0;
    for (let rx = 1; rx <= row.length; rx++) {
      if (row[rx] === row[start]) continue;
      const color = palette[row[start]];
      if (color) rects.push(<rect key={`${ry}-${start}`} x={x + start} y={y + ry} width={rx - start} height={1} fill={color} />);
      start = rx;
    }
  });
  return <g>{rects}</g>;
}
