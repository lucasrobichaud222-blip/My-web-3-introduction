import {
  isSolanaError,
  SOLANA_ERROR__RPC__TRANSPORT_HTTP_ERROR,
  SOLANA_ERROR__TRANSACTION_ERROR__ACCOUNT_NOT_FOUND,
  SOLANA_ERROR__TRANSACTION_ERROR__INSUFFICIENT_FUNDS_FOR_FEE,
} from "@solana/kit";

// Turns a failed send into a sentence a person can act on.
export function explainSendError(error: unknown): string {
  // The real reason is often wrapped inside other errors ("cause").
  for (let e = error; e instanceof Error; e = e.cause) {
    if (/reject|denied|declined|cancell?ed/i.test(e.message)) {
      return "You rejected it in your wallet. Nothing was sent.";
    }
    if (
      isSolanaError(e, SOLANA_ERROR__TRANSACTION_ERROR__INSUFFICIENT_FUNDS_FOR_FEE) ||
      // A wallet that never received SOL does not exist on the chain yet.
      isSolanaError(e, SOLANA_ERROR__TRANSACTION_ERROR__ACCOUNT_NOT_FOUND)
    ) {
      return "Not enough devnet SOL for the fee. Get some at the faucet.";
    }
    if (
      isSolanaError(e, SOLANA_ERROR__RPC__TRANSPORT_HTTP_ERROR) ||
      /failed to fetch|fetch failed|network/i.test(e.message)
    ) {
      return "Network problem. Wait a moment and try again.";
    }
  }
  // We can't tell, so don't claim that nothing was sent.
  return "Something went wrong. Check Phantom's activity before trying again.";
}
