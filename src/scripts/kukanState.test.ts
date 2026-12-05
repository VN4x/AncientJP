import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rollDailyState } from './plannerRules.ts';
import {
  activeTargetOz,
  calibratedWaterOz,
  createKukanState,
  mealsFromCatalog,
  roadmapMark,
  roadmapStats,
  roadmapWeekNumber,
  waterCapOz,
  type KukanSavedState,
  type MealCatalog,
} from './kukanState.ts';

const catalog = {
  summer: {
    maintain: {
      breakfast: { label: 'Breakfast (SUMMER)', shortLabel: 'BREAKFAST', eyebrow: 'SUMMER · BREAKFAST', items: ['fruit'] },
      luncheon: { label: 'Luncheon', shortLabel: 'LUNCHEON', eyebrow: 'SUMMER · LUNCHEON', items: ['fruit'] },
      dinner: { label: 'Dinner', shortLabel: 'DINNER', eyebrow: 'SUMMER · DINNER', items: ['rice'] },
    },
  },
} as MealCatalog;

function memoryStore(initial: string | null = null) {
  let value = initial;
  const writes: string[] = [];
  return {
    writes,
    getItem() {
      return value;
    },
    setItem(_key: string, next: string) {
      value = next;
      writes.push(next);
    },
  };
}

function storeFor(today: string, initial?: string | null) {
  const storage = memoryStore(initial);
  const api = createKukanState({
    storage,
    today: () => today,
    rollDailyState,
    roadmapTaskIds: ['p1', 'p2'],
    mealCatalog: catalog,
  });
  return { storage, api };
}

test('a missing profile stays at the historical defaults', () => {
  const { storage, api } = storeFor('2026-12-05');
  const state = api.load();
  assert.equal(state.profile.weightKg, 72);
  assert.equal(state.profile.goal, 'maintain');
  assert.equal(state.profile.waterBasis, 'historical');
  assert.equal(state.waterOz, 0);
  assert.equal(state.drillIndex, 1);
  assert.equal(state.todayDate, '2026-12-05');
  assert.equal(storage.writes.length, 0);
  assert.equal(api.activeTargetOz(state), 128);
});

test('a new calendar day clears water and keeps phase checks', () => {
  const saved = {
    profile: { weightKg: 72, goal: 'maintain', waterBasis: 'historical' },
    todayDate: '2026-12-04',
    waterOz: 16,
    dailyChecks: { 't-wake': true },
    phaseChecks: { p1: true },
    drillIndex: 1,
    oilDosesToday: 2,
    roadmapStartedOn: '2026-12-05',
  };
  const { storage, api } = storeFor('2026-12-05', JSON.stringify(saved));
  const state = api.load();
  assert.equal(state.waterOz, 0);
  assert.deepEqual(state.dailyChecks, {});
  assert.equal(state.oilDosesToday, 0);
  assert.equal(state.todayDate, '2026-12-05');
  assert.deepEqual(state.phaseChecks, { p1: true });
  assert.equal(state.drillIndex, 1);
  assert.equal(state.profile.goal, 'maintain');
  assert.equal(storage.writes.length, 1);
  const again = api.load();
  assert.equal(again.waterOz, 0);
  assert.equal(storage.writes.length, 1);
});

test('the same day does not rewrite a clean profile', () => {
  const { api } = storeFor('2026-12-05');
  const first = api.load();
  api.save(first);
  const { storage, api: again } = storeFor('2026-12-05', JSON.stringify(first));
  const loaded = again.load();
  assert.equal(loaded.waterOz, 0);
  assert.equal(loaded.todayDate, '2026-12-05');
  assert.equal(storage.writes.length, 0);
});

test('an out-of-range drill returns to The Struggle and is saved', () => {
  const { api } = storeFor('2026-12-05');
  const first = api.load();
  const { storage, api: again } = storeFor('2026-12-05', JSON.stringify({ ...first, drillIndex: 9 }));
  assert.equal(again.load().drillIndex, 1);
  assert.equal(storage.writes.length, 1);
  const kept = storeFor('2026-12-05', JSON.stringify({ ...first, drillIndex: 6 }));
  assert.equal(kept.api.load().drillIndex, 6);
  assert.equal(kept.storage.writes.length, 0);
});

test('invalid JSON falls back to defaults and is not written', () => {
  const { storage, api } = storeFor('2026-12-05', '{');
  assert.equal(api.load().profile.goal, 'maintain');
  assert.equal(storage.writes.length, 0);
});

test('water targets stay historical unless the profile asks for the calibrated figure', () => {
  assert.equal(calibratedWaterOz({ weightKg: 72, activity: 'moderate' }), 103);
  assert.equal(activeTargetOz({ profile: { waterBasis: 'historical', weightKg: 72, activity: 'moderate' } }), 128);
  assert.equal(activeTargetOz({ profile: { waterBasis: 'calibrated', weightKg: 72, activity: 'moderate' } }), 103);
  assert.equal(waterCapOz({ profile: { waterBasis: 'historical' } }), 192);
});

test('meals fall back to the summer maintain row', () => {
  const row = mealsFromCatalog(catalog, 'nope', 'nope');
  assert.equal(row.breakfast.label, 'Breakfast (SUMMER)');
  assert.equal(mealsFromCatalog({}, 'summer', 'maintain').breakfast.label, 'Breakfast');
});

test('roadmap count ignores unknown checks and the week mark follows the start date', () => {
  assert.deepEqual(roadmapStats(['p1', 'p2'], { phaseChecks: { p1: true, other: true } }), { done: 1, total: 2, pct: 50 });
  const state = { roadmapStartedOn: '2026-12-05' } as KukanSavedState;
  assert.equal(roadmapWeekNumber(state, '2026-12-05'), 1);
  assert.equal(roadmapWeekNumber(state, '2026-12-12'), 2);
  assert.equal(roadmapMark(state, '2027-01-23'), '7W 7+');
});
