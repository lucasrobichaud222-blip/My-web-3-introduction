// A square floor seat with a neon edge. Box: 1x1 tile.
import { C } from "../palette";

export function FloorSeat({ color }: { color: string }) {
  return (
    <g>
      <rect x={2} y={3} width={12} height={11} fill={C.ink} />
      <rect x={3} y={4} width={10} height={9} fill={C.metal} />
      <rect x={3} y={12} width={10} height={1} fill={color} />
      <rect x={3} y={4} width={1} height={9} fill={color} opacity={0.6} />
      <rect x={5} y={6} width={6} height={4} fill={C.metalLight} />
    </g>
  );
}
