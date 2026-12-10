"use client";

import { findAssociatedTokenPda, getCreateAssociatedTokenIdempotentInstructionAsync, getTransferCheckedInstruction, TOKEN_2022_PROGRAM_ADDRESS } from "@solana-program/token-2022";
import type { Address } from "@solana/kit";
import { useClient } from "@solana/react";
import { useState, type FormEvent } from "react";
import type { AppClient } from "@/app/providers";
import { PixelButton } from "@/components/useless-club/ui/PixelButton";
import { explorerTxUrl, POINTS_DECIMALS, POINTS_MINT, POINTS_SYMBOL } from "@/lib/config";
import { explainSendError } from "@/lib/send-error";
import { checkSend } from "@/lib/send-points";

type Status =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "error"; message: string }
  | { state: "done"; signature: string };

type Props = { address: Address; balance: number; onSent: () => void };

export function SendPoints({ address, balance, onSent }: Props) {
  const client = useClient<AppClient>();
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function send(event: FormEvent) {
    event.preventDefault();
    const check = checkSend(to, amount, balance, address);
    if (!check.ok) return setStatus({ state: "error", message: check.message });

    setStatus({ state: "sending" });
    try {
      // My pocket for this token: derived from my address, the token program and the mint.
      const [source] = await findAssociatedTokenPda({
        owner: address,
        mint: POINTS_MINT,
        tokenProgram: TOKEN_2022_PROGRAM_ADDRESS,
      });
      // Instruction 1: create the receiver's pocket if it does not exist yet. I pay a small deposit.
      const createPocket = await getCreateAssociatedTokenIdempotentInstructionAsync({
        payer: client.payer,
        owner: check.to,
        mint: POINTS_MINT,
      });
      // Instruction 2: move the points. Only my signature can do this.
      const transfer = getTransferCheckedInstruction({
        source,
        mint: POINTS_MINT,
        destination: createPocket.accounts[1].address,
        authority: client.payer,
        amount: BigInt(check.amount),
        decimals: POINTS_DECIMALS,
      });
      const result = await client.sendTransaction([createPocket, transfer]);
      setStatus({ state: "done", signature: String(result.context.signature) });
      setTo("");
      setAmount("");
      onSent(); // refresh the balance
    } catch (error) {
      setStatus({ state: "error", message: explainSendError(error) });
    }
  }

  const sending = status.state === "sending";
  return (
    <form onSubmit={send} className="flex flex-col gap-3 border-4 border-frost/40 p-4 text-left">
      <p className="text-center">Send points</p>
      <label className="flex flex-col gap-1">
        Receiver&apos;s address
        <input value={to} onChange={(e) => setTo(e.target.value)} disabled={sending} autoComplete="off"
          className="border-4 border-frost/40 bg-void p-2 text-frost" />
      </label>
      <label className="flex flex-col gap-1">
        Amount ({POINTS_SYMBOL})
        <input value={amount} onChange={(e) => setAmount(e.target.value)} disabled={sending} inputMode="numeric"
          className="border-4 border-frost/40 bg-void p-2 text-frost" />
      </label>
      <PixelButton type="submit" disabled={sending || balance === 0}>
        {sending ? "Waiting for Phantom..." : "Send"}
      </PixelButton>
      {balance === 0 && <p>You have no points to send yet.</p>}
      {status.state === "error" && <p role="alert" className="text-danger">✖ {status.message}</p>}
      {status.state === "done" && (
        <p className="text-sol-green">
          ✔ Sent!{" "}
          <a className="underline" href={explorerTxUrl(status.signature)} target="_blank" rel="noreferrer">
            View on Solscan ↗
          </a>
        </p>
      )}
    </form>
  );
}
