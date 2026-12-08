// A clickable object: a real <button> so Tab + Enter work too.
// Shows its name in a little tag on hover or keyboard focus.
import { COLS, ROWS } from "../config/roomGrid";
import type { RoomObject } from "../types";

type Props = { object: RoomObject; onActivate: (button: HTMLButtonElement) => void };

export function RoomObjectButton({ object, onActivate }: Props) {
  const { x, y, w, h, name, Art } = object;
  return (
    <button
      type="button"
      aria-label={`Open ${name}`}
      onClick={(e) => { e.stopPropagation(); onActivate(e.currentTarget); }}
      className="group absolute cursor-pointer outline-none"
      style={{
        left: `${(x / COLS) * 100}%`,
        top: `${(y / ROWS) * 100}%`,
        width: `${(w / COLS) * 100}%`,
        height: `${(h / ROWS) * 100}%`,
        zIndex: (y + h - 1) * 10,
      }}
    >
      <span className="block h-full w-full group-hover:brightness-125 group-focus-visible:brightness-125">
        <Art />
      </span>
      {/* Dashed green frame when focused with the keyboard. */}
      <span aria-hidden className="pointer-events-none absolute -inset-1 hidden border-2 border-dashed border-sol-green group-focus-visible:block" />
      <span
        aria-hidden
        className="pointer-events-none absolute -top-2 left-1/2 hidden -translate-x-1/2 -translate-y-full whitespace-nowrap border-2 border-ink bg-void px-2 py-1 font-title text-[8px] text-sol-green shadow-[2px_2px_0_0_#9945ff] group-hover:block group-focus-visible:block sm:text-[10px]"
      >
        {name}
      </span>
    </button>
  );
}
