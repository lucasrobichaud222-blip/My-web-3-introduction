// One note on the board: text, short author address, time.
import { formatTime, shortAddress } from "../lib/format";
import type { Note } from "../types";

const COLORS = ["bg-sol-violet", "bg-sol-green", "bg-sol-cyan"];

export function StickyNote({ note, index }: { note: Note; index: number }) {
  return (
    <li className={`relative border-4 border-ink p-3 pt-4 text-ink shadow-hard-sm ${COLORS[index % COLORS.length]}`}>
      <span aria-hidden className="absolute -top-2 left-1/2 h-3 w-3 -translate-x-1/2 border-2 border-ink bg-sol-purple" />
      <p className="break-words">{note.text}</p>
      <p className="mt-2 flex justify-between gap-2 text-base opacity-75">
        <span title={note.author}>{shortAddress(note.author)}</span>
        <time dateTime={note.time.toISOString()} suppressHydrationWarning>{formatTime(note.time)}</time>
      </p>
    </li>
  );
}
