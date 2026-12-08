// A neon sign of a wallet keychain: ring, wallet tag and key.
// Box: 2x2 tiles on the back wall.
import { PixelSprite } from "../PixelSprite";
import { C } from "../palette";

const PICTURE = [
  "......rrr.......",
  ".....r...r......",
  ".....r...r......",
  "......rrr.......",
  ".......r........",
  "....wwwwwww.....",
  "...wmmmmmmmw....",
  "...wmmmmmmmgg...",
  "...wmmmmmmmgg...",
  "...wmmmmmmmw....",
  "....wwwwwww.....",
  ".......r........",
  ".......ccc......",
  ".......cc.......",
  ".......ccc......",
];

export function WalletSign() {
  return (
    <g>
      <rect className="uc-pulse" x={3} y={6} width={26} height={24} fill={C.purple} opacity={0.3} />
      <rect x={5} y={8} width={22} height={20} fill={C.ink} />
      <rect x={6} y={9} width={20} height={18} fill={C.void} />
      <PixelSprite rows={PICTURE} palette={{ r: C.green, w: C.violet, m: C.purple, g: C.green, c: C.cyan }} x={8} y={11} />
    </g>
  );
}
