import { isAddress, type Address, type GetTokenAccountsByOwnerApi, type Rpc } from "@solana/kit";
import { totalPoints } from "./points.ts";

export type Entry = { address: string; points: number };

/** Biggest balance first. Equal balances keep a steady order (by address). Never changes the input. */
export function rankByPoints(entries: readonly Entry[]): Entry[] {
  return [...entries].sort((a, b) => b.points - a.points || a.address.localeCompare(b.address));
}

/**
 * The club's leaderboard: each guest's points, biggest first, without the empty ones.
 * One request at a time, because the free RPC node limits how fast we may ask.
 */
export async function readLeaderboard(
  rpc: Rpc<GetTokenAccountsByOwnerApi>,
  guests: readonly string[],
  mint: Address,
  abortSignal: AbortSignal,
): Promise<Entry[]> {
  const entries: Entry[] = [];
  for (const guest of guests) {
    if (!isAddress(guest)) continue; // skip typos in the guest list
    const accounts = await rpc
      .getTokenAccountsByOwner(guest, { mint }, { encoding: "jsonParsed", commitment: "confirmed" })
      .send({ abortSignal });
    entries.push({ address: guest, points: totalPoints(accounts.value) });
  }
  return rankByPoints(entries).filter((entry) => entry.points > 0);
}
