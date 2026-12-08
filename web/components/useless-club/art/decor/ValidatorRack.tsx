// A validator server rack with blinking lights. Box: 1x2 tiles.
import { C } from "../palette";

export function ValidatorRack() {
  const rows = [0, 1, 2, 3, 4];
  return (
    <g>
      <rect className="uc-rise" x={4} y={2} width={1} height={1} fill={C.green} />
      <rect className="uc-rise" style={{ animationDelay: "0.9s" }} x={11} y={3} width={1} height={1} fill={C.purple} />
      <rect x={1} y={3} width={14} height={29} fill={C.ink} />
      <rect x={2} y={4} width={12} height={27} fill={C.metal} />
      <rect x={2} y={4} width={12} height={2} fill={C.purple} />
      {rows.map((i) => (
        <g key={i}>
          <rect x={3} y={8 + i * 4} width={10} height={3} fill={C.void} />
          <rect className="uc-blink" style={{ animationDelay: `${i * 0.27}s` }} x={4} y={9 + i * 4} width={1} height={1} fill={i % 2 ? C.purple : C.green} />
          <rect x={6} y={9 + i * 4} width={6} height={1} fill={C.seam} />
        </g>
      ))}
      <rect x={1} y={32} width={14} height={2} fill={C.ink} opacity={0.5} />
    </g>
  );
}
