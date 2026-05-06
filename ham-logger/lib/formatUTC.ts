/**
 * Format a date as UTC for display in the log.
 * Ham radio operators always log in UTC (Coordinated Universal Time)
 * to avoid confusion across time zones.
 */
export function formatUTC(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toISOString().replace("T", " ").substring(0, 19) + "Z";
}

/**
 * Format just the UTC date portion: YYYY-MM-DD
 */
export function formatUTCDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toISOString().substring(0, 10);
}

/**
 * Format just the UTC time portion: HH:MM:SSZ
 */
export function formatUTCTime(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toISOString().substring(11, 19) + "Z";
}
