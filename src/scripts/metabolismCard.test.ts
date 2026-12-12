import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import {
  METABOLISM_COURSE_NOTE,
  METABOLISM_LEVELS,
  METABOLISM_PRINCIPLE,
} from './metabolismCard.ts';

test('the metabolism card rises stomach, heart and lungs, skin, then legs', () => {
  assert.deepEqual(
    METABOLISM_LEVELS.map((level) => level.title),
    ['Stomach', 'Heart and lungs', 'Skin', 'Legs'],
  );
  for (const level of METABOLISM_LEVELS.slice(0, 3)) {
    assert.equal(level.role, 'Makes the level');
  }
  assert.equal(METABOLISM_LEVELS[3].role, 'Carries it');
  assert.equal(METABOLISM_LEVELS[0].note, 'Light food, chiefly rice and vegetables, and approximately one gallon of cool, pure water every 24 hours.');
  assert.equal(METABOLISM_LEVELS[1].note, 'Deep diaphragmatic breathing, the lowest abdominal wall extending outward prominently on inhalation and contracting firmly toward the spine on exhalation. Draw air deep into the lungs for 10 to 15 minutes. Rest and repeat morning and evening.');
  assert.equal(METABOLISM_LEVELS[2].note, 'Near-boiling soak, then a cold rinse or shower that locks in body heat.');
  assert.equal(METABOLISM_LEVELS[3].note, 'They carry the march. They are not the wellspring of stamina.');
  assert.equal(METABOLISM_LEVELS[0].note.includes('polished'), false);
  assert.match(METABOLISM_PRINCIPLE, /near the edge, without exhaustion/);
  assert.match(METABOLISM_PRINCIPLE, /Hold that level\. Then let it rise a little/);
  assert.match(METABOLISM_COURSE_NOTE, /four-year course/);
  assert.match(METABOLISM_COURSE_NOTE, /seven-week board/);

  const page = readFileSync(new URL('../pages/origins.astro', import.meta.url), 'utf8');
  const heading = page.indexOf('Metabolism is the key');
  const list = page.indexOf('METABOLISM_LEVELS.map');
  const note = page.indexOf('{METABOLISM_COURSE_NOTE}');
  assert.ok(heading > 0);
  assert.ok(list > heading);
  assert.ok(note > list);
  assert.match(page, /\{level\.note\}/);
});

test('the origins heart card says the lowest abdominal wall moves on the breath', () => {
  const page = readFileSync(new URL('../pages/origins.astro', import.meta.url), 'utf8');
  assert.match(
    page,
    /deep diaphragmatic breathing, the lowest abdominal wall extending outward prominently on inhalation and contracting firmly toward the spine on exhalation/,
  );
  assert.match(page, /Draw air deep into the lungs for 10 to 15 minutes\. Rest and repeat morning and evening/);
  assert.equal(page.includes('lowest muscles of the abdomen'), false);
});

test('the origins hierarchy says approximately one gallon every 24 hours', () => {
  const page = readFileSync(new URL('../pages/origins.astro', import.meta.url), 'utf8');
  assert.match(
    page,
    /Light food, chiefly rice and vegetables, and approximately one gallon of cool, pure water every 24 hours keep the tract clear/,
  );
  assert.equal(page.includes('approaching a gallon'), false);
});
