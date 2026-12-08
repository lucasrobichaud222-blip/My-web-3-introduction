// The empty room: raised tech floor with glowing circuit traces,
// a dark panelled back wall with a neon strip, side walls and a doorway.
import type { ReactElement } from "react";
import { COLS, ROWS, TILE } from "../config/roomGrid";
import { C } from "./palette";

const W = COLS * TILE;
const H = ROWS * TILE;

// Circuit traces on the floor: [x1, y1, x2, y2] in pixels, one colour each.
const TRACES: { color: string; lines: number[][]; nodes: number[][] }[] = [
  { color: C.green, lines: [[150, 150, 216, 150], [216, 72, 216, 150]], nodes: [[148, 148], [214, 70]] },
  { color: C.purple, lines: [[40, 150, 104, 150], [40, 120, 40, 150]], nodes: [[102, 148], [38, 118]] },
  { color: C.cyan, lines: [[136, 40, 136, 56], [136, 56, 184, 56]], nodes: [[134, 38], [182, 54]] },
];

export function WallsAndFloor() {
  const tiles: ReactElement[] = [];
  for (let ty = 2; ty < ROWS - 1; ty++)
    for (let tx = 1; tx < COLS - 1; tx++) {
      const x = tx * TILE, y = ty * TILE;
      const vent = (tx * 7 + ty * 3) % 11 === 0; // a few perforated vent tiles
      tiles.push(
        <g key={`${tx}-${ty}`}>
          <rect x={x} y={y} width={TILE} height={TILE} fill={C.deck} />
          <rect x={x} y={y} width={TILE} height={1} fill="#201c3d" />
          <rect x={x} y={y} width={1} height={TILE} fill="#201c3d" />
          <rect x={x} y={y + TILE - 1} width={TILE} height={1} fill="#0c0a19" />
          <rect x={x + TILE - 1} y={y} width={1} height={TILE} fill="#0c0a19" />
          {vent && [4, 7, 10].map((vy) => <rect key={vy} x={x + 4} y={y + vy} width={8} height={1} fill="#0c0a19" />)}
        </g>,
      );
    }

  const seams: ReactElement[] = [];
  for (let x = TILE; x < W - TILE; x += 16) seams.push(<rect key={x} x={x} y={7} width={1} height={22} fill={C.seam} />);

  return (
    <g>
      <defs>
        <linearGradient id="uc-neon" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={C.purple} />
          <stop offset="0.55" stopColor={C.cyan} />
          <stop offset="1" stopColor={C.green} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={C.ink} />
      {tiles}
      {TRACES.map((t, i) => (
        <g key={i} fill={t.color}>
          {t.lines.map(([x1, y1, x2, y2]) => (
            <rect key={`${x1}${y1}`} x={x1} y={y1} width={Math.max(1, x2 - x1)} height={Math.max(1, y2 - y1)} opacity={0.45} />
          ))}
          {t.nodes.map(([x, y]) => (
            <rect key={`${x}${y}`} className="uc-pulse" style={{ animationDelay: `${i * 0.5}s` }} x={x} y={y} width={5} height={5} />
          ))}
        </g>
      ))}

      {/* Back wall: dark panels, neon strip on top, light strip at the floor. */}
      <rect x={TILE} y={0} width={W - 2 * TILE} height={2 * TILE} fill={C.wall} />
      {seams}
      <rect x={TILE} y={17} width={W - 2 * TILE} height={1} fill={C.seam} />
      <rect x={TILE} y={0} width={W - 2 * TILE} height={5} fill={C.ink} />
      <rect x={TILE} y={5} width={W - 2 * TILE} height={2} fill="url(#uc-neon)" />
      <rect x={TILE} y={28} width={W - 2 * TILE} height={4} fill="#0a0916" />
      <rect x={TILE} y={28} width={W - 2 * TILE} height={1} fill={C.green} opacity={0.7} />
      <rect x={TILE} y={32} width={W - 2 * TILE} height={3} fill={C.green} opacity={0.08} />

      {/* Side and bottom walls, seen from above, with a purple inner edge. */}
      <rect x={TILE - 2} y={5} width={2} height={H - TILE - 5} fill={C.purpleDark} />
      <rect x={W - TILE} y={5} width={2} height={H - TILE - 5} fill={C.purpleDark} />
      <rect x={TILE - 2} y={H - TILE} width={W - 2 * TILE + 4} height={2} fill={C.purpleDark} />

      {/* Doorway with a gradient threshold and two little lights. */}
      <rect x={7 * TILE} y={H - TILE} width={2 * TILE} height={TILE} fill="#000" />
      <rect x={7 * TILE} y={H - TILE} width={2 * TILE} height={2} fill="url(#uc-neon)" />
      <rect x={7 * TILE - 3} y={H - TILE + 3} width={2} height={2} className="uc-blink" fill={C.green} />
      <rect x={9 * TILE + 1} y={H - TILE + 3} width={2} height={2} className="uc-blink" fill={C.green} />
    </g>
  );
}
