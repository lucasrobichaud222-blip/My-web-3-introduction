// The room is a grid of 16x16 "pixel" tiles. Walls run around the edge.
import type { Tile } from "../types";

export const TILE = 16; // art pixels per tile
export const COLS = 16;
export const ROWS = 11;
export const WALL_ROWS_TOP = 2; // the back wall is two tiles tall

/** Where the character appears when the room loads. */
export const START_TILE: Tile = { x: 7, y: 8 };

/** True for wall tiles (top wall, bottom wall, left and right walls). */
export function isWall({ x, y }: Tile): boolean {
  return y < WALL_ROWS_TOP || y >= ROWS - 1 || x <= 0 || x >= COLS - 1;
}
