// The club member. Slides between tiles with a CSS transition
// and swaps leg frames while walking.
import { PixelSprite } from "../art/PixelSprite";
import { CHARACTER_PALETTE, FRAMES } from "../art/characterFrames";
import { COLS, ROWS } from "../config/roomGrid";
import { STEP_MS } from "../hooks/useWalker";
import type { Facing, Tile } from "../types";

type Props = { pos: Tile; facing: Facing; walking: boolean; stepCount: number };

export function Character({ pos, facing, walking, stepCount }: Props) {
  const set = facing === "up" ? FRAMES.up : facing === "down" ? FRAMES.down : FRAMES.side;
  const frame = walking ? set[1 + (stepCount % 2)] : set[0];
  const flip = facing === "left";

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute"
      style={{
        left: `${(pos.x / COLS) * 100}%`,
        top: `${(pos.y / ROWS) * 100}%`,
        width: `${100 / COLS}%`,
        height: `${100 / ROWS}%`,
        zIndex: pos.y * 10 + 5, // in front of things on rows above
        transition: `left ${STEP_MS}ms linear, top ${STEP_MS}ms linear`,
      }}
    >
      {/* 16x20 box: the sprite pokes 4px above its tile, like a real head would. */}
      <svg viewBox="0 0 16 20" className="uc-crisp absolute left-0 w-full overflow-visible" style={{ top: "-25%", height: "125%" }}>
        <rect x={3} y={18} width={10} height={2} fill="#0d0b1f" opacity={0.35} />
        <g transform={flip ? "translate(16,0) scale(-1,1)" : undefined}>
          <PixelSprite rows={frame} palette={CHARACTER_PALETTE} x={2} y={3} />
        </g>
      </svg>
    </div>
  );
}
