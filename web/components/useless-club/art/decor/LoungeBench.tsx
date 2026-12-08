// A dark lounge bench against the left wall with a purple light edge.
// Box: 1x3 tiles.
import { C } from "../palette";

export function LoungeBench() {
  return (
    <g>
      <rect x={1} y={1} width={15} height={46} fill={C.ink} />
      <rect x={2} y={2} width={5} height={44} fill={C.metal} />
      <rect x={7} y={4} width={8} height={40} fill={C.metalLight} />
      <rect x={7} y={23} width={8} height={1} fill={C.metal} />
      <rect x={14} y={4} width={1} height={40} fill={C.purple} />
      <rect x={9} y={8} width={4} height={4} fill={C.green} />
      <rect x={9} y={34} width={4} height={4} fill={C.purple} />
    </g>
  );
}
