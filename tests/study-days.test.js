const test = require('node:test');
const assert = require('node:assert/strict');
const studyDays = require('../study-days');

test('normalizes selected days, removes duplicates, and sorts them', () => {
  assert.deepEqual(studyDays.normalize([5, 1, 5, 9, -1, '3'], [1, 2, 3]), [1, 3, 5]);
});

test('uses planner weekdays as the migration default for older subjects', () => {
  assert.deepEqual(studyDays.normalize(undefined, [1, 3, 5]), [1, 3, 5]);
});

test('does not silently create a subject with no study days', () => {
  assert.deepEqual(studyDays.normalize([], [1, 2, 3, 4, 5]), [1, 2, 3, 4, 5]);
});

test('checks subject days independently of the global weekday preference', () => {
  assert.equal(studyDays.includes([1, 3, 5], 6), false);
  assert.equal(studyDays.includes([1, 3, 5, 6], 6), true);
});

test('counts only selected weekdays and skips school holidays', () => {
  assert.equal(studyDays.count('2026-12-07', '2026-12-13', [1, 3, 5], ['2026-12-09']), 2);
});
