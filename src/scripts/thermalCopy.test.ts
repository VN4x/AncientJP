import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

test('the thermal timer does not replace the near-boiling soak with 42–45 °C', () => {
  const page = readFileSync(new URL('../components/ThermalTimer.astro', import.meta.url), 'utf8');
  assert.match(page, /near-boiling, about twenty minutes/);
  assert.match(page, /cold rinse or shower/);
  assert.match(page, /Avoid scalding temperatures or sudden icy immersion/);
  assert.equal(page.includes('42–45'), false);
  assert.equal(page.includes('108–113'), false);
  assert.equal(/42\s*°|45\s*°/.test(page), false);
});
