"use client";

import type { Address } from "@solana/kit";
import { Leaderboard } from "./Leaderboard";
import { PointsBalance } from "./PointsBalance";
import { SendPoints } from "./SendPoints";
import { useLeaderboard } from "./useLeaderboard";
import { usePoints } from "./usePoints";

/** Reads my points once, then shares the number with the balance and the Send box. */
export function PointsPanel({ address }: { address: Address }) {
  const { points, failed, refresh: refreshMine } = usePoints(address);
  const board = useLeaderboard();
  const refresh = () => {
    refreshMine();
    board.refresh();
  };

  return (
    <>
      <section className="border-4 border-frost/40 p-4">
        <p className="mb-2">Your points</p>
        <PointsBalance points={points} failed={failed} onRetry={refresh} />
      </section>
      <Leaderboard entries={board.entries} failed={board.failed} me={address} />
      {points !== null && <SendPoints address={address} balance={points} onSent={refresh} />}
    </>
  );
}
