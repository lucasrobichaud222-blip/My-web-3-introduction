// The guest list: addresses separated by new lines, spaces or commas.
export function parseGuests(list: string | undefined): string[] {
  return (list ?? "").split(/[\s,]+/).filter(Boolean);
}
