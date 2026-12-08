// Four glowing blocks linked together, purple fading to green,
// with a little data packet travelling along the links.
// Box: 4 tiles wide, 2 tall (sits on the back wall).
import { C } from "../palette";

const COLORS = [C.purple, "#7a6bff", C.cyan, C.green];

export function BlockChain() {
  return (
    <g>
      {COLORS.map((color, i) => {
        const x = 3 + i * 16;
        return (
          <g key={i}>
            {i < 3 && <rect x={x + 11} y={15} width={5} height={2} fill={C.frost} opacity={0.35} />}
            <rect className="uc-pulse" style={{ animationDelay: `${i * 0.6}s` }} x={x - 2} y={8} width={15} height={15} fill={color} opacity={0.3} />
            <rect x={x} y={10} width={11} height={11} fill={C.ink} />
            <rect x={x + 1} y={11} width={9} height={9} fill={color} />
            <rect x={x + 1} y={11} width={9} height={2} fill={C.frost} opacity={0.5} />
            <rect x={x + 3} y={14} width={5} height={4} fill={C.ink} opacity={0.55} />
            <rect x={x + 4} y={15} width={3} height={1} fill={color} />
          </g>
        );
      })}
      <rect className="uc-travel" x={5} y={15} width={3} height={2} fill={C.frost} />
      {/* Cable down to the validator racks. */}
      <rect x={59} y={21} width={1} height={11} fill={C.green} opacity={0.6} />
    </g>
  );
}
