import assert from "node:assert/strict";
import test from "node:test";
import {
  SolanaError,
  SOLANA_ERROR__TRANSACTION_ERROR__INSUFFICIENT_FUNDS_FOR_FEE,
} from "@solana/kit";
import { explainSendError } from "./send-error.ts";

test("finds a rejection wrapped inside another error", () => {
  const error = new Error("send failed", { cause: new Error("User rejected the request.") });
  assert.match(explainSendError(error), /rejected/);
});

test("recognises an empty wallet", () => {
  const cause = new SolanaError(SOLANA_ERROR__TRANSACTION_ERROR__INSUFFICIENT_FUNDS_FOR_FEE);
  assert.match(explainSendError(new Error("send failed", { cause })), /faucet/);
});

test("recognises a network problem, and admits the unknown", () => {
  assert.match(explainSendError(new TypeError("Failed to fetch")), /Network/);
  assert.match(explainSendError("weird"), /Something went wrong/);
});
