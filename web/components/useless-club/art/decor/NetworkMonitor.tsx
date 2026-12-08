// A wall screen showing the network: nodes, links and a little graph.
// Box: 2x2 tiles on the back wall.
import { C } from "../palette";

const NODES = [[8, 11], [15, 14], [22, 10], [11, 18], [21, 17]];
const LINKS = [[9, 12, 7, 1], [16, 12, 7, 1], [12, 12, 1, 7], [16, 15, 1, 3], [16, 18, 6, 1]];
const BARS = [3, 5, 4, 6, 5, 7, 6, 8];

export function NetworkMonitor() {
  return (
    <g>
      <rect x={2} y={7} width={28} height={21} fill={C.ink} />
      <rect x={3} y={8} width={26} height={19} fill={C.metal} />
      <rect x={4} y={9} width={24} height={17} fill="#06050e" />
      {LINKS.map(([x, y, w, h]) => <rect key={`${x}${y}`} x={x} y={y} width={w} height={h} fill={C.purple} opacity={0.6} />)}
      {NODES.map(([x, y], i) => (
        <rect key={i} className="uc-blink" style={{ animationDelay: `${i * 0.35}s` }} x={x} y={y} width={2} height={2} fill={i % 2 ? C.cyan : C.green} />
      ))}
      {BARS.map((h, i) => <rect key={i} x={5 + i * 3} y={25 - h / 2} width={2} height={h / 2} fill={C.green} opacity={0.7} />)}
      <rect x={14} y={28} width={4} height={2} fill={C.metalLight} />
    </g>
  );
}
