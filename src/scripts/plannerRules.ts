export const WALK_PACE_STEP = 0.1;

export function splitDoses(total: number, slots: number): number[] {
  const safe = Math.max(0, Math.round(Number(total) || 0));
  const count = Math.max(1, slots || 0);
  const base = Math.floor(safe / count);
  const rem = safe - base * count;
  const doses: number[] = [];
  for (let i = 0; i < count; i += 1) doses.push(base + (i < rem ? 1 : 0));
  return doses;
}

export type DailyTrackers = {
  todayDate?: string;
  waterOz?: number;
  dailyChecks?: Record<string, boolean>;
  oilDosesToday?: number;
  phaseChecks?: Record<string, boolean>;
};

export function rollDailyState<T extends DailyTrackers>(state: T, today: string): T {
  if (state.todayDate === today) return state;
  return {
    ...state,
    todayDate: today,
    waterOz: 0,
    dailyChecks: {},
    oilDosesToday: 0,
  };
}

export function roundPaceKmh(value: number): number {
  const n = Number(value);
  const base = Number.isFinite(n) ? n : 5.5;
  return Math.round(base * 10) / 10;
}

export function formatPaceKmh(value: number): string {
  return Number(value).toFixed(1);
}

export type CompositionGoal = 'maintain' | 'leanness' | 'obesity';

export function compositionGoal(value: string): CompositionGoal {
  if (value === 'leanness' || value === 'obesity') return value;
  return 'maintain';
}

export function goalAfterModeSelect(mode: string, currentGoal: string): CompositionGoal {
  if (mode === 'leanness' || mode === 'obesity') return mode;
  return compositionGoal(currentGoal);
}
