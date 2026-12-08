// Moves the character tile by tile along a path, then calls onArrive.
import { useCallback, useEffect, useRef, useState } from "react";
import { findPath } from "../lib/findPath";
import type { Facing, Tile } from "../types";

export const STEP_MS = 170; // time per tile (also used by the CSS transition)

function directionOf(from: Tile, to: Tile): Facing {
  if (to.x > from.x) return "right";
  if (to.x < from.x) return "left";
  return to.y > from.y ? "down" : "up";
}

export function useWalker(blocked: boolean[][], start: Tile) {
  const [pos, setPos] = useState(start);
  const [facing, setFacing] = useState<Facing>("down");
  const [walking, setWalking] = useState(false);
  const [stepCount, setStepCount] = useState(0); // drives the leg animation
  const posRef = useRef(start);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  /** Start walking. Returns false if the tile can't be reached. */
  const walkTo = useCallback(
    (target: Tile, onArrive?: () => void) => {
      window.clearTimeout(timer.current); // a new click cancels the old walk
      const path = findPath(blocked, posRef.current, target);
      if (!path) return false;

      let i = 0;
      const step = () => {
        if (i >= path.length) {
          setWalking(false);
          onArrive?.();
          return;
        }
        const next = path[i++];
        setFacing(directionOf(posRef.current, next));
        posRef.current = next;
        setPos(next);
        setStepCount((n) => n + 1);
        timer.current = window.setTimeout(step, STEP_MS);
      };
      setWalking(path.length > 0);
      step();
      return true;
    },
    [blocked],
  );

  return { pos, facing, walking, stepCount, walkTo, setFacing };
}
