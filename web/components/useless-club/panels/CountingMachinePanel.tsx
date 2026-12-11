// Points counter: how many club points I own, and a way to send some.
import type { PanelProps } from "../types";

export function CountingMachinePanel({ data }: PanelProps) {
  const { points, pointsSymbol = "LBN", sendPointsSlot, awardPointsSlot, leaderboardSlot } = data;
  return (
    <div className="flex flex-col gap-4">
      <div className="border-4 border-ink bg-void p-4 text-center">
        <p className="font-title text-[10px] leading-6 text-sol-cyan">Your points</p>
        <p aria-live="polite" className="mt-2">
          {points == null ? (
            <span className="uc-blink">Counting...</span>
          ) : (
            <span className="uc-grad-text font-title text-2xl">{points} {pointsSymbol}</span>
          )}
        </p>
      </div>
      <p className="text-frost/70">Club points for learning only. They cannot be sold or traded.</p>
      {leaderboardSlot}
      {awardPointsSlot}
      {sendPointsSlot}
    </div>
  );
}
