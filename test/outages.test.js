import test from 'node:test';
import assert from 'node:assert/strict';
import { mergeOutages, hitsOutage, isOff } from '../src/outages.js';

test('merges overlapping and touching windows', () => {
  const merged = mergeOutages([{ start: 300, end: 360 }, { start: 100, end: 200 }, { start: 200, end: 250 }]);
  assert.deepEqual(merged, [{ start: 100, end: 250 }, { start: 300, end: 360 }]);
});

test('window ends are exclusive', () => {
  const outages = [{ start: 60, end: 120 }];
  assert.equal(hitsOutage(0, 60, outages), false);
  assert.equal(hitsOutage(0, 61, outages), true);
  assert.equal(isOff(120, outages), false);
});
