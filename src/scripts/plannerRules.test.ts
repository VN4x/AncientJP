import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  WALK_PACE_STEP,
  compositionGoal,
  formatPaceKmh,
  goalAfterModeSelect,
  rollDailyState,
  roundPaceKmh,
  splitDoses,
} from './plannerRules.ts';

test('schedule sum equals the active water target', () => {
  for (const target of [128, 103, 0, 1]) {
    const doses = splitDoses(target, 8);
    assert.equal(doses.length, 8);
    assert.equal(doses.reduce((sum, dose) => sum + dose, 0), target);
  }
});

test('day rollover clears water and keeps phase checks', () => {
  const state = {
    todayDate: '2026-12-04',
    waterOz: 16,
    dailyChecks: { wake: true },
    oilDosesToday: 2,
    phaseChecks: { 'p1-1': true },
    drillIndex: 1,
    profile: { goal: 'maintain' as const },
  };
  const next = rollDailyState(state, '2026-12-05');
  assert.equal(next.waterOz, 0);
  assert.deepEqual(next.dailyChecks, {});
  assert.equal(next.oilDosesToday, 0);
  assert.equal(next.todayDate, '2026-12-05');
  assert.deepEqual(next.phaseChecks, { 'p1-1': true });
  assert.equal(next.drillIndex, 1);
  assert.equal(next.profile.goal, 'maintain');
  assert.equal(rollDailyState(next, '2026-12-05'), next);
});

test('pace step matches the one-decimal label', () => {
  assert.equal(WALK_PACE_STEP, 0.1);
  const labels = new Set<string>();
  for (let tenths = 40; tenths <= 70; tenths += 1) {
    const kmh = roundPaceKmh(tenths / 10);
    const label = formatPaceKmh(kmh);
    assert.equal(label, kmh.toFixed(1));
    assert.equal(labels.has(label), false);
    labels.add(label);
    if (tenths < 70) {
      assert.notEqual(formatPaceKmh(roundPaceKmh(kmh + WALK_PACE_STEP)), label);
    }
  }
  assert.equal(formatPaceKmh(5.5), '5.5');
});

test('composition apply keeps maintain instead of rewriting it to leanness', () => {
  assert.equal(compositionGoal('maintain'), 'maintain');
  assert.equal(goalAfterModeSelect('both', 'maintain'), 'maintain');
  assert.equal(goalAfterModeSelect('leanness', 'maintain'), 'leanness');
  assert.equal(compositionGoal('obesity'), 'obesity');
  assert.equal(compositionGoal('leanness'), 'leanness');
});
