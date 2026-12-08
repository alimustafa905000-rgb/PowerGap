import test from 'node:test';
import assert from 'node:assert/strict';
import { parseTime, formatTime } from '../src/time.js';

test('parses and formats times', () => {
  assert.equal(parseTime('09:30'), 570);
  assert.equal(formatTime(570), '09:30');
  assert.equal(parseTime('24:00'), 1440);
});

test('rejects invalid times', () => {
  for (const bad of ['25:00', '10:75', 'noon', '']) {
    assert.throws(() => parseTime(bad));
  }
});
