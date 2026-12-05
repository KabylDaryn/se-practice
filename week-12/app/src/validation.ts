/** Parse a same-day HH:MM input without coercing blank or malformed values. */
export function parseTime(value: string): number | null {
  if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value)) return null;
  const [hours, minutes] = value.split(':').map(Number);
  return hours * 60 + minutes;
}

/** A duration is a positive whole number of minutes. */
export function parseDuration(value: string): number | null {
  if (!/^\d+$/.test(value.trim())) return null;
  const duration = Number(value);
  return Number.isSafeInteger(duration) && duration > 0 ? duration : null;
}
