import {
  isAddress,
  signature,
  type GetSignaturesForAddressApi,
  type GetTransactionApi,
  type Rpc,
} from "@solana/kit";
import { MEMO_PROGRAM_ADDRESS } from "@solana-program/memo";
import type { Note } from "@/components/useless-club/types";

// Every wall message starts with this tag, so we can find ours.
export const MEMO_TAG = "uc1:";
const WALL_SIZE = 20;

/** The parts of a transaction (as the RPC node describes it) that we check. */
type ParsedTransaction = {
  blockTime: bigint | number | null;
  meta: { err: unknown } | null;
  transaction: {
    message: {
      accountKeys: readonly { pubkey: string }[];
      instructions: readonly object[];
    };
  };
};

/**
 * Turns a transaction into a note, or null if it must not be shown.
 * The first account pays the fee and must have signed, so that is the author.
 * A stranger who only *mentions* a guest is not the first account.
 */
export function toNote(id: string, tx: ParsedTransaction, guests: string[]): Note | null {
  const author = tx.transaction.message.accountKeys[0]?.pubkey;
  if (!author || !guests.includes(author) || !tx.meta || tx.meta.err || !tx.blockTime) return null;

  for (const instruction of tx.transaction.message.instructions) {
    const { programId, parsed } = instruction as { programId?: string; parsed?: unknown };
    if (programId === MEMO_PROGRAM_ADDRESS && typeof parsed === "string" && parsed.startsWith(MEMO_TAG)) {
      const text = parsed.slice(MEMO_TAG.length);
      return { id, author, text, time: new Date(Number(tx.blockTime) * 1000) };
    }
  }
  return null;
}

// A confirmed transaction never changes, so ask for each one only once.
const seen = new Map<string, Note | null>();

/** The latest notes written by guests, newest first. */
export async function readWall(
  rpc: Rpc<GetSignaturesForAddressApi & GetTransactionApi>,
  guests: string[],
  abortSignal: AbortSignal,
): Promise<Note[]> {
  // One request at a time: the free RPC node limits how fast we may ask.
  const candidates = new Map<string, number>(); // signature -> time
  for (const guest of guests.filter((g) => isAddress(g))) { // skip typos in the list
    // shortcut: only each guest's last 100 transactions, add paging if notes go missing.
    const history = await rpc
      .getSignaturesForAddress(guest, { commitment: "confirmed", limit: 100 })
      .send({ abortSignal });
    for (const item of history) {
      if (!item.err && item.memo?.includes(MEMO_TAG)) {
        candidates.set(item.signature, Number(item.blockTime));
      }
    }
  }

  const notes: Note[] = [];
  for (const [id] of [...candidates].sort((a, b) => b[1] - a[1])) {
    if (notes.length === WALL_SIZE) break;
    let note = seen.get(id);
    if (note === undefined) {
      const tx = await rpc
        .getTransaction(signature(id), {
          commitment: "confirmed",
          encoding: "jsonParsed",
          maxSupportedTransactionVersion: 1,
        })
        .send({ abortSignal });
      if (!tx) continue; // not available yet, try again next time
      note = toNote(id, tx, guests);
      seen.set(id, note);
    }
    if (note) notes.push(note);
  }
  return notes;
}
