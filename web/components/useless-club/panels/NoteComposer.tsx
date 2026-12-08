// The "write a note" box. Keeps the text if posting fails.
import { useRef, useState } from "react";
import { PixelButton } from "../ui/PixelButton";

const MAX = 140;

export function NoteComposer({ onPostNote }: { onPostNote: (text: string) => Promise<void> }) {
  const [text, setText] = useState("");
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const left = MAX - text.length;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim() || posting) return;
    setPosting(true);
    setError(null);
    try {
      await onPostNote(text.trim());
      setText(""); // only cleared on success
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not pin your note. Try again.");
    } finally {
      setPosting(false);
      inputRef.current?.focus(); // keep keyboard users in the box
    }
  }

  return (
    <form onSubmit={submit} className="border-4 border-ink bg-void p-3">
      <label htmlFor="uc-note" className="font-title text-[10px] text-sol-cyan">Write a note</label>
      <textarea
        ref={inputRef}
        id="uc-note"
        value={text}
        maxLength={MAX}
        rows={3}
        onChange={(e) => setText(e.target.value)}
        readOnly={posting}
        placeholder="Say something useless..."
        className="mt-2 w-full resize-none border-4 border-ink bg-frost p-2 text-ink placeholder:text-ink/50 focus-visible:outline-4 focus-visible:outline-sol-cyan read-only:opacity-70"
        aria-describedby="uc-note-warning uc-note-count"
      />
      <p id="uc-note-warning" className="mt-2 border-2 border-sol-violet px-2 text-sol-violet">
        ⚠ Public forever: notes can&apos;t be edited or deleted.
      </p>
      {error && <p role="alert" className="mt-2 border-2 border-danger px-2 text-danger">✖ {error}</p>}
      <div className="mt-3 flex items-center justify-between gap-3">
        <span id="uc-note-count" className={left <= 10 ? "text-danger" : "text-frost/70"}>{left} left</span>
        <PixelButton type="submit" disabled={!text.trim() || posting}>
          {posting ? "Pinning..." : "Pin my note"}
        </PixelButton>
      </div>
    </form>
  );
}
