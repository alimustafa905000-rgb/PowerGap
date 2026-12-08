import { mergeOutages, hitsOutage } from './outages.js';
import { batterySurvives } from './battery.js';

const RANK = { high: 0, medium: 1, low: 2 };
const STEP = 5;

/** Most urgent first: earlier deadline, then higher priority, then longer. */
export function orderTasks(tasks) {
  return [...tasks].sort((a, b) =>
    (a.deadline ?? 1440) - (b.deadline ?? 1440) ||
    RANK[a.priority ?? 'medium'] - RANK[b.priority ?? 'medium'] ||
    b.minutes - a.minutes);
}

function fits(slot, taken, outages, settings) {
  const { task, start, end } = slot;
  if (taken.some((s) => start < s.end && end > s.start)) return false;
  const dark = hitsOutage(start, end, outages);
  if (dark && task.device === 'mains') return false;
  if (dark && task.internet && !settings.routerBackup) return false;
  return batterySurvives([...taken, slot], outages, settings);
}

/** Greedily give each task the earliest slot that satisfies its needs. */
export function buildPlan(tasks, outages, settings) {
  const windows = mergeOutages(outages);
  const planned = [];
  const skipped = [];
  for (const task of orderTasks(tasks)) {
    const limit = Math.min(settings.dayEnd, task.deadline ?? settings.dayEnd);
    let placed = false;
    for (let start = settings.dayStart; start + task.minutes <= limit; start += STEP) {
      const slot = { task, start, end: start + task.minutes };
      if (fits(slot, planned, windows, settings)) {
        planned.push(slot);
        placed = true;
        break;
      }
    }
    if (!placed) skipped.push(task);
  }
  planned.sort((a, b) => a.start - b.start);
  return { planned, skipped };
}
