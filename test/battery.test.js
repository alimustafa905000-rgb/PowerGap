import test from 'node:test';
import assert from 'node:assert/strict';
import { batterySurvives } from '../src/battery.js';

const options = { dayStart: 0, dayEnd: 600, capacity: 60 };
const laptop = (start, end) => ({ start, end, task: { device: 'laptop' } });

test('battery covers a short outage', () => {
  assert.equal(batterySurvives([laptop(0, 60)], [{ start: 0, end: 60 }], options), true);
});

test('battery runs out on a long outage', () => {
  assert.equal(batterySurvives([laptop(0, 61)], [{ start: 0, end: 61 }], options), false);
});

test('battery needs time to recharge', () => {
  const outages = [{ start: 0, end: 60 }, { start: 70, end: 130 }];
  assert.equal(batterySurvives([laptop(0, 60), laptop(70, 130)], outages, options), false);
});
