"use client";

import type { Address } from "@solana/kit";
import { useClient, useRequest } from "@solana/react";
import { useMemo } from "react";
import type { AppClient } from "@/app/providers";
import { POINTS_MINT } from "@/lib/config";
import { totalPoints } from "@/lib/points";
import { PointsBalance } from "./PointsBalance";
import { SendPoints } from "./SendPoints";

/** Reads my points once, then shares the number with the balance and the Send box. */
export function PointsPanel({ address }: { address: Address }) {
  const client = useClient<AppClient>();
  // Ask the RPC node: "which token accounts does this wallet own for MY token?"
  // jsonParsed makes the node write the amount in plain numbers for us.
  const request = useMemo(
    () =>
      client.rpc.getTokenAccountsByOwner(
        address,
        { mint: POINTS_MINT },
        { encoding: "jsonParsed", commitment: "confirmed" },
      ),
    [client, address],
  );
  const { data, error, refresh } = useRequest(request);
  const points = data ? totalPoints(data.value) : null;

  return (
    <>
      <section className="border-4 border-frost/40 p-4">
        <p className="mb-2">Your points</p>
        <PointsBalance points={points} failed={Boolean(error)} onRetry={() => refresh()} />
      </section>
      {points !== null && <SendPoints address={address} balance={points} onSent={() => refresh()} />}
    </>
  );
}
