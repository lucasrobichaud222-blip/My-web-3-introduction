// The holographic notice board on the back wall. Box: 3x2 tiles.
import { C } from "../palette";

const NOTES = [
  { x: 7, y: 13, c: C.violet }, { x: 16, y: 12, c: C.green }, { x: 26, y: 14, c: C.cyan },
  { x: 35, y: 12, c: C.violet }, { x: 11, y: 20, c: C.cyan }, { x: 22, y: 20, c: C.green }, { x: 32, y: 20, c: C.green },
];

export function NoticeBoardArt() {
  return (
    <svg viewBox="0 0 48 32" className="uc-crisp block h-full w-full">
      <rect className="uc-pulse" x={0} y={5} width={48} height={25} fill={C.cyan} opacity={0.25} />
      <rect x={2} y={7} width={44} height={21} fill={C.ink} />
      <rect x={3} y={8} width={42} height={19} fill="#0d0b1c" />
      <rect x={3} y={8} width={14} height={2} fill={C.purple} />
      <rect x={17} y={8} width={14} height={2} fill={C.cyan} />
      <rect x={31} y={8} width={14} height={2} fill={C.green} />
      {NOTES.map((n) => (
        <g key={`${n.x}${n.y}`}>
          <rect x={n.x} y={n.y} width={6} height={5} fill={n.c} />
          <rect x={n.x + 1} y={n.y + 2} width={4} height={1} fill={C.ink} opacity={0.5} />
        </g>
      ))}
    </svg>
  );
}
