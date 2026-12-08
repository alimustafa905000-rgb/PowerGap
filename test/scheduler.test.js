import test from 'node:test';
import assert from 'node:assert/strict';
import { buildPlan } from '../src/scheduler.js';

const settings = { dayStart: 0, dayEnd: 600, capacity: 60, routerBackup: false };
const outages = [{ start: 0, end: 120 }];

test('mains task waits for power', () => {
  const { planned } = buildPlan([{ name: 'Iron', minutes: 30, device: 'mains' }], outages, settings);
  assert.equal(planned[0].start, 120);
});

test('offline task can run during an outage', () => {
  const { planned } = buildPlan([{ name: 'Read', minutes: 30, device: 'none' }], outages, settings);
  assert.equal(planned[0].start, 0);
});

test('internet task waits unless the router has backup', () => {
  const task = [{ name: 'Push', minutes: 20, device: 'laptop', internet: true }];
  assert.equal(buildPlan(task, outages, settings).planned[0].start, 120);
  assert.equal(buildPlan(task, outages, { ...settings, routerBackup: true }).planned[0].start, 0);
});

test('reports tasks that cannot meet their deadline', () => {
  const task = [{ name: 'Print', minutes: 30, device: 'mains', deadline: 100 }];
  assert.equal(buildPlan(task, outages, settings).skipped.length, 1);
});
