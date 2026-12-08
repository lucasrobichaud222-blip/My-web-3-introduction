import assert from "node:assert/strict";
import test from "node:test";
import { parseGuests } from "./guests.ts";

test("reads one address per line, or commas", () => {
  assert.deepEqual(parseGuests("\nAaa\nBbb, Ccc\r\n"), ["Aaa", "Bbb", "Ccc"]);
});

test("no list means nobody gets in", () => {
  assert.deepEqual(parseGuests(undefined), []);
  assert.deepEqual(parseGuests("  \n "), []);
});

test("only a whole, exact address matches", () => {
  assert.equal(parseGuests("Aaa111").includes("Aaa"), false);
  assert.equal(parseGuests("Aaa111").includes("aaa111"), false);
});
