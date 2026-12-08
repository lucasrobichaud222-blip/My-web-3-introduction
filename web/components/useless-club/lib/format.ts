// Small text helpers.

/** "G6Pcq8...vSX91" -> "G6Pc...SX91" */
export function shortAddress(address: string): string {
  return address.length > 10 ? `${address.slice(0, 4)}...${address.slice(-4)}` : address;
}

/** Date -> "8 Dec, 14:05" */
export function formatTime(time: Date): string {
  return time.toLocaleString(undefined, {
    day: "numeric", month: "short", hour: "2-digit", minute: "2-digit",
  });
}
