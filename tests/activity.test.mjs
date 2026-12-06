import { test } from 'node:test';
import assert from 'node:assert/strict';
import { currentStreak, localDay, recentActivity, remainingSeconds, validActivityDays } from '../artifacts/lumalearn-study/src/lib/activity.ts';

test('streak spans year boundary, tolerates today not completed, and expires after a missed day', () => {
  const days = ['2025-12-30', '2025-12-31', '2026-01-01'];
  assert.equal(currentStreak(days, '2026-01-01'), 3);
  assert.equal(currentStreak(days, '2026-01-02'), 3);
  assert.equal(currentStreak(days, '2026-01-03'), 0);
});
test('stored activity rejects corrupt, impossible and future dates and deduplicates days', () => {
  assert.deepEqual(validActivityDays(['2026-02-30', '2026-02-28', 8, null, '2026-02-28', '2026-03-02'], '2026-03-01'), ['2026-02-28']);
  assert.deepEqual(validActivityDays({}), []);
  assert.equal(currentStreak([], '2026-03-01'), 0);
});
test('weekly activity follows calendar dates rather than fixed weekday labels', () => {
  const days = recentActivity(['2026-03-07', '2026-03-08'], new Date(2026, 2, 9, 12));
  assert.equal(days.length, 7);
  assert.equal(days[0].day, '2026-03-03');
  assert.equal(days[6].day, '2026-03-09');
  assert.equal(days[6].label, 'Mon');
  assert.deepEqual(days.filter(day => day.active).map(day => day.day), ['2026-03-07', '2026-03-08']);
});
test('local date uses the browser calendar even when UTC is a different day', () => {
  const date = new Date(2026, 0, 1, 0, 15);
  assert.equal(localDay(date), '2026-01-01');
});
test('countdown catches up after background throttling and never becomes negative', () => {
  const deadline = 600_000;
  assert.equal(remainingSeconds(deadline, 0), 600);
  assert.equal(remainingSeconds(deadline, 120_001), 480);
  assert.equal(remainingSeconds(deadline, 599_999), 1);
  assert.equal(remainingSeconds(deadline, 600_000), 0);
  assert.equal(remainingSeconds(deadline, 900_000), 0);
});
