import { isAddress, type Address } from "@solana/kit";

/** A safety net against typos like 10000 instead of 10. Change it if you need to. */
export const MAX_AWARD = 1000;

export type AwardCheck =
  | { ok: true; to: Address; amount: number }
  | { ok: false; message: string };

/** Checks what the mint authority typed BEFORE Phantom is asked to sign. */
export function checkAward(toText: string, amountText: string): AwardCheck {
  const to = toText.trim();
  if (!isAddress(to)) return { ok: false, message: "That is not a valid address. Paste the full address." };

  const text = amountText.trim();
  if (!/^\d+$/.test(text)) return { ok: false, message: "Enter a whole number of points, like 5." };
  const amount = Number(text);
  if (amount < 1) return { ok: false, message: "Award at least 1 point." };
  if (amount > MAX_AWARD) return { ok: false, message: `At most ${MAX_AWARD} points at a time.` };

  return { ok: true, to, amount };
}
