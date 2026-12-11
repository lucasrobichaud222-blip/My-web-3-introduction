import assert from "node:assert/strict";
import { test } from "node:test";
import { mintAuthorityOf, totalPoints } from "./points.ts";

const account = (uiAmount: number | null) => ({
  account: { data: { parsed: { info: { tokenAmount: { uiAmount } } } } },
});

test("no token account means 0 points", () => {
  assert.equal(totalPoints([]), 0);
});

test("reads the balance of one account", () => {
  assert.equal(totalPoints([account(30)]), 30);
});

test("adds several accounts and ignores a missing amount", () => {
  assert.equal(totalPoints([account(30), account(null), account(5)]), 35);
});

test("ignores data it does not understand", () => {
  assert.equal(totalPoints([{ account: { data: ["abc", "base64"] } }]), 0);
});

test("reads the mint authority", () => {
  const mint = { data: { parsed: { info: { mintAuthority: "ABC" } } } };
  assert.equal(mintAuthorityOf(mint), "ABC");
});

test("no mint authority means nobody can mint", () => {
  assert.equal(mintAuthorityOf({ data: { parsed: { info: { mintAuthority: null } } } }), null);
  assert.equal(mintAuthorityOf(null), null);
});
