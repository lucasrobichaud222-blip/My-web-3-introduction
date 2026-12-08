// Notice board: all notes (newest first) plus the composer.
import { NoteComposer } from "./NoteComposer";
import { StickyNote } from "./StickyNote";
import type { PanelProps } from "../types";

export function NoticeBoardPanel({ data }: PanelProps) {
  const { notes, notesLoading, notesError, onPostNote } = data;
  const sorted = [...notes].sort((a, b) => b.time.getTime() - a.time.getTime());

  return (
    <div className="flex flex-col gap-4">
      <NoteComposer onPostNote={onPostNote} />
      <section aria-label="Pinned notes" aria-busy={notesLoading}>
        {notesLoading ? (
          <p className="uc-blink py-6 text-center text-sol-cyan">Loading notes...</p>
        ) : notesError ? (
          <p role="alert" className="border-4 border-danger p-3 text-danger">✖ {notesError}</p>
        ) : sorted.length === 0 ? (
          <p className="border-4 border-dashed border-frost/40 py-6 text-center text-frost/70">No notes yet. Be the first!</p>
        ) : (
          <ul className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
            {sorted.map((note, i) => <StickyNote key={note.id} note={note} index={i} />)}
          </ul>
        )}
      </section>
    </div>
  );
}
