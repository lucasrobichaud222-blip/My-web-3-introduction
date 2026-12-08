// A glowing floor platform: dark plate, purple ring, dashed green ring,
// cyan corner brackets. Box: 5x4 tiles.
import { C } from "../palette";

export function HoloPad() {
  const corners = [[4, 4, 1, 1], [72, 4, -1, 1], [4, 56, 1, -1], [72, 56, -1, -1]];
  return (
    <g>
      <rect x={2} y={2} width={76} height={60} fill="#100d20" />
      <rect x={2} y={2} width={76} height={60} fill="none" stroke={C.purpleDark} strokeWidth={1} />
      <rect className="uc-pulse" x={12} y={10} width={56} height={44} fill="none" stroke={C.purple} strokeWidth={2} />
      <rect x={20} y={18} width={40} height={28} fill="none" stroke={C.green} strokeWidth={1} strokeDasharray="4 3" opacity={0.8} />
      {corners.map(([x, y, sx, sy]) => (
        <g key={`${x}${y}`} fill={C.cyan}>
          <rect x={sx > 0 ? x : x - 4} y={sy > 0 ? y : y + 3} width={8} height={1} />
          <rect x={sx > 0 ? x : x + 3} y={sy > 0 ? y : y - 4} width={1} height={8} />
        </g>
      ))}
    </g>
  );
}
