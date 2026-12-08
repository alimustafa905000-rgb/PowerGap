import test from 'node:test';
import assert from 'node:assert/strict';
import { parseOutages } from '../src/input.js';

test('reads one window per line and skips blanks', () => {
  assert.deepEqual(parseOutages('09:00-10:00\n\n13:00 - 14:00'), [{ start: 540, end: 600 }, { start: 780, end: 840 }]);
});

test('explains bad lines', () => {
  assert.throws(() => parseOutages('09:00'), /start-end/);
  assert.throws(() => parseOutages('10:00-09:00'), /end after/);
});
