// The points counter: a money-counting machine in Solana colours.
// A hopper of bills on top, a display, the three-bar logo, and bills coming out. Box: 2x2 tiles.
import { C } from "../palette";

export function CountingMachineArt() {
  return (
    <svg viewBox="0 0 32 32" className="uc-crisp block h-full w-full">
      <rect x={2} y={30} width={30} height={2} fill={C.ink} opacity={0.5} />
      {/* Input hopper with a stack of bills. */}
      <rect x={3} y={2} width={16} height={10} fill={C.ink} />
      <rect x={4} y={3} width={14} height={8} fill="#06050e" />
      <rect x={5} y={4} width={12} height={2} fill={C.green} />
      <rect x={5} y={6} width={12} height={2} fill={C.greenDark} />
      <rect x={5} y={8} width={12} height={2} fill={C.green} />
      <rect x={10} y={4} width={2} height={6} fill={C.purple} />
      {/* Body. */}
      <rect x={0} y={10} width={32} height={20} fill={C.ink} />
      <rect x={1} y={11} width={30} height={18} fill={C.metal} />
      <rect x={1} y={11} width={30} height={1} fill={C.metalLight} />
      <rect x={1} y={12} width={30} height={1} fill={C.purple} />
      {/* The three-bar Solana-style logo. */}
      <polygon points="6,15 17,15 15,17 4,17" fill={C.purple} />
      <polygon points="4,19 15,19 17,21 6,21" fill={C.cyan} />
      <polygon points="6,23 17,23 15,25 4,25" fill={C.green} />
      {/* Display. */}
      <rect x={19} y={14} width={11} height={7} fill={C.ink} />
      <rect x={20} y={15} width={9} height={5} fill="#06050e" />
      <rect x={21} y={16} width={2} height={3} fill={C.green} />
      <rect x={24} y={16} width={2} height={3} fill={C.green} />
      <rect className="uc-blink" x={27} y={16} width={1} height={3} fill={C.green} />
      {/* Bills coming out of the slot. */}
      <rect x={19} y={23} width={12} height={4} fill={C.ink} />
      <rect x={20} y={24} width={10} height={2} fill={C.green} />
      <rect x={24} y={24} width={2} height={2} fill={C.purple} />
    </svg>
  );
}
