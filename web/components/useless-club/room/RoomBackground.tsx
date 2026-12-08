// One SVG with the walls, floor and every decoration.
import { WallsAndFloor } from "../art/WallsAndFloor";
import { COLS, ROWS, TILE } from "../config/roomGrid";
import { ROOM_DECOR } from "../config/roomDecor";

export function RoomBackground() {
  return (
    <svg viewBox={`0 0 ${COLS * TILE} ${ROWS * TILE}`} className="uc-crisp absolute inset-0 h-full w-full" aria-hidden>
      <WallsAndFloor />
      {ROOM_DECOR.map(({ id, x, y, Art }) => (
        <g key={id} transform={`translate(${x * TILE} ${y * TILE})`}>
          <Art />
        </g>
      ))}
    </svg>
  );
}
