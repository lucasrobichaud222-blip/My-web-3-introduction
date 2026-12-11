/** Reads who may mint from a mint account (jsonParsed). null = nobody can mint anymore. */
export function mintAuthorityOf(account: { data: unknown } | null | undefined): string | null {
  const data = account?.data as { parsed?: { info?: { mintAuthority?: string | null } } } | undefined;
  return data?.parsed?.info?.mintAuthority ?? null;
}

/**
 * Adds up a wallet's points from its token accounts for ONE token.
 * Usually there is one account (or none), but we add them all to be safe.
 */
export function totalPoints(accounts: readonly { account: { data: unknown } }[]): number {
  let total = 0;
  for (const { account } of accounts) {
    // jsonParsed data looks like { parsed: { info: { tokenAmount: { uiAmount } } } }
    const data = account.data as { parsed?: { info?: { tokenAmount?: { uiAmount?: number | null } } } };
    total += data.parsed?.info?.tokenAmount?.uiAmount ?? 0;
  }
  return total;
}
