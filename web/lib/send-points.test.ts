import assert from "node:assert/strict";
import { test } from "node:test";
import { checkSend } from "./send-points.ts";

const ME = "G6PcPqzM5buHVtidjkNtQ79ouYPfWGeMw21CF4enSX91";
const FRIEND = "6ssqCTHPi6gBTeTp6eXodbTHbxM8JvNdnv6KnJChJzi";

test("accepts a valid address and amount", () => {
  assert.deepEqual(checkSend(` ${FRIEND} `, "5", 30, ME), { ok: true, to: FRIEND, amount: 5 });
});

test("rejects a bad address", () => {
  assert.equal(checkSend("hello", "5", 30, ME).ok, false);
});

test("rejects sending to yourself", () => {
  assert.equal(checkSend(ME, "5", 30, ME).ok, false);
});

test("rejects empty, zero, negative and fractional amounts", () => {
  for (const bad of ["", "0", "-3", "2.5", "abc"]) {
    assert.equal(checkSend(FRIEND, bad, 30, ME).ok, false, bad);
  }
});

test("rejects more points than you own", () => {
  const result = checkSend(FRIEND, "31", 30, ME);
  assert.equal(result.ok, false);
});
