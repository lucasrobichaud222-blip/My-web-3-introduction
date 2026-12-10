import { isAddress, type Address } from "@solana/kit";

export type SendCheck =
  | { ok: true; to: Address; amount: number }
  | { ok: false; message: string };

/**
 * Checks what the user typed BEFORE we ask Phantom to sign anything.
 * The chain would refuse bad requests anyway, but this gives clear messages.
 */
export function checkSend(toText: string, amountText: string, balance: number, me: string): SendCheck {
  const to = toText.trim();
  if (!isAddress(to)) return { ok: false, message: "That is not a valid address. Paste the full address." };
  if (to === me) return { ok: false, message: "That is your own address. Send to someone else." };

  const amountTextTrimmed = amountText.trim();
  if (!/^\d+$/.test(amountTextTrimmed)) return { ok: false, message: "Enter a whole number of points, like 5." };
  const amount = Number(amountTextTrimmed);
  if (amount < 1) return { ok: false, message: "Send at least 1 point." };
  if (amount > balance) return { ok: false, message: `You only have ${balance} points.` };

  return { ok: true, to, amount };
}
