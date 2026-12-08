const RANK = { high: 0, medium: 1, low: 2 };

/** Most urgent first: earlier deadline, then higher priority, then longer. */
export function orderTasks(tasks) {
  return [...tasks].sort((a, b) =>
    (a.deadline ?? 1440) - (b.deadline ?? 1440) ||
    RANK[a.priority ?? 'medium'] - RANK[b.priority ?? 'medium'] ||
    b.minutes - a.minutes);
}
