// A projector in the middle of the pad with a floating block above it.
// Box: 1x1 tile.
import { C } from "../palette";

export function HoloProjector() {
  return (
    <g>
      <rect x={5} y={-2} width={6} height={12} fill={C.cyan} opacity={0.15} />
      <g className="uc-hop">
        <rect x={5} y={-6} width={6} height={6} fill={C.ink} />
        <rect x={6} y={-5} width={4} height={4} fill={C.green} />
        <rect x={6} y={-5} width={4} height={1} fill={C.frost} opacity={0.6} />
        <rect x={9} y={-4} width={1} height={3} fill={C.purple} />
      </g>
      <rect x={3} y={9} width={10} height={6} fill={C.ink} />
      <rect x={4} y={10} width={8} height={4} fill={C.metalLight} />
      <rect x={6} y={9} width={4} height={1} fill={C.cyan} />
    </g>
  );
}
