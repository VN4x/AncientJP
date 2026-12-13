import { splitDoses } from './plannerRules.ts';

export const DRILLS = [
  'Deep Abdominal Breathing + Self-Resistant Arm Arcs',
  '"The Struggle" Full-Body Trunk Resistance',
  'Wrist-to-Wrist & Self-Resistant Forearm Arcs',
  'Back-to-Back Spinal Leverage Lift',
  'Seated Leg Resistance (Foot, Ankle, Shin & Knee)',
  'Chest opening and upper-back extension',
  'Bamboo Pole Tensioning & Side-Falling Agility',
];

const HYDRATION_NOTES = [
  'cool spring water (first flush)',
  'cool water mid-morning',
  'cool water before lunch',
  'cool water afternoon',
  'cool water pre-bath',
  'cool water after the cold rinse',
  'cool water early evening',
  'final flush (90m pre-sleep)',
];

const HYDRATION_OFFSETS = [10, 120, 270, 420, 570, 660, 780, 870];

export type BreathPhase = { label: string; sec: number; scale: number; freq: number };

export type TimelineItem = { id: string; time: string; title: string; detail: string };

export type MealSlot = { label: string; items?: string[] } | null;

export function addMinutes(baseHHMM: string, deltaMins: number): string {
  const parts = (baseHHMM || '06:30').split(':');
  const h = parseInt(parts[0], 10) || 6;
  const m = parseInt(parts[1], 10) || 30;
  const total = (((h * 60 + m + deltaMins) % 1440) + 1440) % 1440;
  const nh = String(Math.floor(total / 60)).padStart(2, '0');
  const nm = String(total % 60).padStart(2, '0');
  return `${nh}:${nm}`;
}

export function weightMin(unit: string): number {
  return unit === 'lb' ? 77 : 35;
}

export function weightMax(unit: string): number {
  return unit === 'lb' ? 441 : 200;
}

export function displayWeight(weightKg: number, unit: string): number {
  return unit === 'lb' ? Math.round(weightKg * 2.20462) : Math.round(weightKg);
}

export function weightKgFromDisplay(val: unknown, unit: string): number | null {
  const n = Number(val);
  if (!isFinite(n)) return null;
  let kg = unit === 'lb' ? n / 2.20462 : n;
  kg = Math.max(35, Math.min(200, kg));
  return Math.round(kg * 10) / 10;
}

export function calibratedWaterOz(weightKg: number, activity: string): number {
  const activityBonusMl = activity === 'heavy' ? 600 : activity === 'moderate' ? 300 : 0;
  const ml = weightKg * 38 + activityBonusMl;
  return Math.round(ml / 29.5735);
}

export function calibratedLiters(oz: number): string {
  return (oz * 0.0295735).toFixed(2);
}

export function walkDistanceKm(minutes: number, speedKmh: number): string {
  return ((minutes / 60) * speedKmh).toFixed(2);
}

export function walkDistanceMi(minutes: number, speedKmh: number): string {
  return ((minutes / 60) * speedKmh * 0.621371).toFixed(2);
}

export function walkSteps(distanceKm: string): number {
  return Math.round(Number(distanceKm) * 1310);
}

export function walkCalories(speedKmh: number, weightKg: number, minutes: number): number {
  const met = speedKmh >= 6.0 ? 4.3 : speedKmh >= 5.0 ? 3.5 : 2.8;
  return Math.round(met * weightKg * (minutes / 60));
}

export function alliedEnduranceKm(distanceKm: string): string {
  return (Number(distanceKm) * 1.5).toFixed(2);
}

export function riceGramsPerDay(goal: string, activity: string, season: string, weightKg: number): number {
  if (goal === 'obesity') return 0;
  const mult = activity === 'heavy' ? 7.5 : activity === 'moderate' ? 5.8 : 4.6;
  const seasonBoost = season === 'winter' ? 1.15 : 0.95;
  return Math.round(weightKg * mult * seasonBoost);
}

export function fishGramsPerDay(goal: string, weightKg: number): number {
  const mult = goal === 'obesity' ? 2.4 : 2.1;
  return Math.round(weightKg * mult);
}

export function targetSleepHours(goal: string): string {
  if (goal === 'leanness') return 'at least 10 hours';
  if (goal === 'obesity') return 'not more than 5 or 6 hours';
  return '7 or 8 hours';
}

export function hydrationSchedule(wakeTime: string, targetOz: number) {
  const doses = splitDoses(targetOz, 8);
  return HYDRATION_OFFSETS.map((mins, i) => ({
    time: addMinutes(wakeTime, mins),
    dose: `${doses[i]} oz ${HYDRATION_NOTES[i]}`,
    oz: doses[i],
  }));
}

export function mealText(slot?: { items?: string[] } | null): string {
  return slot ? (slot.items || []).join(' · ') : '';
}

export function timelineItems(input: {
  wakeTime: string;
  walkMinutes: number;
  walkDistanceKm: string;
  walkSteps: number;
  goal: string;
  includeDevBlock: boolean;
  drillIndex: number;
  drills: string[];
  meals: { breakfast: MealSlot; luncheon: MealSlot; dinner: MealSlot };
}): TimelineItem[] {
  const meals = input.meals;
  const sleepMins = input.goal === 'leanness' ? 600 : input.goal === 'obesity' ? 360 : 480;
  const bedDelta = 1440 - sleepMins;
  const wake = input.wakeTime;
  const items: TimelineItem[] = [
    { id: 't-wake', time: wake, title: 'Wake & Open Windows', detail: 'Air out sleeping space + 16 oz cool spring/distilled water flush.' },
    { id: 't-breath-am', time: addMinutes(wake, 15), title: 'Morning Deep Abdominal Breathing', detail: '10–15 min at an open window. The lowest abdominal wall extends outward prominently on inhalation and contracts firmly toward the spine on exhalation. Let the belly drive one breath out for five counts while the ribs stay quiet. Then let the ribs widen while the belly yields. Stop if the heart pounds violently.' },
    { id: 't-walk', time: addMinutes(wake, 30), title: `Morning Dew Walk (${input.walkMinutes} min)`, detail: `${input.walkDistanceKm} km (${input.walkSteps} steps). Barefoot in morning dew if outdoors. The legs carry the march. They are not the wellspring of stamina.` },
    { id: 't-breakfast', time: addMinutes(wake, 85), title: meals.breakfast?.label || '', detail: mealText(meals.breakfast) },
    { id: 't-hands', time: addMinutes(wake, 180), title: 'Light Hand-Edge Strikes (Set 1–2)', detail: 'Light springy recoil blows against wooden desk/chair arm (outer hand edge). Stop if the edge bruises or a joint complains.' },
  ];

  if (meals.luncheon) {
    items.push({
      id: 't-lunch',
      time: addMinutes(wake, 345),
      title: meals.luncheon.label,
      detail: mealText(meals.luncheon),
    });
  }

  if (input.includeDevBlock) {
    items.push({
      id: 't-vibecode',
      time: addMinutes(wake, 450),
      title: 'Modern Deep-Focus / Vibecode Block (Antigravity Mode)',
      detail: 'Plain weak green tea (zero milk/sugar!), wrist-to-wrist forearm decompression, & upright spinal posture every 45 min.',
    });
  }

  const drill = input.drills[input.drillIndex];
  items.push(
    {
      id: 't-drill',
      time: addMinutes(wake, 540),
      title: 'Daily Resistant Movement Drill',
      detail: `${drill} + evening hand-edge set.${input.drillIndex === 0 ? ' Let the belly drive one breath out for five counts while the ribs stay quiet. Then let the ribs widen while the belly yields. Stop if the heart pounds violently.' : ''}${input.drillIndex === 1 ? ' The chest and the arms trade the role of the missing partner. Feet as far back and wide apart as possible. Stop if you pant or the heart races. Surrender by a slap on the thigh or the floor. For five slow counts the chest drives forward while the arms hold it back at equal force. For the next five the arms win a few centimetres and the chest yields without going slack. Then they trade again. The lowest abdominal wall extends outward prominently on inhalation and contracts firmly toward the spine on exhalation. Loop a light band across the upper back and hold the ends in front. Press the chest through the band while the hands pull backward. Swap the emphasis every five counts. Do not let a band snap toward the face. Hands on both jambs at shoulder height. The body is slanted back. Lean through the frame, then let the arms push you back to the start. Elbows stay soft. Face the corner. The forearms are on both walls. Press the chest toward the corner while the arms push the walls away. Alternate which side wins. Hold a short stick upright against the sternum. The hands push the stick away while the chest pushes into it. Trade which one advances.' : ''}${input.drillIndex === 2 ? ' This is the book’s own solo form, extended to an alternating current between the two arms. Clasp your own wrists. The right arm tries to rise and sweep out while the left presses it down and in. Reverse. Repeat the same argument at the elbows and then with the arms crossed at the chest. Hold a light band in both hands at the waist. One hand draws the band up and out while the other hand keeps the near end from following. Trade hands each arc. Hold the stick level. One hand tries to lift its end while the other pins its end down, then they exchange. Keep the stick from striking anything. One forearm braces the jamb while the free arm sweeps across the body against that fixed pressure. Step to the other jamb and swap arms. One arm arcs outward while the other resists that arc at the wrist, then at the forearm, then at the elbow. After five counts they swap roles. The moving arm never goes limp. The resisting arm never stops the arc dead. Stop if a joint complains.' : ''}${input.drillIndex === 3 ? ' You cannot lift a second person alone, so the stick or the doorframe takes their weight and your two arms argue over it. Hinge forward for five counts while the hands try to keep the stick from rising, then return tall for five counts while the back resists the hands pulling you down. The neck stays long. Clasp your hands behind the waist. One elbow draws back while the other elbow resists, then they swap, and only then hinge a little at the hips. Rest a broom handle across the shoulders, hands wider than the shoulders. Hinge forward as if lifting, while each hand in turn tries to press its end of the stick down. Hold both jambs behind you. Lean the chest forward through the frame while the hands hold you. Come back upright against that hold. Do not hang from the neck. Shoulder blades touch the walls, feet a step forward. Press the back into the corner while the hands, clasped at the waist, pull forward. Alternate which shoulder presses harder. Stop if the low back pinches.' : ''}${input.drillIndex === 4 ? ' Sit as the book describes, but set one foot against the other, or one foot against the wall. For five counts the right leg drives and the left yields only a little. For five counts they reverse. Run the same trade at the soles, then the inner ankles, then the shins, then the knees. Hands stay on the floor behind you. Soles together, or the sole of one foot against the inner ankle of the other. Do not bounce. Stop if a joint complains.' : ''}${input.drillIndex === 5 ? ' Training limit: no neck compression, no partner drill without a cooperative partner, and hand-edge strikes stay light. Stop if the edge bruises or a joint complains. Stop if the neck complains.' : ''}${input.drillIndex === 6 ? ' Keep the stick clear of the face and of glass. The fall stays onto the side, never flat on the back. Then rise straight up. Stop if a joint complains.' : ''} Morning about fifteen to twenty minutes. Later, twenty to thirty.`,
    },
    {
      id: 't-bath',
      time: addMinutes(wake, 615),
      title: 'Near-Boiling Soak, then Cold Rinse or Shower',
      detail: '20-min near-boiling soak followed immediately by a cold rinse or shower. The day keeps light food, chiefly rice and vegetables, and approximately one gallon of cool, pure water every 24 hours.',
    },
    { id: 't-dinner', time: addMinutes(wake, 690), title: meals.dinner?.label || '', detail: mealText(meals.dinner) },
    { id: 't-breath-pm', time: addMinutes(wake, bedDelta - 35), title: 'Evening Breath & Even Temper Review', detail: '10–15 min. The lowest abdominal wall extends outward prominently on inhalation and contracts firmly toward the spine on exhalation. Let the belly drive one breath out for five counts while the ribs stay quiet. Then let the ribs widen while the belly yields. Stop if the heart pounds violently. Then release daily tension.' },
    { id: 't-sleep', time: addMinutes(wake, bedDelta), title: 'Ventilated Night-Air Sleep', detail: `Target: ${targetSleepHours(input.goal)}.${input.goal === 'obesity' ? ' The short figure is not a standing bedtime.' : ''} Loose attire, open window airflow.` },
  );

  return items;
}

export function breathSequence(preset: string): BreathPhase[] {
  if (preset === 'box') {
    return [
      { label: 'Inhale', sec: 4, scale: 1.0, freq: 392 },
      { label: 'Hold', sec: 4, scale: 1.0, freq: 440 },
      { label: 'Exhale', sec: 4, scale: 0.68, freq: 330 },
      { label: 'Hold Empty', sec: 4, scale: 0.68, freq: 294 },
    ];
  }
  if (preset === 'evening') {
    return [
      { label: 'Inhale Nose', sec: 4, scale: 1.0, freq: 392 },
      { label: 'Hold Calmly', sec: 7, scale: 1.0, freq: 440 },
      { label: 'Slow Exhale', sec: 8, scale: 0.66, freq: 294 },
    ];
  }
  return [
    { label: 'Abdominal Inhale', sec: 5, scale: 1.02, freq: 392 },
    { label: 'Pause', sec: 2, scale: 1.02, freq: 440 },
    { label: 'Firm Exhale', sec: 6, scale: 0.68, freq: 329 },
  ];
}

export function markdownPlan(input: {
  date: string;
  displayWeight: number;
  unit: string;
  season: string;
  goal: string;
  activeTargetOz: number;
  waterBasis: string;
  calibratedWaterOz: number;
  calibratedLiters: string;
  walkMinutes: number;
  walkDistanceKm: string;
  walkSteps: number;
  alliedEnduranceKm: string;
  targetSleepHours: string;
  oilDosesToday?: number;
  waterOz?: number;
  items: TimelineItem[];
  checks: Record<string, boolean | undefined>;
}): string {
  const basis = input.waterBasis === 'calibrated' ? 'today’s target' : 'historical gallon';
  const oilDoses = Math.max(0, Math.min(4, Math.round(Number(input.oilDosesToday) || 0)));
  const waterLogged = Math.max(0, Math.round(Number(input.waterOz) || 0));
  const lines = [
    `# KŪKAN & KAEN — Daily Vitality Plan (${input.date})`,
    `- Profile: ${input.displayWeight} ${input.unit} | Season: ${input.season.toUpperCase()} | Goal: ${input.goal.toUpperCase()}`,
    `- Hydration Target: ${input.activeTargetOz} oz active (${basis}) / 128 oz historical / ${input.calibratedWaterOz} oz (${input.calibratedLiters} L) calibrated`,
    `- Water logged today: ${waterLogged} oz of ${input.activeTargetOz} oz`,
    `- Daily Walk: ${input.walkMinutes} min (${input.walkDistanceKm} km / ~${input.walkSteps} steps) | +50% Allied Benchmark: ${input.alliedEnduranceKm} km`,
    `- Sleep Target: ${input.targetSleepHours}`,
    ...(input.goal === 'leanness'
      ? [`- Olive oil: ${oilDoses} of 4 one-ounce doses logged. Target 3 to 4 times a day, two with the meals. Cottonseed oil is not recommended.`]
      : []),
    '',
    '## Chronological Schedule',
  ];
  for (const item of input.items) {
    const mark = input.checks[item.id] ? '[x]' : '[ ]';
    lines.push(`- ${mark} **${item.time}** — ${item.title}: ${item.detail}`);
  }
  return lines.join('\n');
}
