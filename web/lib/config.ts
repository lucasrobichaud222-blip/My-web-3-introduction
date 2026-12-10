import { address } from "@solana/kit";
import { parseGuests } from "./guests";

// Network settings, in one place. Devnet only.
export const RPC_URL = "https://api.devnet.solana.com";
export const CHAIN = "solana:devnet";
export const FAUCET_URL = "https://faucet.solana.com";

export const explorerTxUrl = (signature: string) =>
  `https://solscan.io/tx/${signature}?cluster=devnet`;

// My points token (made with the CLI). The mint address is public.
export const POINTS_MINT = address("Ai4tpxWL4mkfunWiadLzTjzJaU3ZdMT5cJcjkyF6HkGT");
export const POINTS_SYMBOL = "LBN";
export const POINTS_DECIMALS = 0; // whole points only (chosen when the token was created)

export { MEMO_TAG } from "./wall";
export const MAX_MESSAGE_LENGTH = 140;

// Who may enter. Edit web/.env.local to change it.
export const GUESTS = parseGuests(process.env.NEXT_PUBLIC_GUESTS);
