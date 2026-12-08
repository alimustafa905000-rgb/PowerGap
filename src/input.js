import { parseTime } from './time.js';

/** Turn the textarea content ("09:00-10:00" per line) into outage windows. */
export function parseOutages(text) {
  return text.split('\n').map((line) => line.trim()).filter(Boolean).map((line) => {
    const parts = line.split('-');
    if (parts.length !== 2) throw new Error(`Use start-end, for example 09:00-10:00 (got "${line}")`);
    const [start, end] = parts.map(parseTime);
    if (end <= start) throw new Error(`A power cut must end after it starts: "${line}"`);
    return { start, end };
  });
}
