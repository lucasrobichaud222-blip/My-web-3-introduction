"use client";

import { useClient, useRequest } from "@solana/react";
import { useCallback } from "react";
import type { AppClient } from "@/app/providers";
import { GUESTS, POINTS_MINT } from "@/lib/config";
import { readLeaderboard } from "@/lib/leaderboard";

/** The club's ranking. entries is null until the answer arrives. */
export function useLeaderboard() {
  const client = useClient<AppClient>();
  const load = useCallback(
    (signal: AbortSignal) => readLeaderboard(client.rpc, GUESTS, POINTS_MINT, signal),
    [client],
  );
  const { data, error, refresh } = useRequest(load);
  return { entries: data ?? null, failed: Boolean(error), refresh: () => refresh() };
}
