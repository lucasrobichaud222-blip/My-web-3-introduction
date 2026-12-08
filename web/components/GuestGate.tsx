"use client";

import type { Address } from "@solana/kit";
import { useState } from "react";
import { GUESTS } from "@/lib/config";
import { Balance } from "./Balance";
import { SignForm } from "./SignForm";

// The door of the clubhouse. It only controls what this website shows:
// everything on the blockchain stays public.
export function GuestGate({ address }: { address: Address }) {
  const [copied, setCopied] = useState(false);

  if (GUESTS.includes(address)) {
    return (
      <>
        <p className="text-gold">You are on the list. Come in!</p>
        <p title={address}>
          You are {address.slice(0, 4)}...{address.slice(-4)}
        </p>
        <Balance address={address} />
        <SignForm />
      </>
    );
  }

  return (
    <>
      <p className="text-gold">You&apos;re not on the list.</p>
      <p>Send this address to your host:</p>
      <p className="select-all break-all">{address}</p>
      <button
        className="underline"
        onClick={() =>
          navigator.clipboard.writeText(address).then(() => setCopied(true))
        }
      >
        {copied ? "Copied!" : "Copy"}
      </button>
    </>
  );
}
