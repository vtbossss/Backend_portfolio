/** Format an ISO `YYYY-MM-DD` date as `Mar 2026`. Parsed as UTC so SSG output is stable. */
export function formatMonth(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );
}

/** Format an ISO `YYYY-MM-DD` date as `12 Mar 2026`. */
export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}
