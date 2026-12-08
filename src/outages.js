/** Sort outage windows and merge the ones that overlap or touch. */
export function mergeOutages(outages) {
  const sorted = outages
    .filter((o) => o.end > o.start)
    .map((o) => ({ ...o }))
    .sort((a, b) => a.start - b.start);
  const merged = [];
  for (const window of sorted) {
    const last = merged[merged.length - 1];
    if (last && window.start <= last.end) last.end = Math.max(last.end, window.end);
    else merged.push(window);
  }
  return merged;
}

/** True if the electricity is off at any point in [start, end). */
export function hitsOutage(start, end, outages) {
  return outages.some((o) => start < o.end && end > o.start);
}

/** True if the electricity is off during the given minute. */
export function isOff(minute, outages) {
  return outages.some((o) => minute >= o.start && minute < o.end);
}
