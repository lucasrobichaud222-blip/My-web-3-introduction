import assert from "node:assert/strict";
import test from "node:test";
import { MEMO_PROGRAM_ADDRESS } from "@solana-program/memo";
import { toNote } from "./wall.ts";

const guests = ["GuestAddress"];
const tx = (keys: string[], memo: string, err: unknown = null, programId: string = MEMO_PROGRAM_ADDRESS) => ({
  blockTime: 1000,
  meta: { err },
  transaction: {
    message: {
      accountKeys: keys.map((pubkey) => ({ pubkey })),
      instructions: [{ programId: "ComputeBudget" }, { programId, parsed: memo }],
    },
  },
});

test("shows a guest's note without the tag", () => {
  const note = toNote("sig", tx(["GuestAddress"], "uc1:salam"), guests);
  assert.deepEqual(note, { id: "sig", author: "GuestAddress", text: "salam", time: new Date(1_000_000) });
});

test("rejects a stranger's memo that mentions a guest", () => {
  assert.equal(toNote("sig", tx(["Stranger", "GuestAddress"], "uc1:fake"), guests), null);
});

test("rejects failed transactions, other memos and other programs", () => {
  assert.equal(toNote("sig", tx(["GuestAddress"], "uc1:x", "failed"), guests), null);
  assert.equal(toNote("sig", tx(["GuestAddress"], "hello"), guests), null);
  assert.equal(toNote("sig", tx(["GuestAddress"], "uc1:x", null, "OtherProgram"), guests), null);
});
