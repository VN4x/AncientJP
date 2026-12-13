import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { MOVEMENT_MATRIX } from '../data/vitalityData.ts';
import {
  ALONE_DAY_LIMIT,
  ALONE_DAY_ORDER,
  alonePracticeText,
  sentenceTrainsThroatOrJaw,
} from './alonePractice.ts';

const PARTNER_ONLY_STEPS = [/adam['’]s apple/i, /jaw-?bones?/i, /dig(?:ging)? thumbs/i, /shov(?:e|ing) back/i];

test('drill 06 training limit says to stop if the edge bruises', () => {
  const drill = MOVEMENT_MATRIX.find((item) => item.number === 6);
  assert.match(drill?.limit || '', /no neck compression/);
  assert.match(drill?.limit || '', /hand-edge strikes stay light/);
  assert.match(drill?.limit || '', /Stop if the edge bruises or a joint complains/);
});

test('drill 06 alone does not train the throat or jaw', () => {
  const drill = MOVEMENT_MATRIX.find((item) => item.number === 6);
  assert.ok(drill?.alone);
  const copy = alonePracticeText(drill);
  assert.equal(copy.includes(drill.extraText ?? '___missing_extra___'), false);
  for (const pattern of PARTNER_ONLY_STEPS) {
    assert.equal(pattern.test(copy), false, pattern.source);
  }
  const training = copy.split(/(?<=[.!?])\s+/).filter(sentenceTrainsThroatOrJaw);
  assert.deepEqual(training, []);
  assert.match(copy, /throat counter are not practised alone/i);
  assert.match(copy, /never pressed/i);
});

test('drill 06 alone title is the chest opening, not the chin-press', () => {
  const drill = MOVEMENT_MATRIX.find((item) => item.number === 6);
  assert.ok(drill?.alone?.name);
  assert.match(drill.name, /Chin-Press/);
  assert.match(drill.name, /Back-Breaker/);
  assert.match(drill.alone.name, /chest opening/i);
  assert.equal(/chin-press|back-breaker|throat|jaw/i.test(drill.alone.name), false);
  const page = readFileSync(new URL('../pages/practice.astro', import.meta.url), 'utf8');
  const nameAt = page.indexOf('drill.alone.name');
  assert.ok(nameAt > 0);
  assert.match(page.slice(nameAt - 120, nameAt), /company === 'alone'/);
});

test('drill 06 alone focus is the chest opening, not the throat counter', () => {
  const drill = MOVEMENT_MATRIX.find((item) => item.number === 6);
  assert.ok(drill?.alone?.focus);
  assert.match(drill.focus, /defensive throat counters/);
  assert.match(drill.alone.focus, /chest opening/i);
  assert.equal(/\bthroat\b|\bjaw\b/i.test(drill.alone.focus), false);
  assert.equal(sentenceTrainsThroatOrJaw(drill.alone.focus), false);
  const page = readFileSync(new URL('../pages/practice.astro', import.meta.url), 'utf8');
  const focusAt = page.indexOf('drill.alone.focus');
  assert.ok(focusAt > 0);
  assert.match(page.slice(focusAt - 80, focusAt), /company === 'alone'/);
});

test('the deep-breathing alone flow draws the breath for 10 to 15 minutes, morning and evening', () => {
  const drill = MOVEMENT_MATRIX.find((item) => item.id === 'deep-breathing');
  assert.ok(drill?.alone);
  assert.match(drill.alone.flow, /The breath itself is drawn for 10 to 15 minutes, morning and evening/);
  assert.match(drill.alone.flow, /the lowest abdominal wall extending outward prominently on inhalation and contracting firmly toward the spine on exhalation/);
  assert.match(drill.alone.flow, /Stand at an open window with the feet shoulder-width apart/);
  assert.match(drill.alone.flow, /one breath out for five counts/);
  const hands = drill.alone.implements.find((tool) => tool.name === 'Two limbs');
  assert.match(hands?.how || '', /The lowest abdominal wall extends outward prominently on inhalation/);
  assert.match(hands?.how || '', /on exhalation it contracts firmly toward the spine/);
  assert.equal(/belly expands/i.test(hands?.how || ''), false);
  const doorway = drill.alone.implements.find((tool) => tool.name === 'Doorway');
  assert.match(doorway?.how || '', /The lowest abdominal wall extends outward prominently on inhalation/);
  assert.match(doorway?.how || '', /contracts firmly toward the spine on exhalation/);
  assert.match(doorway?.how || '', /Stand in the frame with the feet shoulder-width apart, fingertips on both jambs/);
  assert.match(doorway?.how || '', /chest opens into the doorway without the neck reaching/);
  assert.match(drill.execution, /Draw air deep into the lungs for 10 to 15 minutes/);
  assert.match(drill.setup, /Stand erect in open outdoor air or before an open window with feet shoulder-width apart/);
  assert.match(drill.setup, /Draw the breath for 10 to 15 minutes, morning and evening/);
  assert.match(drill.focus, /The lowest abdominal wall extends outward prominently on inhalation and contracts firmly toward the spine on exhalation/);
  assert.equal(/internal organ massage/i.test(drill.focus), false);
  assert.equal(/\bthroat\b|\bjaw\b/i.test(drill.alone.flow), false);
});

test('the corner struggle wall line places the feet as far back and wide apart as possible', () => {
  const drill = MOVEMENT_MATRIX.find((item) => item.id === 'the-struggle');
  const wall = drill?.alone?.implements.find((tool) => tool.name === 'Wall corner');
  assert.match(wall?.how || '', /feet as far back and wide apart as possible/);
  assert.equal(/feet well back/i.test(wall?.how || ''), false);
  assert.match(drill?.setup || '', /Place feet as far back and wide apart as possible/);
  const doorway = drill?.alone?.implements.find((tool) => tool.name === 'Doorway');
  assert.match(doorway?.how || '', /feet as far back and wide apart as possible/);
  assert.match(doorway?.how || '', /Hands on both jambs at shoulder height/);
  assert.match(doorway?.how || '', /Elbows stay soft/);
  assert.equal(/as in the partner stance/i.test(doorway?.how || ''), false);
  assert.match(drill?.alone?.flow || '', /feet as far back and wide apart as possible/);
  assert.match(drill?.alone?.flow || '', /The lowest abdominal wall extends outward prominently on inhalation and contracts firmly toward the spine on exhalation/);
  assert.equal(/keep the breath low/i.test(drill?.alone?.flow || ''), false);
  assert.match(drill?.alone?.flow || '', /Stop if you pant or the heart races/);
  assert.match(drill?.execution || '', /without overtaxing the heart/);
  assert.match(drill?.execution || '', /Stop if you pant or the heart races/);
});

test('the wrist-and-arm lines stop if a joint complains', () => {
  const drill = MOVEMENT_MATRIX.find((item) => item.id === 'wrist-arm-resistance');
  assert.match(drill?.execution || '', /constant counter-resistance without stopping the movement/);
  assert.match(drill?.execution || '', /Stop if a joint complains/);
  assert.match(drill?.alone?.flow || '', /the resisting arm never stops it dead/);
  assert.match(drill?.alone?.flow || '', /Stop if a joint complains/);
  assert.match(drill?.extraText || '', /equal self-applied muscular resistance/);
  assert.match(drill?.extraText || '', /Stop if a joint complains/);
  const limbs = drill?.alone?.implements.find((tool) => tool.name === 'Two limbs');
  assert.match(limbs?.how || '', /Clasp your own wrists/);
  assert.match(limbs?.how || '', /Stop if a joint complains/);
  const band = drill?.alone?.implements.find((tool) => tool.name === 'Rubber band');
  assert.match(band?.how || '', /draws the band up and out/);
  assert.match(band?.how || '', /Stop if a joint complains/);
  const stick = drill?.alone?.implements.find((tool) => tool.name === 'Wooden stick');
  assert.match(stick?.how || '', /Keep the stick from striking anything/);
  assert.match(stick?.how || '', /Stop if a joint complains/);
  const doorway = drill?.alone?.implements.find((tool) => tool.name === 'Doorway');
  assert.match(doorway?.how || '', /One forearm braces the jamb/);
  assert.match(doorway?.how || '', /Stop if a joint complains/);
});

test('the back-to-back lines stop if the low back pinches', () => {
  const drill = MOVEMENT_MATRIX.find((item) => item.id === 'back-to-back-lift');
  const limbs = drill?.alone?.implements.find((tool) => tool.name === 'Two limbs');
  assert.match(limbs?.how || '', /Clasp your hands behind the waist/);
  assert.match(limbs?.how || '', /Stop if the low back pinches/);
  const stick = drill?.alone?.implements.find((tool) => tool.name === 'Wooden stick');
  assert.match(stick?.how || '', /Hinge forward as if lifting/);
  assert.match(stick?.how || '', /Stop if the low back pinches/);
  const doorway = drill?.alone?.implements.find((tool) => tool.name === 'Doorway');
  assert.match(doorway?.how || '', /Do not hang from the neck/);
  assert.match(doorway?.how || '', /Stop if the low back pinches/);
  const corner = drill?.alone?.implements.find((tool) => tool.name === 'Wall corner');
  assert.match(corner?.how || '', /Press the back into the corner/);
  assert.match(corner?.how || '', /Stop if the low back pinches/);
  assert.match(drill?.alone?.flow || '', /Stop if the low back pinches/);
  assert.match(drill?.execution || '', /holding them suspended for 10 to 60 seconds/);
  assert.match(drill?.execution || '', /Stop if the low back pinches/);
});

test('the seated-leg lines stop if a joint complains', () => {
  const drill = MOVEMENT_MATRIX.find((item) => item.id === 'seated-leg-resistance');
  assert.match(drill?.execution || '', /drive the opponent backward/);
  assert.match(drill?.execution || '', /Stop if a joint complains/);
  assert.match(drill?.alone?.flow || '', /Do not bounce/);
  assert.match(drill?.alone?.flow || '', /Stop if a joint complains/);
  const limbs = drill?.alone?.implements.find((tool) => tool.name === 'Two limbs');
  assert.match(limbs?.how || '', /Lift both and let them push/);
  assert.match(limbs?.how || '', /Stop if a joint complains/);
  const corner = drill?.alone?.implements.find((tool) => tool.name === 'Wall corner');
  assert.match(corner?.how || '', /presses that ankle or shin/);
  assert.match(corner?.how || '', /Stop if a joint complains/);
  const band = drill?.alone?.implements.find((tool) => tool.name === 'Rubber band');
  assert.match(band?.how || '', /Press the knees out against it/);
  assert.match(band?.how || '', /Stop if a joint complains/);
  const doorway = drill?.alone?.implements.find((tool) => tool.name === 'Doorway');
  assert.match(doorway?.how || '', /Press the knees outward into the frame/);
  assert.match(doorway?.how || '', /Stop if a joint complains/);
});

test('the pole lines stop if a joint complains', () => {
  const drill = MOVEMENT_MATRIX.find((item) => item.id === 'pole-tensioning-agility');
  const stick = drill?.alone?.implements.find((tool) => tool.name === 'Wooden stick');
  assert.match(stick?.how || '', /Keep it clear of the face and of glass/);
  assert.match(stick?.how || '', /Stop if a joint complains/);
  const limbs = drill?.alone?.implements.find((tool) => tool.name === 'Two limbs');
  assert.match(limbs?.how || '', /clasp the hands and try to pull them apart/);
  assert.match(limbs?.how || '', /Stop if a joint complains/);
  const band = drill?.alone?.implements.find((tool) => tool.name === 'Rubber band');
  assert.match(band?.how || '', /Do not aim the band at the eyes/);
  assert.match(band?.how || '', /Stop if a joint complains/);
  const doorway = drill?.alone?.implements.find((tool) => tool.name === 'Doorway');
  assert.match(doorway?.how || '', /Twist as if turning a pole/);
  assert.match(doorway?.how || '', /Stop if a joint complains/);
  assert.match(drill?.alone?.flow || '', /never flat on the back/);
  assert.match(drill?.alone?.flow || '', /Stop if a joint complains/);
  assert.match(drill?.execution || '', /mutual pulling, pushing, and twisting/);
  assert.match(drill?.execution || '', /Stop if a joint complains/);
  assert.match(drill?.extraText || '', /never landing flat on the back/);
  assert.match(drill?.extraText || '', /Stop if a joint complains/);
});

test('the alone day order shows the throat and jaw limit', () => {
  assert.match(ALONE_DAY_LIMIT, /do not press the throat or jaw/i);
  assert.match(ALONE_DAY_LIMIT, /Hand-edge strikes stay light/);
  assert.match(ALONE_DAY_LIMIT, /Stop if the edge bruises or a joint complains/);
  const limitTraining = ALONE_DAY_LIMIT.split(/(?<=[.!?])\s+/).filter(sentenceTrainsThroatOrJaw);
  assert.deepEqual(limitTraining, []);
  assert.equal(/\bthroat\b|\bjaw\b/i.test(ALONE_DAY_ORDER), false);
  assert.match(ALONE_DAY_ORDER, /deep diaphragmatic breath at the window with the feet shoulder-width apart/);
  assert.match(ALONE_DAY_ORDER, /the lowest abdominal wall extending outward prominently on inhalation and contracting firmly toward the spine on exhalation/);
  assert.match(ALONE_DAY_ORDER, /The breath itself is drawn for 10 to 15 minutes, morning and evening/);
  assert.match(ALONE_DAY_ORDER, /Let the belly drive one breath out for five counts while the ribs stay quiet/);
  assert.match(ALONE_DAY_ORDER, /Then let the ribs widen while the belly yields/);
  assert.match(ALONE_DAY_ORDER, /Stop if the heart pounds violently/);
  assert.match(ALONE_DAY_ORDER, /corner struggle, feet as far back and wide apart as possible/);
  assert.match(ALONE_DAY_ORDER, /Stop if you pant or the heart races/);
  assert.match(ALONE_DAY_ORDER, /the two-arm arcs/);
  assert.match(ALONE_DAY_ORDER, /The moving arm never goes limp/);
  assert.match(ALONE_DAY_ORDER, /The resisting arm never stops the arc dead/);
  assert.match(ALONE_DAY_ORDER, /the stick hinge/);
  assert.match(ALONE_DAY_ORDER, /Stop if the low back pinches/);
  assert.match(ALONE_DAY_ORDER, /the feet against each other/);
  assert.match(ALONE_DAY_ORDER, /Do not bounce/);
  assert.match(ALONE_DAY_ORDER, /a doorway chest opening with the neck unloaded/);
  assert.match(ALONE_DAY_ORDER, /Stop if the neck complains/);
  assert.match(ALONE_DAY_ORDER, /the stick twist plus a side fall/);
  assert.match(ALONE_DAY_ORDER, /Keep the stick clear of the face and of glass/);
  assert.match(ALONE_DAY_ORDER, /The fall stays onto the side, never flat on the back/);
  assert.match(ALONE_DAY_ORDER, /Then rise straight up/);
  assert.match(ALONE_DAY_ORDER, /Stop if a joint complains/);
  assert.match(ALONE_DAY_ORDER, /Morning about fifteen to twenty minutes\. Later, twenty to thirty/);
  assert.equal(ALONE_DAY_ORDER.includes('lowest muscles of the abdomen'), false);
  assert.match(ALONE_DAY_ORDER, /After the practice, a near-boiling soak, then a cold rinse or shower/);
  assert.match(ALONE_DAY_ORDER, /light food, chiefly rice and vegetables, and approximately one gallon of cool, pure water every 24 hours/);
  assert.match(ALONE_DAY_ORDER, /The legs carry the march\. They are not the wellspring of stamina/);
  assert.match(ALONE_DAY_ORDER, /at least 10 hours for leanness/);
  assert.match(ALONE_DAY_ORDER, /not more than 5 or 6 hours for a short reduction/);
  assert.match(ALONE_DAY_ORDER, /7 or 8 hours for ordinary maintenance/);
  assert.match(ALONE_DAY_ORDER, /The short figure is not a standing bedtime/);
  assert.equal(ALONE_DAY_ORDER.includes('polished'), false);
  assert.equal(/42|45/.test(ALONE_DAY_ORDER), false);
  const page = readFileSync(new URL('../pages/practice.astro', import.meta.url), 'utf8');
  const orderAt = page.indexOf('{ALONE_DAY_ORDER}');
  const limitAt = page.indexOf('{ALONE_DAY_LIMIT}');
  assert.ok(orderAt > 0);
  assert.ok(limitAt > orderAt);
  assert.match(page.slice(orderAt, limitAt + 40), /company === 'alone'/);
});

test('the Even Temper account has the prince call and the troop follow at once', () => {
  const page = readFileSync(new URL('../pages/practice.astro', import.meta.url), 'utf8');
  assert.match(page, /The prince calmly looked down the precipice, called “Follow me!”, and leaped to his death/);
  assert.match(page, /Instantly, his entire troop followed him over the edge without a moment of hesitation, fear, or panic/);
  assert.equal(page.includes('shouted “Follow me!”'), false);
  assert.equal(page.includes('without stopping to question the order'), false);
  assert.match(
    page,
    /This supreme composure—instilled through <em>jiu-jitsu<\/em> training—protects the cardiovascular system, preserves nervous force, and maintains absolute clarity during physical exertion/,
  );
  assert.equal(page.includes('Autonomic Shield'), false);
  assert.equal(page.includes('catecholamine'), false);
  assert.match(page, /The historical <em>samurai<\/em> code demanded absolute emotional governance under extreme stress/);
  assert.match(page, /This mental composure is illustrated by the historical account/);
});

test('the practice callout titles hand-edge work as light strikes', () => {
  const page = readFileSync(new URL('../pages/practice.astro', import.meta.url), 'utf8');
  assert.match(page, /Light strikes · Phase 1/);
  assert.match(page, /Translating an ancient, discipline-heavy life framework into modern daily life requires a structured, phased approach/);
  assert.match(page, /Sudden, radical shifts in lifestyle can induce systemic shock/);
  assert.match(page, /A systematic implementation schedule ensures a safe, highly effective transition toward maximum physical vitality/);
  assert.equal(page.includes('Sudden lifestyle overhauls trigger systemic shock'), false);
  assert.equal(page.includes('Supplemental Conditioning'), false);
  assert.match(page, /<h3[^>]*>Light Hand-Edge Strikes<\/h3>/);
  assert.match(page, /description="[^"]*light hand-edge strikes, and all 7 Foundational Movement protocols\."/);
  assert.equal(/description="[^"]*Hand-Edge Toughening/.test(page), false);
  assert.equal(page.includes('Shuto Conditioning'), false);
  assert.match(page, /light, springy recoil blows/);
  assert.match(page, /Stop if the edge bruises or a joint complains/);
  assert.equal(page.includes('desensitizing'), false);
});

test('the drill row keeps the plus from being pushed by a long title', () => {
  const page = readFileSync(new URL('../pages/practice.astro', import.meta.url), 'utf8');
  assert.match(page, /flex min-w-0 flex-1 flex-wrap items-center gap-4/);
  assert.match(page, /<div class="min-w-0">/);
  assert.match(page, /stat-mono shrink-0 text-xl text-slate-300/);
});
