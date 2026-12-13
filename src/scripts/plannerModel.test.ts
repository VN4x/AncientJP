import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import {
  alliedEnduranceKm,
  breathSequence,
  calibratedLiters,
  calibratedWaterOz,
  fishGramsPerDay,
  hydrationSchedule,
  markdownPlan,
  riceGramsPerDay,
  targetSleepHours,
  timelineItems,
  walkCalories,
  walkDistanceKm,
  walkDistanceMi,
  walkSteps,
  weightKgFromDisplay,
  DRILLS,
} from './plannerModel.ts';

const meals = {
  breakfast: { label: 'Breakfast (SUMMER)', items: ['Fresh seasonal fruit'] },
  luncheon: { label: 'Luncheon (Light Digestive Load)', items: ['Fresh fruit alone'] },
  dinner: { label: 'Dinner & Night-time Sedatives', items: ['Steamed rice'] },
};

function day(goal: string, includeDevBlock = false, drillIndex = 1) {
  const km = walkDistanceKm(45, 5.5);
  return timelineItems({
    wakeTime: '06:30',
    walkMinutes: 45,
    walkDistanceKm: km,
    walkSteps: walkSteps(km),
    goal,
    includeDevBlock,
    drillIndex,
    drills: DRILLS,
    meals: goal === 'leanness' ? { ...meals, luncheon: null } : meals,
  });
}

test('a historical gallon from 06:30 is eight 16 oz doses at the book times', () => {
  const slots = hydrationSchedule('06:30', 128);
  assert.deepEqual(slots.map((slot) => slot.time), ['06:40', '08:30', '11:00', '13:30', '16:00', '17:30', '19:30', '21:00']);
  assert.equal(slots.reduce((sum, slot) => sum + slot.oz, 0), 128);
  assert.equal(slots[0].dose, '16 oz cool spring water (first flush)');
  assert.equal(slots[5].dose, '16 oz cool water after the cold rinse');
  assert.equal(slots[7].dose, '16 oz final flush (90m pre-sleep)');
  assert.equal(slots.some((slot) => slot.dose.includes('plunge')), false);
  assert.equal(hydrationSchedule('06:30', 103).reduce((sum, slot) => sum + slot.oz, 0), 103);
});

test('portions and the march stay on the 72 kg moderate summer figures', () => {
  assert.equal(calibratedWaterOz(72, 'moderate'), 103);
  assert.equal(calibratedLiters(103), '3.05');
  assert.equal(riceGramsPerDay('maintain', 'moderate', 'summer', 72), 397);
  assert.equal(riceGramsPerDay('obesity', 'moderate', 'summer', 72), 0);
  assert.equal(fishGramsPerDay('maintain', 72), 151);
  const km = walkDistanceKm(45, 5.5);
  assert.equal(km, '4.13');
  assert.equal(walkDistanceMi(45, 5.5), '2.56');
  assert.equal(walkSteps(km), 5410);
  assert.equal(walkCalories(5.5, 72, 45), 189);
  assert.equal(alliedEnduranceKm(km), '6.20');
});

test('sleep wording follows Hancock and the timeline keeps Vibecode optional', () => {
  assert.equal(targetSleepHours('maintain'), '7 or 8 hours');
  assert.equal(targetSleepHours('obesity'), 'not more than 5 or 6 hours');
  assert.equal(targetSleepHours('leanness'), 'at least 10 hours');

  const maintain = day('maintain');
  assert.equal(maintain.find((item) => item.id === 't-hands')?.title, 'Light Hand-Edge Strikes (Set 1–2)');
  assert.match(maintain.find((item) => item.id === 't-hands')?.detail || '', /^Light springy recoil blows/);
  assert.match(maintain.find((item) => item.id === 't-hands')?.detail || '', /Stop if the edge bruises or a joint complains/);
  assert.equal((maintain.find((item) => item.id === 't-hands')?.title || '').includes('Toughening'), false);
  assert.equal(maintain.find((item) => item.id === 't-sleep')?.time, '22:30');
  assert.equal(maintain.find((item) => item.id === 't-sleep')?.detail, 'Target: 7 or 8 hours. Loose attire, open window airflow.');
  assert.equal(maintain.find((item) => item.id === 't-drill')?.detail.startsWith('"The Struggle"'), true);
  const breathDrill = day('maintain', false, 0).find((item) => item.id === 't-drill')?.detail || '';
  assert.match(breathDrill, /^Deep Abdominal Breathing \+ Self-Resistant Arm Arcs \+ evening hand-edge set/);
  assert.match(breathDrill, /Let the belly drive one breath out for five counts while the ribs stay quiet/);
  assert.match(breathDrill, /Then let the ribs widen while the belly yields/);
  assert.match(breathDrill, /Stop if the heart pounds violently/);
  assert.match(breathDrill, /Morning about fifteen to twenty minutes\. Later, twenty to thirty/);
  assert.match(maintain.find((item) => item.id === 't-drill')?.detail || '', /Morning about fifteen to twenty minutes\. Later, twenty to thirty/);
  assert.match(maintain.find((item) => item.id === 't-drill')?.detail || '', /Feet as far back and wide apart as possible/);
  assert.match(maintain.find((item) => item.id === 't-drill')?.detail || '', /Stop if you pant or the heart races/);
  assert.match(maintain.find((item) => item.id === 't-drill')?.detail || '', /Surrender by a slap on the thigh or the floor/);
  assert.match(maintain.find((item) => item.id === 't-drill')?.detail || '', /For five slow counts the chest drives forward while the arms hold it back at equal force/);
  assert.match(maintain.find((item) => item.id === 't-drill')?.detail || '', /For the next five the arms win a few centimetres and the chest yields without going slack/);
  assert.match(maintain.find((item) => item.id === 't-drill')?.detail || '', /Then they trade again/);
  assert.match(maintain.find((item) => item.id === 't-drill')?.detail || '', /The lowest abdominal wall extends outward prominently on inhalation and contracts firmly toward the spine on exhalation/);
  assert.match(maintain.find((item) => item.id === 't-drill')?.detail || '', /Do not let a band snap toward the face/);
  assert.match(maintain.find((item) => item.id === 't-drill')?.detail || '', /Elbows stay soft/);
  assert.match(maintain.find((item) => item.id === 't-drill')?.detail || '', /Alternate which side wins/);
  assert.match(maintain.find((item) => item.id === 't-drill')?.detail || '', /Press the chest toward the corner while the arms push the walls away/);
  assert.match(maintain.find((item) => item.id === 't-drill')?.detail || '', /Hands on both jambs at shoulder height/);
  assert.match(maintain.find((item) => item.id === 't-drill')?.detail || '', /The forearms are on both walls/);
  assert.match(maintain.find((item) => item.id === 't-drill')?.detail || '', /Face the corner/);
  assert.match(maintain.find((item) => item.id === 't-drill')?.detail || '', /The chest and the arms trade the role of the missing partner/);
  assert.match(maintain.find((item) => item.id === 't-drill')?.detail || '', /Swap the emphasis every five counts/);
  assert.match(maintain.find((item) => item.id === 't-drill')?.detail || '', /Press the chest through the band while the hands pull backward/);
  assert.match(maintain.find((item) => item.id === 't-drill')?.detail || '', /Loop a light band across the upper back and hold the ends in front/);
  assert.match(maintain.find((item) => item.id === 't-drill')?.detail || '', /The body is slanted back/);
  assert.match(maintain.find((item) => item.id === 't-drill')?.detail || '', /Lean through the frame, then let the arms push you back to the start/);
  assert.match(maintain.find((item) => item.id === 't-drill')?.detail || '', /The hands push the stick away while the chest pushes into it/);
  assert.match(maintain.find((item) => item.id === 't-drill')?.detail || '', /Hold a short stick upright against the sternum/);
  assert.match(maintain.find((item) => item.id === 't-drill')?.detail || '', /Trade which one advances/);
  const wrist = day('maintain', false, 2).find((item) => item.id === 't-drill')?.detail || '';
  assert.match(wrist, /^Wrist-to-Wrist & Self-Resistant Forearm Arcs \+ evening hand-edge set/);
  assert.match(wrist, /The moving arm never goes limp/);
  assert.match(wrist, /One arm arcs outward while the other resists that arc at the wrist, then at the forearm, then at the elbow/);
  assert.match(wrist, /After five counts they swap roles/);
  assert.match(wrist, /This is the book’s own solo form, extended to an alternating current between the two arms/);
  assert.match(wrist, /Clasp your own wrists/);
  assert.match(wrist, /The right arm tries to rise and sweep out while the left presses it down and in/);
  assert.match(wrist, /Reverse/);
  assert.match(wrist, /Repeat the same argument at the elbows and then with the arms crossed at the chest/);
  assert.match(wrist, /Hold a light band in both hands at the waist/);
  assert.match(wrist, /One hand draws the band up and out while the other hand keeps the near end from following/);
  assert.match(wrist, /Trade hands each arc/);
  assert.match(wrist, /Hold the stick level/);
  assert.match(wrist, /One hand tries to lift its end while the other pins its end down, then they exchange/);
  assert.match(wrist, /Keep the stick from striking anything/);
  assert.match(wrist, /One forearm braces the jamb while the free arm sweeps across the body against that fixed pressure/);
  assert.match(wrist, /Step to the other jamb and swap arms/);
  assert.match(wrist, /The resisting arm never stops the arc dead/);
  assert.match(wrist, /Stop if a joint complains/);
  const back = day('maintain', false, 3).find((item) => item.id === 't-drill')?.detail || '';
  assert.match(back, /^Back-to-Back Spinal Leverage Lift \+ evening hand-edge set/);
  assert.match(back, /Stop if the low back pinches/);
  assert.match(back, /You cannot lift a second person alone, so the stick or the doorframe takes their weight and your two arms argue over it/);
  assert.match(back, /Hinge forward for five counts while the hands try to keep the stick from rising, then return tall for five counts while the back resists the hands pulling you down/);
  assert.match(back, /The neck stays long/);
  assert.match(back, /Clasp your hands behind the waist/);
  assert.match(back, /One elbow draws back while the other elbow resists, then they swap, and only then hinge a little at the hips/);
  assert.match(back, /Rest a broom handle across the shoulders, hands wider than the shoulders/);
  assert.match(back, /Hinge forward as if lifting, while each hand in turn tries to press its end of the stick down/);
  assert.match(back, /Hold both jambs behind you/);
  assert.match(back, /Lean the chest forward through the frame while the hands hold you/);
  assert.match(back, /Come back upright against that hold/);
  assert.match(back, /Do not hang from the neck/);
  assert.match(back, /Shoulder blades touch the walls, feet a step forward/);
  assert.match(back, /Press the back into the corner while the hands, clasped at the waist, pull forward/);
  assert.match(back, /Alternate which shoulder presses harder/);
  const seated = day('maintain', false, 4).find((item) => item.id === 't-drill')?.detail || '';
  assert.match(seated, /^Seated Leg Resistance \(Foot, Ankle, Shin & Knee\) \+ evening hand-edge set/);
  assert.match(seated, /Do not bounce/);
  assert.match(seated, /Sit as the book describes, but set one foot against the other, or one foot against the wall/);
  assert.match(seated, /For five counts the right leg drives and the left yields only a little/);
  assert.match(seated, /For five counts they reverse/);
  assert.match(seated, /Run the same trade at the soles, then the inner ankles, then the shins, then the knees/);
  assert.match(seated, /Hands stay on the floor behind you/);
  assert.match(seated, /Soles together, or the sole of one foot against the inner ankle of the other/);
  assert.match(seated, /Stop if a joint complains/);
  const pole = day('maintain', false, 6).find((item) => item.id === 't-drill')?.detail || '';
  assert.match(pole, /^Bamboo Pole Tensioning & Side-Falling Agility \+ evening hand-edge set/);
  assert.match(pole, /Keep the stick clear of the face and of glass/);
  assert.match(pole, /The fall stays onto the side, never flat on the back/);
  assert.match(pole, /Then rise straight up/);
  assert.match(pole, /Stop if a joint complains/);
  assert.equal(maintain.some((item) => item.id === 't-lunch'), true);
  assert.equal(maintain.some((item) => item.id === 't-vibecode'), false);

  const withBlock = day('maintain', true);
  assert.equal(withBlock.find((item) => item.id === 't-vibecode')?.title, 'Modern Deep-Focus / Vibecode Block (Antigravity Mode)');

  const lean = day('leanness');
  assert.equal(lean.some((item) => item.id === 't-lunch'), false);
  assert.equal(lean.find((item) => item.id === 't-bath')?.title, 'Near-Boiling Soak, then Cold Rinse or Shower');
  assert.equal(/Contrast/.test(lean.find((item) => item.id === 't-bath')?.title || ''), false);
  assert.equal(lean.find((item) => item.id === 't-bath')?.detail, '20-min near-boiling soak followed immediately by a cold rinse or shower. The day keeps light food, chiefly rice and vegetables, and approximately one gallon of cool, pure water every 24 hours.');
  assert.equal(day('maintain').find((item) => item.id === 't-bath')?.detail, '20-min near-boiling soak followed immediately by a cold rinse or shower. The day keeps light food, chiefly rice and vegetables, and approximately one gallon of cool, pure water every 24 hours.');
  const obesityBath = day('obesity').find((item) => item.id === 't-bath')?.detail || '';
  assert.equal(obesityBath, '20-min near-boiling soak followed immediately by a cold rinse or shower. The day keeps light food, chiefly rice and vegetables, and approximately one gallon of cool, pure water every 24 hours.');
  assert.equal(/42|45/.test(obesityBath), false);
  assert.equal(day('obesity').find((item) => item.id === 't-sleep')?.detail, 'Target: not more than 5 or 6 hours. The short figure is not a standing bedtime. Loose attire, open window airflow.');
  assert.match(day('maintain', false, 5).find((item) => item.id === 't-drill')?.detail || '', /no neck compression/);
});

test('the daily rotator does not schedule drill 06 as a throat counter', () => {
  assert.equal(DRILLS[5], 'Chest opening and upper-back extension');
  assert.equal(/throat|chin-press|back-breaker/i.test(DRILLS[5]), false);
  const detail = day('maintain', false, 5).find((item) => item.id === 't-drill')?.detail || '';
  assert.match(detail, /^Chest opening and upper-back extension \+ evening hand-edge set/);
  assert.match(detail, /no neck compression/);
  assert.match(detail, /hand-edge strikes stay light/);
  assert.match(detail, /Stop if the edge bruises or a joint complains/);
  assert.match(detail, /Stop if the neck complains/);
  assert.equal(/Throat Counters/.test(detail), false);
});

test('breath presets and the markdown export keep their labels', () => {
  assert.deepEqual(breathSequence('traditional').map((phase) => [phase.label, phase.sec]), [
    ['Abdominal Inhale', 5],
    ['Pause', 2],
    ['Firm Exhale', 6],
  ]);
  assert.equal(breathSequence('box').length, 4);
  assert.equal(breathSequence('evening')[1].sec, 7);

  const items = day('maintain');
  const morning = items.find((item) => item.id === 't-breath-am');
  assert.match(morning?.detail || '', /10–15 min at an open window/);
  assert.match(morning?.detail || '', /The lowest abdominal wall extends outward prominently on inhalation and contracts firmly toward the spine on exhalation/);
  assert.match(morning?.detail || '', /Let the belly drive one breath out for five counts while the ribs stay quiet/);
  assert.match(morning?.detail || '', /Then let the ribs widen while the belly yields/);
  assert.match(morning?.detail || '', /Stop if the heart pounds violently/);
  assert.equal(/expansion & contraction/.test(morning?.detail || ''), false);
  const evening = items.find((item) => item.id === 't-breath-pm');
  assert.match(evening?.detail || '', /10–15 min\. The lowest abdominal wall extends outward prominently on inhalation and contracts firmly toward the spine on exhalation\. Let the belly drive one breath out for five counts while the ribs stay quiet\. Then let the ribs widen while the belly yields\. Stop if the heart pounds violently\. Then release daily tension/);
  assert.equal(/diaphragmatic breathing/i.test(evening?.detail || ''), false);
  const walk = items.find((item) => item.id === 't-walk');
  assert.match(walk?.detail || '', /Barefoot in morning dew if outdoors/);
  assert.match(walk?.detail || '', /The legs carry the march\. They are not the wellspring of stamina/);
  const text = markdownPlan({
    date: '2026-12-05',
    displayWeight: 72,
    unit: 'kg',
    season: 'summer',
    goal: 'maintain',
    activeTargetOz: 128,
    waterBasis: 'historical',
    calibratedWaterOz: 103,
    calibratedLiters: '3.05',
    walkMinutes: 45,
    walkDistanceKm: '4.13',
    walkSteps: 5410,
    alliedEnduranceKm: '6.20',
    targetSleepHours: '7 or 8 hours',
    waterOz: 16,
    items,
    checks: { 't-wake': true },
  });
  assert.match(text, /historical gallon/);
  assert.match(text, /The lowest abdominal wall extends outward prominently on inhalation/);
  assert.match(text, /Evening Breath & Even Temper Review: 10–15 min\. The lowest abdominal wall/);
  assert.match(text, /Water logged today: 16 oz of 128 oz/);
  assert.match(text, /Sleep Target: 7 or 8 hours/);
  assert.match(text, /- \[x\] \*\*06:30\*\* — Wake & Open Windows/);
  assert.match(text, /- \[ \] \*\*22:30\*\*/);
  assert.equal(text.includes('Olive oil'), false);
  assert.equal(text.includes('Cottonseed'), false);

  const lean = markdownPlan({
    date: '2026-12-05',
    displayWeight: 72,
    unit: 'kg',
    season: 'summer',
    goal: 'leanness',
    activeTargetOz: 128,
    waterBasis: 'historical',
    calibratedWaterOz: 103,
    calibratedLiters: '3.05',
    walkMinutes: 45,
    walkDistanceKm: '4.13',
    walkSteps: 5410,
    alliedEnduranceKm: '6.20',
    targetSleepHours: 'at least 10 hours',
    oilDosesToday: 2,
    items,
    checks: {},
  });
  assert.match(lean, /Olive oil: 2 of 4 one-ounce doses logged/);
  assert.match(lean, /Cottonseed oil is not recommended/);
  assert.match(lean, /Sleep Target: at least 10 hours/);
  assert.match(lean, /Water logged today: 0 oz of 128 oz/);
  assert.equal(weightKgFromDisplay('nope', 'kg'), null);
  assert.equal(weightKgFromDisplay(159, 'lb'), 72.1);
});

test('the breath timer says the abdominal wall moves beside the circle', () => {
  const page = readFileSync(new URL('../pages/planner.astro', import.meta.url), 'utf8');
  const circle = page.indexOf('h-36 w-36');
  const caption = page.indexOf('The lowest abdominal wall extends outward prominently on inhalation and contracts firmly toward the spine on exhalation.');
  const circleEnd = page.indexOf('</div>', circle);
  const between = page.slice(circleEnd, caption);
  assert.ok(circle > 0);
  assert.ok(caption > circleEnd);
  assert.match(between, /breathPreset === 'traditional'/);
  assert.equal(between.includes('x-text="breathPhase"'), false);
  assert.equal(breathSequence('traditional')[0].label, 'Abdominal Inhale');
  assert.match(page, /<h2[^>]*>The lowest abdominal wall extends outward prominently on inhalation<\/h2>/);
  assert.match(page, /04 \/\/ Lowest Abdominal Wall/);
  assert.match(page, /5-2-6 Abdominal Wall/);
  assert.equal(page.includes('5-2-6 Traditional'), false);
  assert.match(page, /x-if="breathPreset !== 'traditional'"/);
  assert.match(page, /<option value="5">5 min<\/option>/);
  assert.match(page, /if \(breathPreset === 'traditional' && breathSessionMin < 10\) breathSessionMin = 10/);
  assert.match(page, /x-show="breathPreset === 'traditional'">Morning and evening<\/span>/);
  assert.match(page, /x-show="breathPreset !== 'traditional'" x-cloak>Target<\/span>/);
  const rest = page.indexOf('Rest and repeat morning and evening.');
  assert.ok(rest > circleEnd);
  assert.match(page.slice(circleEnd, rest), /breathPhase === 'Complete'/);
  assert.equal(page.slice(circle, circleEnd).includes('Rest and repeat'), false);
  assert.match(page.slice(circle, circleEnd), /x-show="breathPhase !== 'Complete'" x-text="breathCountdown"/);
  assert.match(page.slice(circle, circleEnd), /max-w-\[6\.5rem\] text-center text-xs font-bold uppercase leading-tight text-sky-200" x-text="breathPhase"/);
  assert.equal(page.slice(circle, circleEnd).includes('tracking-wider'), false);
  const finish = page.indexOf('breathElapsedSec >= self.breathSessionMin * 60');
  const finishBlock = page.slice(finish, finish + 320);
  assert.match(finishBlock, /pauseBreath\(\)/);
  assert.match(finishBlock, /breathPhase = 'Complete'/);
  assert.match(finishBlock, /breathScale = 1/);
  assert.equal(finishBlock.includes('stopBreath()'), false);
  assert.match(page, /stopBreath: function \(\) \{[\s\S]*breathScale = 0\.72/);
  assert.equal(page.includes('Abdominal Lung Expansion'), false);
  assert.equal(page.includes('Diaphragmatic Breathing Pacer</span>'), false);
});
