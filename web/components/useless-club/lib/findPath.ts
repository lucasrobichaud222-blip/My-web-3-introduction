// Finds the shortest walk between two tiles (breadth-first search).
// Returns the tiles to step on, not including the start, or null if unreachable.
import type { Tile } from "../types";

const STEPS = [
  { x: 1, y: 0 }, { x: -1, y: 0 }, { x: 0, y: 1 }, { x: 0, y: -1 },
];

export function findPath(blocked: boolean[][], from: Tile, to: Tile): Tile[] | null {
  if (blocked[to.y]?.[to.x] !== false) return null;
  const key = (t: Tile) => `${t.x},${t.y}`;
  const cameFrom = new Map<string, Tile | null>([[key(from), null]]);
  const queue: Tile[] = [from];

  while (queue.length) {
    const current = queue.shift()!;
    if (current.x === to.x && current.y === to.y) {
      // Walk backwards from the goal to rebuild the path.
      const path: Tile[] = [];
      for (let t: Tile | null = current; t && key(t) !== key(from); t = cameFrom.get(key(t)) ?? null)
        path.unshift(t);
      return path;
    }
    for (const s of STEPS) {
      const next = { x: current.x + s.x, y: current.y + s.y };
      if (blocked[next.y]?.[next.x] !== false || cameFrom.has(key(next))) continue;
      cameFrom.set(key(next), current);
      queue.push(next);
    }
  }
  return null;
}
