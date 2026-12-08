"use client";

import {
  useConnect,
  useConnectedWallet,
  useDisconnect,
  useWallets,
  useWalletStatus,
} from "@solana/kit-plugin-wallet/react";
import { address as toAddress } from "@solana/kit";
import { useClient } from "@solana/react";
import { useSyncExternalStore } from "react";
import type { AppClient } from "@/app/providers";
import { Balance } from "./Balance";

const button =
  "border-4 border-cream bg-night px-4 py-2 shadow-[4px_4px_0_0_#000] hover:text-gold disabled:opacity-50";

const noSubscription = () => () => {};

export function ConnectButton() {
  // false on the server and on the browser's first draft, true right after.
  const inBrowser = useSyncExternalStore(noSubscription, () => true, () => false);
  const client = useClient<AppClient>();
  const status = useWalletStatus(client);
  const wallets = useWallets(client);
  const connected = useConnectedWallet(client);
  const connect = useConnect(client);
  const disconnect = useDisconnect(client);

  // The server has no wallet, so both first drafts must show the same thing.
  // Then wait while the site checks whether you were already connected.
  if (!inBrowser || status === "pending" || status === "reconnecting") {
    return <p>Looking for your wallet...</p>;
  }

  if (connected) {
    const { address } = connected.account;
    return (
      <div className="space-y-3">
        <p title={address}>
          You are {address.slice(0, 4)}...{address.slice(-4)}
        </p>
        <Balance address={toAddress(address)} />
        <button className={button} onClick={() => disconnect.dispatch()}>
          Disconnect
        </button>
      </div>
    );
  }

  if (wallets.length === 0) {
    return (
      <p>
        No wallet found. Install or unlock{" "}
        <a className="underline" href="https://phantom.com">Phantom</a>, then
        reload.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap justify-center gap-3">
        {wallets.map((wallet) => (
          <button
            key={wallet.name}
            className={button}
            disabled={connect.isRunning}
            onClick={() => connect.dispatch(wallet)}
          >
            Connect {wallet.name}
          </button>
        ))}
      </div>
      {connect.error ? (
        <p role="alert">Not connected. You can try again.</p>
      ) : null}
    </div>
  );
}
