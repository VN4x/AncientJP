import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { COMPOSITION_TABLE } from '../data/vitalityData.ts';

test('the obesity bathing cell keeps the near-boiling soak before the cold', () => {
  const row = COMPOSITION_TABLE.find((item) => item.variable === 'Bathing Protocol');
  assert.ok(row);
  assert.equal(row.leanness, 'Warm soak followed by mild, brief cool rinse');
  assert.equal(row.obesity, 'Near-boiling soak, then a cold rinse or shower; winter ice-breaking baths');
  assert.equal(/42|45/.test(row.obesity), false);
  assert.equal(row.obesity.startsWith('Cold water immersion'), false);
  const sleep = COMPOSITION_TABLE.find((item) => item.variable === 'Sleep Duration');
  assert.match(sleep?.leanness || '', /10 hours/);
  assert.match(sleep?.obesity || '', /5 to 6 hours/);
  const page = readFileSync(new URL('../pages/composition.astro', import.meta.url), 'utf8');
  assert.match(page, /\{row\.obesity\}/);
});
