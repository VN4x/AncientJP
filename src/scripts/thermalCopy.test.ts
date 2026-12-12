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
  assert.match(page, /20m near-boiling soak \/ 90s cold \(the book\)/);
  assert.match(page, /12m \/ 60s cold \(not the book\)/);
  assert.equal(page.includes('(Traditional)'), false);
  assert.equal(page.includes('(Modern)'), false);
  assert.match(page, /:aria-pressed="isPreset\(20, 90\)"/);
  assert.match(page, /:aria-pressed="isPreset\(12, 60\)"/);
  assert.match(page, /:aria-pressed="isPreset\(1, 15\)"/);
  assert.match(page, /READY: 20-MINUTE NEAR-BOILING SOAK \(THE BOOK\)/);
  assert.match(page, /READY: 12-MINUTE SOAK \(NOT THE BOOK\)/);
  assert.match(page, /READY: 1-MINUTE DEMO \(NOT THE BOOK\)/);
  assert.match(page, /PHASE 2: COLD RINSE OR SHOWER/);
  assert.equal(page.includes('COLD SHOCK PLUNGE'), false);
  assert.match(page, /Immediate Cold Rinse or Shower/);
  assert.match(page, /STEP 01 · NEAR-BOILING SOAK/);
  assert.equal(page.includes('KAEN IMMERSION'), false);
  assert.match(page, /Tokio alone housed nearly <strong class="text-white">900 public bathhouses<\/strong>, where citizens cleansed themselves multiple times daily/);
  assert.match(page, /large outdoor hogsheads set in backyards/);
  assert.equal(page.includes('Meiji Tokio maintained nearly'), false);
  assert.match(page, /bathers remain immersed for approximately twenty minutes/);
  assert.match(page, /A near-boiling soak rapidly opens skin pores/);
  assert.match(page, /contracts the surface vasculature, tones the nervous system, closes the pores/);
  assert.equal(page.includes('contracts surface vasculature'), false);
  assert.match(page, /closes the pores, prevents post-bath enervation, and locks in body heat/);
  assert.equal(page.includes('closes pores,'), false);
  assert.equal(page.includes('locks in core body heat'), false);
  assert.equal(page.includes('very hot water'), false);
  assert.match(page, /STEP 02 · COLD RINSE/);
  assert.equal(page.includes('MIZU SHOCK'), false);
  assert.equal(page.includes('Immediate Cold Shock Plunge'), false);
  assert.match(page, /Near-Boiling Soak → Cold Rinse or Shower/);
  assert.equal(page.includes('Immediate Cold Plunge'), false);
  assert.match(page, /Skip the near-boiling soak and the cold rinse or shower if you have a heart condition/);
  assert.equal(page.includes('the cold shock'), false);
  assert.match(page, /That sequence acts as a vascular pump/);
  assert.equal(/contrast hydrotherapy/i.test(page), false);
  assert.match(page, /External Hydropathy \/\/ Thermal Timer/);
  assert.equal(page.includes('Thermal Shock Timer'), false);
});

test('the daily sheet points at the near-boiling soak and cold rinse', () => {
  const page = readFileSync(new URL('../components/ProtocolTimeline.astro', import.meta.url), 'utf8');
  assert.match(page, /20-min near-boiling soak, then cold rinse or shower/);
  assert.match(page, /Open Thermal Timer →/);
  assert.equal(page.includes('Thermal Shock Timer'), false);
  assert.equal(page.includes('Cold Plunge'), false);
});

test('the home hydropathy card names a near-boiling soak then a cold rinse', () => {
  const page = readFileSync(new URL('../pages/index.astro', import.meta.url), 'utf8');
  assert.match(page, /Hydropathy, Thermal Bath & Atmosphere/);
  assert.match(page, /live 20-min near-boiling soak then cold rinse or shower/);
  assert.equal(page.includes('Thermal Shock'), false);
  assert.equal(page.includes('cold plunge'), false);
});

test('the Internal Foundation tier calls the digestive tract the primary engine of vital energy', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(
    page,
    /Preserving the digestive tract as the primary engine of vital energy, recognizing that all functional strength rests upon clean assimilation/,
  );
  assert.equal(page.includes('unencumbered metabolic engine'), false);
});

test('the Even Temper tier keeps composure and emotional equilibrium', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(
    page,
    /Maintaining absolute composure and emotional equilibrium to protect the heart and nervous system from enervation/,
  );
  assert.equal(page.includes('autonomic nervous system from enervation'), false);
});

test('the Anatomical Mastery line optimizes mechanical leverage in exertion and defensive combat', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(
    page,
    /understands physical vulnerabilities, pressure points, and nerve centers to optimize mechanical leverage in both athletic exertion and defensive combat/,
  );
  assert.equal(page.includes('superficial muscular hypertrophy'), false);
});

test('the Mental Temperance pillar says anger accelerates physical fatigue', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(
    page,
    /Uncontrolled anger acts as a poisonous irritant to the heart, destabilizing nervous equilibrium and accelerating physical fatigue/,
  );
  assert.equal(page.includes('accelerating physical exhaustion'), false);
  const start = page.indexOf("id: 'mental-temperance'");
  const practice = page.slice(start, start + 1800);
  assert.match(practice, /Pair morning and evening deep abdominal breathing \(10–15 minutes\)/);
  assert.match(practice, /deliberate emotional composure under physical and environmental stress/);
  const lensAt = practice.indexOf('contemporaryLens:');
  assert.ok(lensAt > 0);
  const lens = practice.slice(lensAt);
  assert.match(lens, /The lowest abdominal wall extends outward prominently on inhalation and contracts firmly toward the spine on exhalation/);
  assert.match(lens, /the exhale longer than the inhale/);
  assert.match(lens, /activates vagal tone/);
  assert.equal(/Slow diaphragmatic breathing/i.test(lens), false);
});

test('the Mental Temperance pillar calls weakness an unnatural eccentricity, not an inevitable natural variance', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(
    page,
    /Physical weakness, chronic fatigue, or long illness is viewed not as an inevitable natural variance, but as an unnatural eccentricity or freak occurrence/,
  );
  assert.equal(page.includes('viewed not as natural variance'), false);
});

test('the stomach line says a nutrient-dense diet leaves vital energy unencumbered', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(
    page,
    /a light, nutrient-dense diet leaves the body\\?'s vital energy unencumbered, directing maximum oxygenated blood flow to active neuromuscular tissues/,
  );
  assert.equal(page.includes('A light, clean diet leaves vital energy unencumbered'), false);
});

test('the stomach pillar keeps water cool enough to drink and never frigid', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(page, /never shock the stomach mucosa with ice-cold liquids\. Water must be cool enough to drink, but never frigid/);
});

test('the home water stat follows the book’s continuous flush', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(page, /cool sand-filtered spring or distilled water per 24 hours, for continuous flushing/);
  assert.equal(page.includes('without shocking stomach mucosa'), false);
});

test('the home bathhouse stat follows each soak with a cold rinse or shower', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(page, /value: 'NEARLY 900'/);
  assert.equal(page.includes("'~900'"), false);
  assert.match(page, /Public Bathhouses in Tokio Alone/);
  assert.match(page, /citizens cleansed themselves multiple times daily/);
  assert.match(page, /Each visit was a near-boiling soak followed by a cold rinse or shower/);
  assert.equal(page.includes('Public Bathhouses in Meiji Tokio'), false);
  assert.equal(page.includes('multi-daily near-boiling soaks'), false);
  assert.equal(page.includes('hot-to-cold thermal contrast bathing'), false);
});

test('the external conditioning tier names a near-boiling soak then a cold rinse', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(
    page,
    /precise fluid intake to flush cellular waste, while a near-boiling soak then a cold rinse or shower tones the vascular network/,
  );
  assert.equal(page.includes('hot-to-cold thermal bath protocols'), false);
  assert.equal(page.includes('42–45'), false);
});

test('the hydropathy pillar follows the soak with a cold rinse or shower', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(page, /20-minute near-boiling soak followed at once by a cold rinse or shower/);
  assert.match(page, /a cold rinse or shower that contracts the surface vasculature and locks in body heat/);
  assert.equal(page.includes('to contract surface vasculature'), false);
  assert.equal(page.includes('lock in vital heat'), false);
  assert.match(page, /The jiu-jitsu philosophy treats the internal intestinal tract like a drainage system that requires heavy daily flushing/);
  assert.equal(page.includes('drainage system requiring heavy daily flushing'), false);
  assert.equal(page.includes('Treats the internal intestinal tract'), false);
  assert.match(page, /heavy daily flushing \(one gallon of pure water\) to eliminate cellular waste, metabolic exudate, and systemic impurities/);
  assert.equal(page.includes('cold shock plunge'), false);
});

test('the hydropathy pillar’s contemporary lens names the soak before the cold rinse', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(page, /A near-boiling soak followed at once by a cold rinse or shower acts as a mechanical vascular pump/);
  assert.equal(page.includes('Contrast hydrotherapy'), false);
  assert.equal(/42|45/.test(page), false);
});

test('the hydropathy pillar’s daily practice follows the soak with a cold rinse', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(page, /take a 20-minute near-boiling soak, then a cold rinse or shower/);
  assert.equal(page.includes('crisp cold water exposure'), false);
});

test('the hydropathy page follows the soak with a cold rinse or shower', () => {
  const page = readFileSync(new URL('../pages/hydropathy.astro', import.meta.url), 'utf8');
  assert.match(page, /title="Hydropathy, Thermal Bath & Atmosphere — KŪKAN & KAEN"/);
  assert.match(page, /near-boiling soak then cold rinse or shower/);
  assert.match(page, /near-boiling soak followed by a cold rinse or shower/);
  assert.equal(page.includes('hot-to-cold thermal contrast timer'), false);
  assert.equal(page.includes('Thermal Shock'), false);
  assert.equal(page.includes('cold shock bathing'), false);
  assert.match(page, /forbidden because they shock the delicate stomach mucosa/);
  assert.match(page, /and cause visceral spasms/);
  assert.equal(page.includes('forbidden: they shock delicate'), false);
  assert.match(page, /Water must be cool enough to be palatable, but never frigid/);
  assert.match(page, /in favor of plain water/);
  assert.match(page, /approximately one gallon of cool, pure water every 24 hours to ensure continuous physiological flushing/);
  assert.match(page, /About one gallon of cool, pure water every 24 hours/);
  assert.equal(page.includes('waking to evening'), false);
  assert.match(page, /long beds of clean sand or distilled water is strictly required/);
  assert.match(page, /heavy daily flushing to eliminate cellular waste, metabolic exudate, and systemic impurities/);
  assert.match(page, /True cellular health and systemic detoxification require pure fluid intake paired with active exposure to natural atmospheric elements/);
  assert.match(page, /The <em>jiu-jitsu<\/em> philosophy treats the internal intestinal tract like a drainage system that requires heavy daily flushing/);
  assert.equal(page.includes('drainage system requiring heavy daily flushing'), false);
  assert.equal(page.includes('Treating the internal intestinal tract'), false);
  assert.equal(page.includes('sand—or distilled water—'), false);
  assert.equal(page.includes('alimentary canal'), false);
  assert.match(page, /to prevent cardiovascular strain and maintain nervous equilibrium/);
  assert.match(page, /a few light whiffs from a tiny pipe bowl \(10 to 15 small smokes daily, totaling less than the tobacco of two standard cigars\)/);
  assert.equal(page.includes('Pipe use is limited to tiny bowls'), false);
  assert.match(page, /Cardiovascular &amp; Nervous Restraint/);
  assert.match(page, /minimal quantities of weak rice wine/);
  assert.match(page, /build robust immunity against sudden draughts/);
  assert.match(page, /wear loose, flowing attire to permit uninhibited air currents across the skin/);
  assert.match(page, /allowing free air circulation year-round/);
  assert.match(page, /light bamboo structures/);
  assert.match(page, /Traditional Japanese housing relies on light bamboo structures with sliding paper partitions and oiled-paper windows/);
  assert.equal(page.includes('Hancock describes light bamboo'), false);
  assert.equal(page.includes('rooms divided by sliding paper partitions'), false);
  assert.match(page, /Exposure to night air, walking barefoot through morning dew, and sleeping in thoroughly ventilated spaces are actively practiced/);
  assert.equal(page.includes('Exposure to night air is actively practiced'), false);
  assert.equal(page.includes('ventilated rooms'), false);
  assert.equal(page.includes('pass through the grass'), false);
  assert.equal(page.includes('not treated as injurious'), false);
  assert.equal(page.includes('window panes of oiled paper instead of glass'), false);
  assert.equal(page.includes('frail bamboo'), false);
  assert.equal(page.includes('coldest nights'), false);
  assert.equal(page.includes('minimal weak rice wine'), false);
  assert.equal(page.includes('Arterial &amp; Nervous Restraint'), false);
  assert.equal(page.includes('arterial elasticity'), false);
  assert.equal(page.includes('pure, unflavored water'), false);
  assert.equal(page.includes('Cool enough to be palatable, never frigid'), false);
  assert.equal(page.includes('induce visceral spasms'), false);
  assert.match(page, /These rigorous hydration and environmental practices establish the necessary physiological leverage to actively sculpt and manipulate target body composition/);
});

test('the origins water note follows the soak with a cold rinse or shower', () => {
  const page = readFileSync(new URL('../pages/origins.astro', import.meta.url), 'utf8');
  assert.match(page, /Near-boiling soak, then a cold rinse or shower/);
  assert.match(page, /Tokio alone housed nearly 900 public bathhouses, where citizens cleansed themselves multiple times daily/);
  assert.equal(page.includes('Nearly 900 public bathhouses in Tokio'), false);
  assert.equal(page.includes('More than 900'), false);
  assert.equal(page.includes('then cold shock'), false);
});

test('the origins contrast row follows the soak with a cold rinse or shower', () => {
  const page = readFileSync(new URL('../pages/origins.astro', import.meta.url), 'utf8');
  assert.match(page, /Near-boiling soaks followed at once by a cold rinse or shower/);
  assert.equal(page.includes('by cold shock'), false);
});

test('the origins skin card follows the soak with a cold rinse or shower', () => {
  const page = readFileSync(new URL('../pages/origins.astro', import.meta.url), 'utf8');
  assert.match(page, /A near-boiling soak opens the pores/);
  assert.match(page, /closes the pores, prevents post-bath enervation, and locks in body heat/);
  assert.equal(page.includes('snaps circulation back'), false);
  assert.match(page, /prevents post-bath enervation/);
  assert.equal(page.includes('enervation of prolonged heat'), false);
  assert.equal(page.includes('A hot soak opens'), false);
  assert.equal(page.includes('cold shock that follows'), false);
});

test('the origins closing note follows the soak with a cold rinse or shower', () => {
  const page = readFileSync(new URL('../pages/origins.astro', import.meta.url), 'utf8');
  assert.match(page, /near-boiling, about twenty minutes, then a cold rinse or shower/);
  assert.equal(page.includes('cold application'), false);
  assert.match(page, /at least ten hours/);
  assert.match(page, /not more than five or six hours/);
});
