export const STORAGE_KEY = 'kukan_kaen_state_v1';
export const HISTORICAL_WATER_OZ = 128;

export type MealSlot = {
  label: string;
  shortLabel: string;
  eyebrow: string;
  items: string[];
};

export type DayMeals = {
  breakfast: MealSlot;
  luncheon: MealSlot | null;
  dinner: MealSlot;
};

export type MealCatalog = Record<string, Record<string, DayMeals>>;

export type KukanProfile = {
  weightKg: number;
  unit: string;
  season: string;
  goal: string;
  wakeTime: string;
  activity: string;
  includeDevBlock: boolean;
  waterBasis: string;
};

export type KukanSavedState = {
  profile: KukanProfile;
  todayDate: string;
  waterOz: number;
  walkMinutes: number;
  walkSpeedKmh: number;
  dailyChecks: Record<string, boolean>;
  phaseChecks: Record<string, boolean>;
  roadmapStartedOn: string;
  drillIndex: number;
  oilDosesToday: number;
};

type StorageLike = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
};

type RollDaily = <T extends KukanSavedState>(state: T, today: string) => T;

export type KukanStateApi = {
  STORAGE_KEY: string;
  todayStr: () => string;
  load: () => KukanSavedState;
  save: (nextState: KukanSavedState) => KukanSavedState;
  update: (mutator: (state: KukanSavedState) => KukanSavedState | void) => KukanSavedState;
  playTone: (freq?: number, durationMs?: number, gainLevel?: number) => void;
  HISTORICAL_WATER_OZ: number;
  calibratedWaterOz: (profile?: Partial<KukanProfile>) => number;
  activeTargetOz: (state?: { profile?: Partial<KukanProfile> }) => number;
  waterCapOz: (state?: { profile?: Partial<KukanProfile> }) => number;
  roadmapTaskIds: string[];
  roadmapStats: (state?: { phaseChecks?: Record<string, boolean> }) => { done: number; total: number; pct: number };
  roadmapWeekNumber: (state?: { roadmapStartedOn?: string }) => number;
  roadmapMark: (state?: { roadmapStartedOn?: string }) => string;
  roadmapCaption: (state?: { roadmapStartedOn?: string }) => string;
  mealsFor: (season: string, goal: string) => DayMeals;
  mealLine: (items?: string[]) => string;
};

type AudioWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
  __kukanAudioCtx?: AudioContext;
  KukanRules?: { rollDailyState: RollDaily };
  KukanState?: KukanStateApi;
};

function emptyMeals(): DayMeals {
  return {
    breakfast: { label: 'Breakfast', shortLabel: 'BREAKFAST', eyebrow: 'BREAKFAST', items: [] },
    luncheon: null,
    dinner: { label: 'Dinner', shortLabel: 'DINNER', eyebrow: 'DINNER', items: [] },
  };
}

export function todayStr(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function defaultState(today = todayStr()): KukanSavedState {
  return {
    profile: {
      weightKg: 72,
      unit: 'kg',
      season: 'summer',
      goal: 'maintain',
      wakeTime: '06:30',
      activity: 'moderate',
      includeDevBlock: false,
      waterBasis: 'historical',
    },
    todayDate: today,
    waterOz: 0,
    walkMinutes: 45,
    walkSpeedKmh: 5.5,
    dailyChecks: {},
    phaseChecks: {},
    roadmapStartedOn: today,
    drillIndex: 1,
    oilDosesToday: 0,
  };
}

export function mealsFromCatalog(catalog: MealCatalog, season: string, goal: string): DayMeals {
  const s = season === 'winter' ? 'winter' : 'summer';
  const g = goal === 'leanness' || goal === 'obesity' ? goal : 'maintain';
  let row = catalog[s] && catalog[s][g];
  if (!row && catalog.summer) row = catalog.summer.maintain;
  return row || emptyMeals();
}

export function mealLine(items?: string[]): string {
  return (items || []).join(' · ');
}

export function calibratedWaterOz(profile?: Partial<KukanProfile>): number {
  const p = profile || {};
  const kg = Number(p.weightKg) || 72;
  const bonus = p.activity === 'heavy' ? 600 : p.activity === 'moderate' ? 300 : 0;
  return Math.round((kg * 38 + bonus) / 29.5735);
}

export function activeTargetOz(state?: { profile?: Partial<KukanProfile> }): number {
  const profile = (state && state.profile) || {};
  if (profile.waterBasis === 'calibrated') return calibratedWaterOz(profile);
  return HISTORICAL_WATER_OZ;
}

export function waterCapOz(state?: { profile?: Partial<KukanProfile> }): number {
  return Math.max(192, Math.round(activeTargetOz(state) * 1.5));
}

export function parseIsoDate(iso?: string): Date | null {
  const p = String(iso || '').split('-');
  if (p.length !== 3) return null;
  const y = Number(p[0]);
  const m = Number(p[1]);
  const d = Number(p[2]);
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d);
}

export function roadmapStats(
  taskIds: string[],
  state?: { phaseChecks?: Record<string, boolean> },
): { done: number; total: number; pct: number } {
  const checks = (state && state.phaseChecks) || {};
  let done = 0;
  for (let i = 0; i < taskIds.length; i += 1) {
    if (checks[taskIds[i]]) done += 1;
  }
  const total = taskIds.length;
  return { done, total, pct: total ? Math.min(100, Math.round((done / total) * 100)) : 0 };
}

export function roadmapWeekNumber(state?: { roadmapStartedOn?: string }, today = todayStr()): number {
  const start = parseIsoDate(state && state.roadmapStartedOn) || parseIsoDate(today);
  const todayDate = parseIsoDate(today);
  let diff = Math.floor(((todayDate as Date).getTime() - (start as Date).getTime()) / 86400000);
  if (!isFinite(diff) || diff < 0) diff = 0;
  return Math.floor(diff / 7) + 1;
}

export function roadmapMark(state?: { roadmapStartedOn?: string }, today = todayStr()): string {
  const week = roadmapWeekNumber(state, today);
  return week >= 7 ? '7W 7+' : `7W ${week}`;
}

export function roadmapCaption(state?: { roadmapStartedOn?: string }, today = todayStr()): string {
  const week = roadmapWeekNumber(state, today);
  const iso = (state && state.roadmapStartedOn) || today;
  const p = String(iso).split('-');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const shown = p.length === 3 ? `${Number(p[2])} ${months[Number(p[1]) - 1]}` : iso;
  return `Started ${shown} · ${week >= 7 ? 'Week 7+' : `Week ${week}`}`;
}

export function playTone(
  win: AudioWindow,
  freq?: number,
  durationMs?: number,
  gainLevel?: number,
): void {
  try {
    const AudioCtx = win.AudioContext || win.webkitAudioContext;
    if (!AudioCtx) return;
    if (!win.__kukanAudioCtx) {
      win.__kukanAudioCtx = new AudioCtx();
    }
    const ctx = win.__kukanAudioCtx;
    if (ctx.state === 'suspended') ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq || 432, ctx.currentTime);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(gainLevel || 0.08, ctx.currentTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + (durationMs || 450) / 1000);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + (durationMs || 450) / 1000 + 0.04);
  } catch {
    /* audio is optional */
  }
}

export function createKukanState(options: {
  storage: StorageLike;
  today?: () => string;
  rollDailyState: RollDaily;
  roadmapTaskIds: string[];
  mealCatalog: MealCatalog;
  dispatch?: (state: KukanSavedState) => void;
  toneWindow?: AudioWindow;
}): KukanStateApi {
  const storage = options.storage;
  const currentToday = options.today || todayStr;
  const taskIds = options.roadmapTaskIds;
  const catalog = options.mealCatalog;

  function saveState(nextState: KukanSavedState): KukanSavedState {
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    } catch {
      /* private mode or a full quota still notifies listeners */
    }
    if (options.dispatch) options.dispatch(nextState);
    return nextState;
  }

  function loadState(): KukanSavedState {
    const today = currentToday();
    const base = defaultState(today);
    try {
      const raw = storage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const parsed = JSON.parse(raw) as Partial<KukanSavedState> & { profile?: Partial<KukanProfile> };
      const merged = Object.assign({}, base, parsed) as KukanSavedState;
      merged.profile = Object.assign({}, base.profile, parsed.profile || {});
      merged.phaseChecks = Object.assign({}, parsed.phaseChecks || {});
      let dirty = false;
      if (!parsed.roadmapStartedOn) {
        merged.roadmapStartedOn = today;
        dirty = true;
      }
      const drillIdx = Number(merged.drillIndex);
      if (!isFinite(drillIdx) || drillIdx < 0 || drillIdx > 6) {
        merged.drillIndex = 1;
        dirty = true;
      } else {
        merged.drillIndex = drillIdx;
      }
      let next = merged;
      if (merged.todayDate !== today) {
        next = options.rollDailyState(merged, today);
        dirty = true;
      }
      if (dirty) saveState(next);
      return next;
    } catch {
      return base;
    }
  }

  function updateState(mutator: (state: KukanSavedState) => KukanSavedState | void): KukanSavedState {
    const current = loadState();
    const updated = mutator(current) || current;
    return saveState(updated);
  }

  return {
    STORAGE_KEY,
    todayStr: currentToday,
    load: loadState,
    save: saveState,
    update: updateState,
    playTone: (freq, durationMs, gainLevel) => {
      if (options.toneWindow) playTone(options.toneWindow, freq, durationMs, gainLevel);
    },
    HISTORICAL_WATER_OZ,
    calibratedWaterOz,
    activeTargetOz,
    waterCapOz,
    roadmapTaskIds: taskIds,
    roadmapStats: (state) => roadmapStats(taskIds, state),
    roadmapWeekNumber: (state) => roadmapWeekNumber(state, currentToday()),
    roadmapMark: (state) => roadmapMark(state, currentToday()),
    roadmapCaption: (state) => roadmapCaption(state, currentToday()),
    mealsFor: (season, goal) => mealsFromCatalog(catalog, season, goal),
    mealLine,
  };
}

function readJsonAttribute(root: Element, name: string, fallback: unknown): unknown {
  try {
    return JSON.parse(root.getAttribute(name) || JSON.stringify(fallback));
  } catch {
    return fallback;
  }
}

export function installKukanState(doc: Document = document, win: AudioWindow = window): KukanStateApi {
  const roadmapTaskIds = readJsonAttribute(doc.documentElement, 'data-roadmap-tasks', []) as string[];
  const mealCatalog = readJsonAttribute(doc.documentElement, 'data-meals', {}) as MealCatalog;
  const api = createKukanState({
    storage: win.localStorage,
    rollDailyState: (state, today) => {
      if (!win.KukanRules) throw new Error('KukanRules is not ready');
      return win.KukanRules.rollDailyState(state, today);
    },
    roadmapTaskIds: Array.isArray(roadmapTaskIds) ? roadmapTaskIds : [],
    mealCatalog: mealCatalog && typeof mealCatalog === 'object' ? mealCatalog : {},
    dispatch: (state) => {
      win.dispatchEvent(new CustomEvent('kukan-state-updated', { detail: state }));
    },
    toneWindow: win,
  });
  win.KukanState = api;
  return api;
}
