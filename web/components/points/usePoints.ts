"use client";

import type { Address } from "@solana/kit";
import { useClient, useRequest } from "@solana/react";
import { useMemo } from "react";
import type { AppClient } from "@/app/providers";
import { POINTS_MINT } from "@/lib/config";
import { totalPoints } from "@/lib/points";

/** Reads my points from the chain. points is null until the answer arrives. */
export function usePoints(address: Address) {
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
  return {
    points: data ? totalPoints(data.value) : null,
    failed: Boolean(error),
    refresh: () => refresh(),
  };
}
