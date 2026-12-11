import assert from "node:assert/strict";
import { test } from "node:test";
import { checkAward, MAX_AWARD } from "./award-points.ts";

const FRIEND = "6ssqCTHPi6gBTeTp6eXodbTHbxM8JvNdnv6KnJChJzi";

test("accepts a valid address and amount", () => {
  assert.deepEqual(checkAward(` ${FRIEND} `, "5"), { ok: true, to: FRIEND, amount: 5 });
});

test("rejects a bad address", () => {
  assert.equal(checkAward("hello", "5").ok, false);
});

test("rejects empty, zero, negative and fractional amounts", () => {
  for (const bad of ["", "0", "-3", "2.5", "abc"]) assert.equal(checkAward(FRIEND, bad).ok, false, bad);
});

test("rejects more than the safety limit", () => {
  assert.equal(checkAward(FRIEND, String(MAX_AWARD + 1)).ok, false);
  assert.equal(checkAward(FRIEND, String(MAX_AWARD)).ok, true);
});
