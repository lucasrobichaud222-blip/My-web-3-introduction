"use client";

import { getCreateAssociatedTokenIdempotentInstructionAsync, getMintToInstruction } from "@solana-program/token-2022";
import type { Address } from "@solana/kit";
import { useClient } from "@solana/react";
import { useState, type FormEvent } from "react";
import type { AppClient } from "@/app/providers";
import { PixelButton } from "@/components/useless-club/ui/PixelButton";
import { explorerTxUrl, GUESTS, POINTS_MINT, POINTS_SYMBOL } from "@/lib/config";
import { checkAward, MAX_AWARD } from "@/lib/award-points";
import { explainSendError } from "@/lib/send-error";
import { useMintAuthority } from "./useMintAuthority";

type Status =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "error"; message: string }
  | { state: "done"; signature: string };

type Props = { address: Address; onAwarded: () => void };

/**
 * Creates NEW points. Only the mint authority sees this form.
 * Hiding it is only politeness: the real lock is on the blockchain,
 * which refuses a mint that the mint authority did not sign.
 */
export function AwardPoints({ address, onAwarded }: Props) {
  const client = useClient<AppClient>();
  const authority = useMintAuthority();
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState<Status>({ state: "idle" });

  if (authority !== address) return null; // not the mint authority (or still loading)

  async function award(event: FormEvent) {
    event.preventDefault();
    const check = checkAward(to, amount);
    if (!check.ok) return setStatus({ state: "error", message: check.message });

    setStatus({ state: "sending" });
    try {
      // Instruction 1: make sure the receiver has a pocket for this token.
      const createPocket = await getCreateAssociatedTokenIdempotentInstructionAsync({
        payer: client.payer,
        owner: check.to,
        mint: POINTS_MINT,
      });
      // Instruction 2: create new points and drop them into that pocket. Needs my signature as mint authority.
      const mint = getMintToInstruction({
        mint: POINTS_MINT,
        token: createPocket.accounts[1].address, // the receiver's pocket
        mintAuthority: client.payer,
        amount: BigInt(check.amount),
      });
      const result = await client.sendTransaction([createPocket, mint]);
      setStatus({ state: "done", signature: String(result.context.signature) });
      setTo("");
      setAmount("");
      onAwarded(); // refresh balances
    } catch (error) {
      setStatus({ state: "error", message: explainSendError(error) });
    }
  }

  const sending = status.state === "sending";
  return (
    <form onSubmit={award} className="flex flex-col gap-3 border-4 border-sol-green p-4 text-left">
      <p className="text-center text-sol-green">Award points (mint authority only)</p>
      <label className="flex flex-col gap-1">
        Who earned them? (address)
        <input value={to} onChange={(e) => setTo(e.target.value)} disabled={sending} autoComplete="off" list="guest-list"
          className="border-4 border-frost/40 bg-void p-2 text-frost" />
        <datalist id="guest-list">
          {GUESTS.map((guest) => <option key={guest} value={guest} />)}
        </datalist>
      </label>
      <label className="flex flex-col gap-1">
        How many {POINTS_SYMBOL}? (up to {MAX_AWARD})
        <input value={amount} onChange={(e) => setAmount(e.target.value)} disabled={sending} inputMode="numeric"
          className="border-4 border-frost/40 bg-void p-2 text-frost" />
      </label>
      <PixelButton type="submit" disabled={sending}>{sending ? "Waiting for Phantom..." : "Award"}</PixelButton>
      {status.state === "error" && <p role="alert" className="text-danger">✖ {status.message}</p>}
      {status.state === "done" && (
        <p className="text-sol-green">
          ✔ Awarded!{" "}
          <a className="underline" href={explorerTxUrl(status.signature)} target="_blank" rel="noreferrer">View on Solscan ↗</a>
        </p>
      )}
    </form>
  );
}
