"use client";

import { useClient, useRequest } from "@solana/react";
import { useMemo } from "react";
import type { AppClient } from "@/app/providers";
import { POINTS_MINT } from "@/lib/config";
import { mintAuthorityOf } from "@/lib/points";

/** Who may create new points, read from the mint account. undefined = still loading. */
export function useMintAuthority(): string | null | undefined {
  const client = useClient<AppClient>();
  const request = useMemo(
    () => client.rpc.getAccountInfo(POINTS_MINT, { encoding: "jsonParsed", commitment: "confirmed" }),
    [client],
  );
  const { data } = useRequest(request);
  return data ? mintAuthorityOf(data.value) : undefined;
}
