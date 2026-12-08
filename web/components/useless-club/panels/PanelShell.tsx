// The pop-up window every object opens in.
// Handles: title, close button, Escape key, click-outside, keeping Tab inside.
import { useEffect, useId, useRef, type ReactNode } from "react";

type Props = { title: string; onClose: () => void; children: ReactNode };

export function PanelShell({ title, onClose, children }: Props) {
  const titleId = useId();
  const boxRef = useRef<HTMLDivElement>(null);

  // Move keyboard focus into the panel when it opens.
  useEffect(() => {
    const first = boxRef.current?.querySelector<HTMLElement>("textarea, button, [href], input");
    first?.focus();
  }, []);

  // Escape closes the panel, wherever focus happens to be.
  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onEsc);
    return () => document.removeEventListener("keydown", onEsc);
  }, [onClose]);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key !== "Tab" || !boxRef.current) return;
    // Keep Tab cycling inside the panel.
    const items = boxRef.current.querySelectorAll<HTMLElement>("textarea, button:not([disabled]), [href], input");
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
  }

  return (
    <div className="fixed inset-0 z-[1000] flex items-end justify-center bg-ink/70 p-0 sm:items-center sm:p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        ref={boxRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onKeyDown={onKeyDown}
        className="flex max-h-[88vh] w-full flex-col border-4 border-ink bg-deck text-frost shadow-neon sm:max-w-xl"
      >
        <header className="flex items-center justify-between gap-3 relative border-b-4 border-ink bg-void px-4 py-3">
          <h2 id={titleId} className="uc-grad-text font-title text-xs sm:text-sm">{title}</h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="border-4 border-ink bg-frost px-2 font-title text-[10px] leading-5 text-ink shadow-hard-sm focus-visible:outline-4 focus-visible:outline-sol-cyan"
          >
            X
          </button>
          {/* Solana gradient line under the title bar. */}
          <span aria-hidden className="absolute inset-x-0 -bottom-1 h-1 bg-gradient-to-r from-sol-purple via-sol-cyan to-sol-green" />
        </header>
        <div className="overflow-y-auto p-4 font-pixel text-xl leading-tight">{children}</div>
      </div>
    </div>
  );
}
