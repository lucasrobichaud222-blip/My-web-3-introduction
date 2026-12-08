// The front desk terminal: two monitors (code and a chart),
// a glowing keyboard and a purple light strip. Box: 3x2 tiles.
import { C } from "../palette";

export function FrontDeskArt() {
  const code = [[6, 3, 6], [6, 5, 9], [8, 7, 5]];
  const bars = [3, 5, 4, 6];
  return (
    <svg viewBox="0 0 48 32" className="uc-crisp block h-full w-full">
      <rect x={2} y={28} width={46} height={4} fill={C.ink} opacity={0.5} />
      <rect x={0} y={4} width={48} height={26} fill={C.ink} />
      <rect x={1} y={5} width={46} height={12} fill={C.metal} />
      <rect x={1} y={5} width={46} height={1} fill={C.metalLight} />
      <rect x={1} y={17} width={46} height={1} fill={C.purple} />
      <rect x={1} y={18} width={46} height={11} fill="#120f24" />
      <rect x={14} y={21} width={20} height={2} fill={C.purple} />
      <rect x={14} y={23} width={20} height={2} fill={C.green} />
      {/* Left monitor: green code. */}
      <rect x={4} y={0} width={16} height={11} fill={C.ink} />
      <rect x={5} y={1} width={14} height={8} fill="#06050e" />
      {code.map(([x, y, w]) => <rect key={y} x={x} y={y} width={w} height={1} fill={C.green} />)}
      <rect className="uc-blink" x={14} y={7} width={1} height={1} fill={C.green} />
      {/* Right monitor: purple chart. */}
      <rect x={24} y={0} width={16} height={11} fill={C.ink} />
      <rect x={25} y={1} width={14} height={8} fill="#06050e" />
      {bars.map((h, i) => <rect key={i} x={27 + i * 3} y={9 - h} width={2} height={h} fill={i === 3 ? C.green : C.purple} />)}
      {/* Keyboard. */}
      <rect x={16} y={12} width={16} height={4} fill={C.ink} />
      <rect x={17} y={13} width={14} height={2} fill={C.cyan} opacity={0.55} />
    </svg>
  );
}
