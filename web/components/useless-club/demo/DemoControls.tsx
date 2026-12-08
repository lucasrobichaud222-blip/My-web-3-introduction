// Preview-only switches to try every state (loading, empty, errors).
export type DemoState = { notes: "normal" | "empty" | "loading" | "error"; balanceLoading: boolean; postFails: boolean };

type Props = { state: DemoState; onChange: (s: DemoState) => void };

export function DemoControls({ state, onChange }: Props) {
  const pill = "border-2 border-ink px-2 py-1 shadow-hard-sm";
  return (
    <fieldset className="border-4 border-dashed border-frost/30 p-3 font-pixel text-lg text-frost/80">
      <legend className="px-2 font-title text-[9px] text-frost/60">Preview controls (fake data)</legend>
      <div className="flex flex-wrap items-center gap-2">
        <span>Notes:</span>
        {(["normal", "empty", "loading", "error"] as const).map((n) => (
          <button key={n} onClick={() => onChange({ ...state, notes: n })} className={`${pill} ${state.notes === n ? "bg-sol-cyan text-ink" : "bg-deck"}`}>{n}</button>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-4">
        <label className="flex items-center gap-2"><input type="checkbox" className="h-4 w-4 accent-sol-cyan" checked={state.balanceLoading} onChange={(e) => onChange({ ...state, balanceLoading: e.target.checked })} />Balance loading</label>
        <label className="flex items-center gap-2"><input type="checkbox" className="h-4 w-4 accent-sol-cyan" checked={state.postFails} onChange={(e) => onChange({ ...state, postFails: e.target.checked })} />Next pin fails</label>
      </div>
    </fieldset>
  );
}
