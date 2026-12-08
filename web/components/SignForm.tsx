"use client";

import { useClient, useSendTransaction } from "@solana/react";
import { getAddMemoInstruction } from "@solana-program/memo";
import { useState } from "react";
import type { AppClient } from "@/app/providers";
import { explorerTxUrl, MAX_MESSAGE_LENGTH, MEMO_TAG } from "@/lib/config";
import { explainSendError } from "@/lib/send-error";

export function SignForm() {
  const client = useClient<AppClient>();
  const send = useSendTransaction(client);
  const [text, setText] = useState("");
  const message = text.trim();

  async function sign(event: React.FormEvent) {
    event.preventDefault();
    if (!message || send.isRunning) return;
    try {
      // One instruction for the Memo program, signed by you.
      await send.dispatchAsync([
        getAddMemoInstruction({ memo: MEMO_TAG + message, signers: [client.payer] }),
      ]);
      setText("");
    } catch {
      // Shown below through send.error. The text stays so you can retry.
    }
  }

  return (
    <form onSubmit={sign} className="space-y-3">
      <label className="block">
        Your message (public forever)
        <textarea
          className="mt-2 block w-full border-4 border-cream bg-night p-2"
          rows={3}
          maxLength={MAX_MESSAGE_LENGTH}
          value={text}
          onChange={(event) => setText(event.target.value)}
          disabled={send.isRunning}
        />
      </label>
      <button
        className="border-4 border-cream bg-night px-4 py-2 shadow-[4px_4px_0_0_#000] hover:text-gold disabled:opacity-50"
        disabled={!message || send.isRunning}
      >
        {send.isRunning ? "Waiting..." : "Sign the wall"}
      </button>

      {send.error ? <p role="alert">{explainSendError(send.error)}</p> : null}
      {send.data ? (
        <p role="status" className="text-mint">
          Written on the chain!{" "}
          <a
            className="underline"
            href={explorerTxUrl(send.data.context.signature)}
            target="_blank"
            rel="noreferrer"
          >
            See it on Explorer
          </a>
        </p>
      ) : null}
    </form>
  );
}
