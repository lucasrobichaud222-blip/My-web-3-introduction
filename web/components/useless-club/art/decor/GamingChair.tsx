// The chair behind the front desk, black with purple stripes. Box: 1x1 tile.
import { C } from "../palette";

export function GamingChair() {
  return (
    <g>
      <rect x={3} y={1} width={10} height={13} fill={C.ink} />
      <rect x={4} y={2} width={8} height={5} fill={C.metal} />
      <rect x={5} y={2} width={1} height={5} fill={C.purple} />
      <rect x={10} y={2} width={1} height={5} fill={C.purple} />
      <rect x={4} y={8} width={8} height={5} fill={C.metalLight} />
      <rect x={7} y={3} width={2} height={1} fill={C.green} />
    </g>
  );
}
