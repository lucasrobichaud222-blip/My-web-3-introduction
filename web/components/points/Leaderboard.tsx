import type { Entry } from "@/lib/leaderboard";
import { POINTS_SYMBOL } from "@/lib/config";

type Props = { entries: Entry[] | null; failed: boolean; me: string };

const short = (address: string) => `${address.slice(0, 4)}…${address.slice(-4)}`;

/** Just draws the ranking it is given: loading, error, empty or the list. */
export function Leaderboard({ entries, failed, me }: Props) {
  return (
    <section aria-label="Leaderboard" className="border-4 border-ink bg-void p-3">
      <p className="mb-2 text-center font-title text-[10px] leading-6 text-sol-cyan">Leaderboard</p>
      {failed ? (
        <p role="alert" className="text-danger">Could not load the leaderboard. Reload to retry.</p>
      ) : entries === null ? (
        <p className="uc-blink text-center">Counting...</p>
      ) : entries.length === 0 ? (
        <p className="text-center text-frost/70">No points awarded yet.</p>
      ) : (
        <ol className="flex flex-col gap-1">
          {entries.map((entry, index) => (
            <li key={entry.address} className="flex items-center justify-between gap-2">
              <span title={entry.address}>
                <span className="mr-2 text-sol-green">{index === 0 ? "★" : `${index + 1}.`}</span>
                {short(entry.address)}
                {entry.address === me && <span className="ml-2 border-2 border-sol-green px-1 text-base text-sol-green">you</span>}
              </span>
              <span className="font-title text-xs">{entry.points} {POINTS_SYMBOL}</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
