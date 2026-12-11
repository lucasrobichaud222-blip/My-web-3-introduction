import assert from "node:assert/strict";
import { test } from "node:test";
import { rankByPoints } from "./leaderboard.ts";

test("puts the biggest balance first", () => {
  const ranked = rankByPoints([
    { address: "a", points: 5 },
    { address: "b", points: 30 },
    { address: "c", points: 12 },
  ]);
  assert.deepEqual(ranked.map((e) => e.address), ["b", "c", "a"]);
});

test("an empty list stays empty", () => {
  assert.deepEqual(rankByPoints([]), []);
});

test("equal balances keep a steady order", () => {
  const ranked = rankByPoints([
    { address: "z", points: 10 },
    { address: "m", points: 10 },
  ]);
  assert.deepEqual(ranked.map((e) => e.address), ["m", "z"]);
});

test("does not change the original list", () => {
  const original = [{ address: "a", points: 1 }, { address: "b", points: 2 }];
  rankByPoints(original);
  assert.deepEqual(original.map((e) => e.address), ["a", "b"]);
});
