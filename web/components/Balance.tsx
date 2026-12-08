"use client";

import type { Address } from "@solana/kit";
import { useClient, useRequest } from "@solana/react";
import { useMemo } from "react";
import type { AppClient } from "@/app/providers";
import { FAUCET_URL } from "@/lib/config";

const LAMPORTS_PER_SOL = 1_000_000_000;

export function Balance({ address }: { address: Address }) {
  const client = useClient<AppClient>();
  // A read from the chain: free, and needs no signature.
  const request = useMemo(() => client.rpc.getBalance(address), [client, address]);
  const { data, error, refresh } = useRequest(request);

  if (error) {
    return (
      <p role="alert">
        Could not read the balance.{" "}
        <button className="underline" onClick={() => refresh()}>Retry</button>
      </p>
    );
  }
  if (!data) return <p>Reading balance...</p>;

  const sol = Number(data.value) / LAMPORTS_PER_SOL;
  return (
    <div>
      <p className="text-mint">{sol.toFixed(2)} devnet SOL</p>
      {sol === 0 && (
        <p>
          Empty. Get free SOL at the{" "}
          <a className="underline" href={FAUCET_URL} target="_blank" rel="noreferrer">
            faucet
          </a>
          .
        </p>
      )}
    </div>
  );
}
