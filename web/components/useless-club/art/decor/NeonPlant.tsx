// A plant in a dark planter with a green light strip. Box: 1x1 tile.
import { C } from "../palette";

export function NeonPlant() {
  return (
    <g>
      <rect x={3} y={-4} width={2} height={6} fill={C.greenDark} />
      <rect x={11} y={-3} width={2} height={6} fill={C.greenDark} />
      <rect x={6} y={-6} width={4} height={8} fill={C.green} />
      <rect x={2} y={1} width={12} height={4} fill={C.greenDark} />
      <rect x={5} y={0} width={6} height={3} fill={C.green} />
      <rect x={3} y={5} width={10} height={9} fill={C.ink} />
      <rect x={4} y={5} width={8} height={8} fill={C.metal} />
      <rect x={4} y={10} width={8} height={1} fill={C.green} />
      <rect x={3} y={14} width={11} height={2} fill={C.ink} opacity={0.5} />
    </g>
  );
}
