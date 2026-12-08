"use client";

import {
  useConnect,
  useConnectedWallet,
  useDisconnect,
  useWallets,
  useWalletStatus,
} from "@solana/kit-plugin-wallet/react";
import { address as toAddress, type Address } from "@solana/kit";
import { useClient } from "@solana/react";
import { useSyncExternalStore, type ComponentProps, type ComponentType, type ReactNode } from "react";
import type { AppClient } from "@/app/providers";
import { GUESTS } from "@/lib/config";
import { GuestGate } from "./GuestGate";

function HomeButton(props: ComponentProps<"button">) {
  return (
    <button
      className="border-4 border-cream bg-night px-4 py-2 shadow-[4px_4px_0_0_#000] hover:text-gold disabled:opacity-50"
      {...props}
    />
  );
}

type Props = {
  Button?: ComponentType<ComponentProps<"button">>;
  /** What a connected guest sees, instead of the home page content. */
  children?: (address: Address, disconnect: () => void) => ReactNode;
};

const noSubscription = () => () => {};

export function ConnectButton({ Button = HomeButton, children }: Props) {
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
    if (children && GUESTS.includes(address)) {
      return children(toAddress(address), () => disconnect.dispatch());
    }
    return (
      <div className="space-y-3">
        {/* key: start fresh when you switch accounts */}
        <GuestGate key={address} address={toAddress(address)} />
        <Button onClick={() => disconnect.dispatch()}>Disconnect</Button>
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
          <Button
            key={wallet.name}
            disabled={connect.isRunning}
            onClick={() => connect.dispatch(wallet)}
          >
            Connect {wallet.name}
          </Button>
        ))}
      </div>
      {connect.error ? (
        <p role="alert">Not connected. You can try again.</p>
      ) : null}
    </div>
  );
}
