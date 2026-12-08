"use client"; // runs in the browser, where the wallet lives

import { createClient } from "@solana/kit";
import { solanaDevnetRpc } from "@solana/kit-plugin-rpc";
import { walletSigner } from "@solana/kit-plugin-wallet";
import { ClientProvider } from "@solana/react";
import { CHAIN, RPC_URL } from "@/lib/config";

// One client for the whole site: it finds wallets and talks to an RPC node.
const client = createClient()
  .use(walletSigner({ chain: CHAIN }))
  // Version 0 transactions: the long-established format wallets understand.
  .use(solanaDevnetRpc({ rpcUrl: RPC_URL, transactionConfig: { version: 0 } }));

export type AppClient = typeof client;

export function Providers({ children }: { children: React.ReactNode }) {
  return <ClientProvider client={client}>{children}</ClientProvider>;
}
