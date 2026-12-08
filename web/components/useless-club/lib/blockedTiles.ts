// Builds a yes/no map of tiles the character cannot step on.
import { COLS, ROWS, isWall } from "../config/roomGrid";

type Box = { x: number; y: number; w: number; h: number; blocks: boolean };

export function buildBlockedGrid(items: Box[]): boolean[][] {
  // Start with walls...
  const grid = Array.from({ length: ROWS }, (_, y) =>
    Array.from({ length: COLS }, (_, x) => isWall({ x, y })),
  );
  // ...then add every solid object or decoration.
  for (const item of items) {
    if (!item.blocks) continue;
    for (let y = item.y; y < item.y + item.h; y++)
      for (let x = item.x; x < item.x + item.w; x++)
        if (grid[y]?.[x] !== undefined) grid[y][x] = true;
  }
  return grid;
}
