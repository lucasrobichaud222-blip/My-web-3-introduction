// Fake sample data for the preview. Replace with real wallet/chain data later.
import type { Note } from "../types";

export const FAKE_ADDRESS = "G6PcqW8nT3xYkVb2mZr4LpQa7sDfH9jUeN1cXoKvSX91";
export const FAKE_BALANCE = 4.2069;

const minutesAgo = (m: number) => new Date(Date.now() - m * 60_000);

export const FAKE_NOTES: Note[] = [
  { id: "n1", author: "9xQeWvG816bUx9EPjHmaT23yvVM2ZWbrrpZb9PusVFin", text: "gm useless people. The block chain on the wall is mesmerising.", time: minutesAgo(12) },
  { id: "n2", author: FAKE_ADDRESS, text: "First note ever pinned in the club. Hello devnet!", time: minutesAgo(240) },
  { id: "n3", author: "4Nd1mBQtrMJVYVfKf2PJy9NZUZdTAsp7D4xWLs4gDB4T", text: "Who left the server running all night? Oh right, it's supposed to.", time: minutesAgo(60 * 26) },
];
