// Shared types for the Useless Club room.
import type { ComponentType, ReactNode } from "react";

/** One sticky note on the notice board. */
export type Note = { id: string; author: string; text: string; time: Date };

/** Everything the room needs from the outside world (wallet, chain...). */
export type ClubRoomProps = {
  notes: Note[];
  onPostNote: (text: string) => Promise<void>; // may throw: we show the error
  address: string;
  balance: number | null; // null = still loading
  onDisconnect: () => void;
  /** Club points (e.g. LBN). null = still loading. */
  points?: number | null;
  pointsSymbol?: string;
  /** The "send points" form, built outside the room because it needs the wallet. */
  sendPointsSlot?: ReactNode;
  /** The "award points" form. It shows itself only to the mint authority. */
  awardPointsSlot?: ReactNode;
  /** The club leaderboard, built outside the room because it reads the chain. */
  leaderboardSlot?: ReactNode;
  /** Optional extras for nicer states. */
  notesLoading?: boolean;
  notesError?: string | null;
};

/** A square on the room grid (column x, row y). */
export type Tile = { x: number; y: number };

export type Facing = "up" | "down" | "left" | "right";

/** Props every object panel receives. */
export type PanelProps = { data: ClubRoomProps; onClose: () => void };

/** A clickable object in the room. Add new ones in config/roomObjects.tsx. */
export type RoomObject = {
  id: string;
  name: string; // shown as label and panel title
  x: number; // left tile
  y: number; // top tile
  w: number; // width in tiles
  h: number; // height in tiles
  blocks: boolean; // can the character walk through it?
  standAt: Tile; // where the character stands to use it
  face: Facing; // which way the character looks when using it
  Art: ComponentType; // SVG drawing, w*16 by h*16 pixels
  Panel: ComponentType<PanelProps>; // what opens
};

/** A non-clickable decoration (couch, plant...). */
export type RoomDecor = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  blocks: boolean;
  Art: ComponentType;
};
