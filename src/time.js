/** Convert "HH:MM" to minutes after midnight. "24:00" is allowed as end of day. */
export function parseTime(text) {
  const match = /^(\d{1,2}):(\d{2})$/.exec(String(text).trim());
  if (!match) throw new Error(`Invalid time: ${text}`);
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  const total = hours * 60 + minutes;
  if (minutes > 59 || total > 1440) throw new Error(`Invalid time: ${text}`);
  return total;
}

/** Convert minutes after midnight back to "HH:MM". */
export function formatTime(total) {
  const hours = String(Math.floor(total / 60)).padStart(2, '0');
  const minutes = String(total % 60).padStart(2, '0');
  return `${hours}:${minutes}`;
}
