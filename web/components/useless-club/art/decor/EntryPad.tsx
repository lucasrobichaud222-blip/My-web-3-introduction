// The glowing entry pad in front of the door. Box: 2x1 tiles.
import { C } from "../palette";

export function EntryPad() {
  return (
    <g>
      <rect x={2} y={4} width={28} height={11} fill={C.ink} />
      <rect x={3} y={5} width={26} height={9} fill="#100d20" />
      <rect x={3} y={6} width={26} height={1} fill={C.purple} />
      <rect x={3} y={9} width={26} height={1} fill={C.cyan} />
      <rect className="uc-pulse" x={3} y={12} width={26} height={1} fill={C.green} />
    </g>
  );
}
