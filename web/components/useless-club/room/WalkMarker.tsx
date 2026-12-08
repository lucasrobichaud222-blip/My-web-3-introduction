// A small hopping green arrow showing where the character is heading.
import { COLS, ROWS } from "../config/roomGrid";
import type { Tile } from "../types";

export function WalkMarker({ tile }: { tile: Tile }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute flex items-center justify-center"
      style={{ left: `${(tile.x / COLS) * 100}%`, top: `${(tile.y / ROWS) * 100}%`, width: `${100 / COLS}%`, height: `${100 / ROWS}%`, zIndex: tile.y * 10 + 1 }}
    >
      <svg viewBox="0 0 16 16" className="uc-crisp uc-hop h-full w-full">
        <rect x={4} y={11} width={8} height={2} fill="#9945ff" opacity={0.6} />
        <rect x={5} y={3} width={6} height={2} fill="#14f195" />
        <rect x={6} y={5} width={4} height={2} fill="#14f195" />
        <rect x={7} y={7} width={2} height={2} fill="#14f195" />
      </svg>
    </div>
  );
}
