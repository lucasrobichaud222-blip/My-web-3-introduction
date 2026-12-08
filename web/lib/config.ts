import { parseGuests } from "./guests";

// Network settings, in one place. Devnet only.
export const RPC_URL = "https://api.devnet.solana.com";
export const CHAIN = "solana:devnet";
export const FAUCET_URL = "https://faucet.solana.com";

// Who may enter. Edit web/.env.local to change it.
export const GUESTS = parseGuests(process.env.NEXT_PUBLIC_GUESTS);
