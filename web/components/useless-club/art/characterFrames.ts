// Pixel drawings of the club member (12 wide, 16 tall): dark hoodie,
// purple drawstrings, a green visor. Each direction has a stand frame
// and two step frames for walking.
import { C } from "./palette";

export const CHARACTER_PALETTE: Record<string, string> = {
  k: C.ink, // outline
  h: "#2a2048", // hair
  s: "#f2c79b", // skin
  v: C.green, // visor
  j: "#1f1a3a", // hoodie
  t: C.purple, // trim and drawstrings
  g: C.green, // chest badge
  p: "#0f0d1f", // trousers
  o: C.frost, // trainers
};

const FRONT_TOP = [
  "...kkkkkk...", "..khhhhhhk..", ".khhhhhhhhk.", ".khhhhhhhhk.",
  ".khsssssshk.", ".kvvvvvvvvk.", ".kssssssssk.", "..kssssssk..",
  ".kjjtjjtjjk.", "kjjjttggjjjk", "ksjjjjjjjjsk", "kkjjjjjjjjkk", ".kppppppppk.",
];
const BACK_TOP = [
  "...kkkkkk...", "..khhhhhhk..", ".khhhhhhhhk.", ".khhhhhhhhk.",
  ".khhhhhhhhk.", ".kvhhhhhhvk.", ".kshhhhhhsk.", "..kssssssk..",
  ".kjttttttjk.", "kjjjjjjjjjjk", "ksjjjjjjjjsk", "kkjjjjjjjjkk", ".kppppppppk.",
];
const SIDE_TOP = [
  "...kkkkkk...", "..khhhhhhk..", "..khhhhhhhk.", "..khhhhhhhk.",
  "..khhsssssk.", "..khvvvvvvk.", "..khsssssk..", "...kssssk...",
  "..kjjjtjjk..", "..kjjjjjjk..", "..kjjsjjjk..", "..kjjjjjjk..", "..kppppppk..",
];

// Legs: standing, left foot forward, right foot forward.
const FRONT_LEGS = [
  [".kppk..kppk.", ".kook..kook.", "..kk....kk.."],
  ["..kpk..kppk.", "..kok..kook.", "...k....kk.."],
  [".kppk..kpk..", ".kook..kok..", "..kk....k..."],
];
const SIDE_LEGS = [
  ["...kppppk...", "...koook....", "...kkkkk...."],
  ["..kpk.kpk...", ".kok...kok..", ".kk.....kk.."],
  ["...kpkpk....", "...kokok....", "...kk.kk...."],
];

export const FRAMES = {
  down: FRONT_LEGS.map((legs) => [...FRONT_TOP, ...legs]),
  up: FRONT_LEGS.map((legs) => [...BACK_TOP, ...legs]),
  side: SIDE_LEGS.map((legs) => [...SIDE_TOP, ...legs]),
};
