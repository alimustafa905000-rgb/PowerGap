import { isOff } from './outages.js';

/**
 * Simulate laptop battery minute by minute. It drains when a laptop task runs
 * during an outage and recharges whenever the power is on.
 * Returns false if the battery would run out.
 */
export function batterySurvives(slots, outages, { dayStart, dayEnd, capacity, chargeRate = 0.5 }) {
  let level = capacity;
  for (let minute = dayStart; minute < dayEnd; minute++) {
    if (!isOff(minute, outages)) {
      level = Math.min(capacity, level + chargeRate);
    } else if (slots.some((s) => s.task.device === 'laptop' && minute >= s.start && minute < s.end)) {
      level -= 1;
      if (level < 0) return false;
    }
  }
  return true;
}
