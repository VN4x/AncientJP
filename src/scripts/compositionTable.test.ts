import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { COMPOSITION_TABLE, INTEGRATION_PHASES, mealsFor } from '../data/vitalityData.ts';

test('the obesity bathing cell keeps the near-boiling soak before the cold', () => {
  const row = COMPOSITION_TABLE.find((item) => item.variable === 'Bathing Protocol');
  assert.ok(row);
  assert.equal(row.leanness, 'Warm soak followed by mild, brief cool rinse');
  assert.equal(row.obesity, 'Near-boiling soak, then a cold rinse or shower; winter ice-breaking baths');
  assert.equal(/42|45/.test(row.obesity), false);
  assert.equal(row.obesity.startsWith('Cold water immersion'), false);
  const sleep = COMPOSITION_TABLE.find((item) => item.variable === 'Sleep Duration');
  assert.equal(sleep?.leanness, 'At least 10 hours');
  assert.equal(sleep?.obesity, 'Not more than 5 or 6 hours');
  const page = readFileSync(new URL('../pages/composition.astro', import.meta.url), 'utf8');
  assert.match(page, /\{row\.obesity\}/);
});

test('the composition table keeps an inactive column readable without opacity-40', () => {
  const page = readFileSync(new URL('../pages/composition.astro', import.meta.url), 'utf8');
  assert.equal(page.includes('opacity-40'), false);
  assert.match(page, /mode === 'obesity' \? 'text-slate-500'/);
  assert.match(page, /mode === 'leanness' \? 'text-slate-500'/);
});

test('the composition opening names a near-boiling soak then a cold rinse', () => {
  const page = readFileSync(new URL('../pages/composition.astro', import.meta.url), 'utf8');
  assert.match(page, /The human frame naturally adjusts its weight when physiological extremes—such as severe leanness or obesity—are addressed using natural, non-pharmacological methods/);
  assert.match(page, /Rather than relying on sudden fasting or synthetic compounds/);
  assert.match(page, /the <em>jiu-jitsu<\/em> life system/);
  assert.equal(page.includes('the traditional life system'), false);
  assert.match(page, /targeted rest, functional fats, sleep modification/);
  assert.equal(page.includes('sleep architecture'), false);
  assert.equal(page.includes('functional lipids'), false);
  assert.equal(page.includes('synthetic stimulants'), false);
  assert.match(page, /uses targeted rest, functional fats, sleep modification, resistant physical work, and a near-boiling soak then a cold rinse or shower to restore natural structural balance/);
  assert.equal(page.includes('adjusts tissue mass'), false);
  assert.equal(page.includes('gradual digestive workload shifts'), false);
  assert.equal(page.includes('thermal contrast'), false);
});

test('the obesity protocol paragraph keeps the soak before the cold', () => {
  const page = readFileSync(new URL('../pages/composition.astro', import.meta.url), 'utf8');
  assert.match(page, /To reduce excess adipose tissue without causing systemic shock/);
  assert.match(page, /Establishing an optimal, well-balanced body composition lays the operational groundwork for seamlessly integrating these ancient disciplines into modern daily routines/);
  assert.match(page, /Gradual Workload Reduction/);
  assert.equal(page.includes('Gradual Workload Taper'), false);
  assert.match(page, /The <em>jiu-jitsu<\/em> system treats the stomach as an organ requiring balanced exercise like a skeletal muscle/);
  assert.equal(page.includes('Because the stomach is treated'), false);
  assert.match(page, /Dietary Restriction/);
  assert.equal(page.includes('Targeted Elimination'), false);
  assert.match(page, /Systematically eliminate starches/);
  assert.match(page, /raw\/boiled green vegetables/);
  assert.match(page, /sugars, and eggs, subsisting primarily on dried fish, fresh fruits, and raw\/boiled green vegetables/);
  assert.equal(page.includes('eggs, and meat'), false);
  assert.equal(page.includes('raw or boiled green vegetables'), false);
  assert.equal(page.includes('Systematically remove'), false);
  const start = page.indexOf('Near-boiling soak, then cold');
  assert.ok(start > 0);
  const slice = page.slice(start, start + 800);
  assert.match(slice, /twenty minutes in a near-boiling soak/);
  assert.match(slice, /cold rinse or shower/);
  assert.match(slice, /do not replace the soak/);
  assert.match(slice, /The intense cold forces immediate vascular contraction, driving rapid calorie consumption for internal thermogenesis/);
  assert.match(slice, /winter ice-breaking baths/i);
  assert.equal(slice.includes('Cold water immersion'), false);
  assert.equal(/42|45/.test(slice), false);
  assert.equal(page.includes('Cold Thermogenesis'), false);
});

test('the planner oil counter refuses cottonseed', () => {
  const page = readFileSync(new URL('../pages/planner.astro', import.meta.url), 'utf8');
  const start = page.indexOf('1-oz Olive Oil Doses');
  assert.ok(start > 0);
  const slice = page.slice(start, start + 400);
  assert.match(slice, /Cottonseed oil is not recommended/);
  assert.match(slice, /Take 2 doses directly with your 2 meals/);
});

test('the leanness foods cell names olive oil and refuses cottonseed', () => {
  const row = COMPOSITION_TABLE.find((item) => item.variable === 'Primary Foods');
  assert.ok(row);
  assert.equal(row.leanness, 'Rice, milk, eggs, masticated nuts, olive oil (1 oz 3–4×/day; not cottonseed)');
  assert.equal(row.obesity, 'Dried fish, raw/boiled green vegetables, dried fruits');
  assert.equal(row.leanness.includes('vegetable oils'), false);
});

test('the leanness oil line keeps olive oil and does not recommend cottonseed', () => {
  const page = readFileSync(new URL('../pages/composition.astro', import.meta.url), 'utf8');
  const start = page.indexOf('Nutritional Augmentation');
  assert.ok(start > 0);
  const slice = page.slice(start, start + 700);
  assert.match(slice, /1-ounce doses of olive oil/);
  assert.match(slice, /does not recommend it/);
  assert.equal(slice.includes('cotton-seed or olive oil'), false);
});

test('the leanness protocol uses Hancock’s floor of at least 10 hours', () => {
  const page = readFileSync(new URL('../pages/composition.astro', import.meta.url), 'utf8');
  const start = page.indexOf('Rest &amp; Skin Respiration');
  assert.ok(start > 0);
  const slice = page.slice(start, start + 500);
  assert.match(slice, /at least 10 hours/);
  assert.match(slice, /allowing skin respiration/);
  assert.match(slice, /fully ventilated room/);
  assert.equal(slice.includes('thoroughly ventilated'), false);
  assert.match(page, /To correct systemic under-weight conditions and build robust tissue mass/);
  assert.match(page, /Structured Two-Meal Schedule/);
  assert.equal(page.includes('Strict Two-Meal Schedule'), false);
  assert.match(page, /Nutritional augmentation operates on a strict two-meal-per-day schedule/);
  assert.equal(page.includes('deep digestive assimilation'), false);
  assert.equal(page.includes('without continuous grazing'), false);
  assert.equal(/minimum of/.test(slice), false);
});

test('the obesity sleep line uses Hancock’s ceiling', () => {
  const page = readFileSync(new URL('../pages/composition.astro', import.meta.url), 'utf8');
  const start = page.indexOf('Sleep &amp; Exertion Adjustment');
  assert.ok(start > 0);
  const slice = page.slice(start, start + 700);
  assert.match(slice, /not more than 5 or 6 hours/);
  assert.match(slice, /not a standing bedtime/);
  assert.match(slice, /increase in waking hours naturally elevates metabolic expenditure/);
  assert.match(slice, /escalated resistant physical exertion/);
  assert.equal(slice.includes('added waking time goes to resistant physical work'), false);
  assert.equal(page.includes('Sleep &amp; Exertion Shift'), false);
  assert.equal(/restricts sleep to/.test(slice), false);
});

test('roadmap task p1-1 says morning and evening breathing', () => {
  const task = INTEGRATION_PHASES.flatMap((phase) => phase.tasks).find((item) => item.id === 'p1-1');
  assert.ok(task);
  assert.match(task.text, /Practice morning and evening deep abdominal breathing/);
  assert.match(task.text, /10–15 minutes upon waking and before retiring/);
  assert.match(task.text, /The lowest abdominal wall extends outward prominently on inhalation and contracts firmly toward the spine on exhalation/);
  assert.equal(task.text.includes('morning & evening'), false);
});

test('roadmap task p1-2 eliminates ice-cold beverages', () => {
  const task = INTEGRATION_PHASES.flatMap((phase) => phase.tasks).find((item) => item.id === 'p1-2');
  assert.ok(task);
  assert.match(task.text, /eliminate ice-cold beverages and fruit syrups/);
  assert.equal(task.text.includes('ice-cold drinks'), false);
});

test('roadmap task p1-4 makes breakfast consist exclusively of the morning foods', () => {
  const task = INTEGRATION_PHASES.flatMap((phase) => phase.tasks).find((item) => item.id === 'p1-4');
  assert.ok(task);
  assert.match(
    task.text,
    /Transition breakfast to consist exclusively of fresh fruit, steamed rice, cooked fresh fish, and plain weak green tea/,
  );
  assert.equal(task.text.includes('breakfast exclusively to'), false);
});

test('roadmap task p1-3 keeps hand-edge strikes light and says to stop', () => {
  const task = INTEGRATION_PHASES.flatMap((phase) => phase.tasks).find((item) => item.id === 'p1-3');
  assert.ok(task);
  assert.match(task.text, /Light hand-edge strikes/);
  assert.match(task.text, /light, springy recoil blows/);
  assert.match(task.text, /Stop if the edge bruises or a joint complains/);
  assert.equal(/toughening/i.test(task.text), false);
});

test('roadmap task p2-1 stops at refined sugars', () => {
  const task = INTEGRATION_PHASES.flatMap((phase) => phase.tasks).find((item) => item.id === 'p2-1');
  assert.ok(task);
  assert.match(task.text, /Eliminate land-animal meats, fluid milk mixed with tea, and refined sugars\./);
  assert.equal(task.text.includes('completely'), false);
});

test('roadmap task p2-2 calls evening lettuce a sedative', () => {
  const task = INTEGRATION_PHASES.flatMap((phase) => phase.tasks).find((item) => item.id === 'p2-2');
  assert.ok(task);
  assert.match(task.text, /Rice-and-Fish framework, incorporating raw onions, raw tomatoes, and evening lettuce as a sedative/);
  assert.equal(task.text.includes('framework with raw onions'), false);
  assert.equal(task.text.includes('evening lettuce sedative'), false);
});

test('roadmap task p2-3 keeps the near-boiling immersion before the cold rinse', () => {
  const task = INTEGRATION_PHASES.flatMap((phase) => phase.tasks).find((item) => item.id === 'p2-3');
  assert.ok(task);
  assert.match(task.text, /bathers remain immersed in near-boiling water for approximately twenty minutes/);
  assert.match(task.text, /followed immediately by a cold rinse or shower to tone the vascular system/);
  assert.equal(/near-boiling hot soak|about 20 minutes|42–45/.test(task.text), false);
});

test('roadmap task p3-1 names a practice partner or self-resisting tension', () => {
  const task = INTEGRATION_PHASES.flatMap((phase) => phase.tasks).find((item) => item.id === 'p3-1');
  assert.ok(task);
  assert.match(task.text, /with a practice partner or through self-resisting tension movements/);
  assert.equal(/with a partner or self-resistance/.test(task.text), false);
});

test('roadmap task p3-2 opens the windows to establish night air', () => {
  const task = INTEGRATION_PHASES.flatMap((phase) => phase.tasks).find((item) => item.id === 'p3-2');
  assert.ok(task);
  assert.match(task.text, /Open bedroom windows to establish full night-air ventilation/);
  assert.equal(task.text.includes('windows for full night-air'), false);
});

test('roadmap task p4-3 keeps composure and mental temperance', () => {
  const task = INTEGRATION_PHASES.flatMap((phase) => phase.tasks).find((item) => item.id === 'p4-3');
  assert.ok(task);
  assert.match(
    task.text,
    /Maintain complete emotional composure and mental temperance under all physical and environmental stresses/,
  );
  assert.equal(/Uphold the "Even Temper" rule/.test(task.text), false);
});

test('roadmap task p4-1 names Summer vs. Winter adjustments', () => {
  const task = INTEGRATION_PHASES.flatMap((phase) => phase.tasks).find((item) => item.id === 'p4-1');
  assert.ok(task);
  assert.match(task.text, /Fully adopt seasonal menu schedules \(Summer vs\. Winter adjustments\)/);
  assert.equal(/light hydration|thermogenic/.test(task.text), false);
});

test('roadmap task p3-3 uses Hancock’s three sleep figures', () => {
  const task = INTEGRATION_PHASES.flatMap((phase) => phase.tasks).find((item) => item.id === 'p3-3');
  assert.ok(task);
  assert.match(task.text, /at least 10 hours/);
  assert.match(task.text, /not more than 5 or 6 hours/);
  assert.match(task.text, /7 or 8 hours/);
  assert.equal(/10\+|5–6 hrs|7–8 hrs/.test(task.text), false);
});

test('the composition safety note keeps Hancock’s ceiling', () => {
  const page = readFileSync(new URL('../pages/composition.astro', import.meta.url), 'utf8');
  const start = page.indexOf('Sleep Restriction Caution');
  assert.ok(start > 0);
  const slice = page.slice(start, start + 500);
  assert.match(slice, /not more than 5 or 6 hours/);
  assert.match(slice, /not as a standing bedtime/);
  assert.equal(slice.includes('5–6 hr'), false);
});

test('washi lightens the allied endurance card', () => {
  const css = readFileSync(new URL('../styles/global.css', import.meta.url), 'utf8');
  assert.match(css, /\[data-style="washi"\] \.bg-orange-950\\\/25/);
  const page = readFileSync(new URL('../pages/planner.astro', import.meta.url), 'utf8');
  assert.match(page, /bg-orange-950\/25/);
});

test('washi lightens the historical water-basis control', () => {
  const css = readFileSync(new URL('../styles/global.css', import.meta.url), 'utf8');
  assert.match(css, /\[data-style="washi"\] \.bg-cyan-950\\\/40/);
  const page = readFileSync(new URL('../pages/planner.astro', import.meta.url), 'utf8');
  assert.match(page, /bg-cyan-950\/40/);
});

test('the nutrition season table keeps an inactive column readable without opacity-65', () => {
  const page = readFileSync(new URL('../pages/nutrition.astro', import.meta.url), 'utf8');
  assert.equal(page.includes('opacity-65'), false);
  assert.match(page, /season === 'summer' \? 'bg-cyan-500\/10 text-cyan-50 font-medium' : 'text-slate-400'/);
  assert.match(page, /season === 'winter' \? 'bg-orange-500\/10 text-orange-50 font-medium' : 'text-slate-400'/);
});

test('washi lightens an open nutrition exclusion card', () => {
  const css = readFileSync(new URL('../styles/global.css', import.meta.url), 'utf8');
  assert.match(css, /\[data-style="washi"\] \.bg-red-950\\\/20/);
  const page = readFileSync(new URL('../pages/nutrition.astro', import.meta.url), 'utf8');
  assert.match(page, /bg-red-950\/20/);
});

test('washi lightens the alone flow panels', () => {
  const css = readFileSync(new URL('../styles/global.css', import.meta.url), 'utf8');
  assert.match(css, /\[data-style="washi"\] \.bg-orange-950\\\/20/);
  assert.match(css, /\[data-style="washi"\] \.bg-amber-950\\\/20/);
  const page = readFileSync(new URL('../pages/practice.astro', import.meta.url), 'utf8');
  assert.match(page, /bg-orange-950\/20/);
  assert.match(page, /bg-amber-950\/20/);
});

test('the header section numbers stay at full opacity', () => {
  const page = readFileSync(new URL('../components/SiteHeader.astro', import.meta.url), 'utf8');
  assert.equal(page.includes('opacity-55'), false);
  assert.match(page, /stat-mono mr-1 text-\[10px\]">\{link\.tag\}/);
});

test('the commission note names athletic prowess beyond Western meat-eating populations', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(
    page,
    /the traditional rice-and-fish diet produced athletic prowess and physical endurance far exceeding that of Western meat-eating populations/,
  );
  assert.match(page, /no material advantage would result from increasing physical size/);
  assert.match(page, /The physiological rationale for prioritizing marine protein over land animals was confirmed in 1899/);
  assert.match(page, /evaluated whether introducing meat would increase the height and weight of the population/);
  assert.match(page, /After extensive investigation, the commission reported that no material advantage would result from increasing physical size, noting that meat was unnecessary/);
  assert.equal(page.includes('it reported that no material advantage'), false);
  assert.equal(page.includes('produced superior endurance'), false);
  assert.equal(page.includes('no material advantage would follow'), false);
  assert.equal(page.includes('raise height and weight'), false);
  assert.equal(page.includes('confirming meat was unnecessary'), false);
});

test('the grain line names dense gluten complexes in wheat flour', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(
    page,
    /Unlike wheat flour, which contains dense gluten complexes, or heavy potatoes, rice digests smoothly without generating intestinal fermentation, gas, or visceral lethargy/,
  );
  assert.equal(page.includes('gluten-dense wheat flour'), false);
});

test('the march-ration line names long campaigns and sustained glycogen replenishment', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(
    page,
    /It served as the sole march ration for elite samurai forces, who carried small bags of rice on long campaigns to deliver sustained glycogen replenishment with minimal digestive expenditure/,
  );
  assert.equal(page.includes('extended campaigns'), false);
});

test('the grain card calls boiled or steamed rice and rice-flour cakes clean carbohydrate fuel', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(page, /Boiled\/steamed rice and rice-flour cakes \(clean carbohydrate fuel\)/);
  assert.equal(page.includes('polished rice'), false);
});

test('the grain summary says the rice is prepared carefully without sodden stirring', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(page, /prepared carefully without sodden stirring/);
  assert.equal(page.includes('prepared cleanly without sodden stirring'), false);
});

test('the grain summary says the rice is compressed into toasted rice-flour pats and cakes', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(page, /or compressed into toasted rice-flour pats and cakes/);
  assert.equal(page.includes('toasted rice-flour pats/cakes'), false);
});

test('the opening grain point names an exceptionally clean, high-yield carbohydrate', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(page, /Rice provides an exceptionally clean, high-yield carbohydrate/);
  assert.equal(page.includes('Delivers clean, high-yield glycogen replenishment'), false);
});

test('the endurance line says Japanese troops outmarched Western regiments', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(
    page,
    /Japanese troops repeatedly outmarched Western regiments—including elite American forces—by fifty percent/,
  );
  assert.match(
    page,
    /This superior stamina was accomplished despite the Japanese soldier’s smaller physical frame and reliance on simple commissary rations/,
  );
  assert.match(
    page,
    /In the jiu-jitsu paradigm, dietary frugality directly drives physical stamina and structural strength/,
  );
  assert.equal(page.includes('fifty percent on simple commissary rations'), false);
  assert.equal(page.includes('Japanese regiments repeatedly outmarched Western forces'), false);
  assert.equal(page.includes('elite American troops'), false);
});

test('the winter luncheon ends with green tea', () => {
  const meals = mealsFor('winter', 'maintain');
  assert.ok(meals.luncheon);
  assert.ok(meals.luncheon.items.includes('Green tea'));
  assert.equal(meals.luncheon.items.includes('Hot plain green tea'), false);
});

test('the winter dinner ends with hot green tea', () => {
  const meals = mealsFor('winter', 'maintain');
  assert.ok(meals.dinner.items.includes('Hot green tea'));
  assert.equal(meals.dinner.items.includes('Hot plain green tea'), false);
});

test('the winter dinner lists stewed dried fruit and rice cakes separately', () => {
  const meals = mealsFor('winter', 'maintain');
  assert.ok(meals.dinner.items.includes('Stewed dried fruit'));
  assert.ok(meals.dinner.items.includes('Additional rice cakes'));
  assert.equal(meals.dinner.items.includes('Stewed dried fruit + additional rice cakes'), false);
});

test('the winter dinner lists fish and hard-boiled eggs separately', () => {
  const meals = mealsFor('winter', 'maintain');
  assert.ok(meals.dinner.items.includes('Fish'));
  assert.ok(meals.dinner.items.includes('Hard-boiled eggs'));
  assert.equal(meals.dinner.items.includes('Ocean fish + hard-boiled eggs'), false);
});

test('the winter breakfast lists stewed fruit and hot weak green tea separately', () => {
  const meals = mealsFor('winter', 'maintain');
  assert.ok(meals.breakfast.items.includes('Stewed or dried fruit'));
  assert.ok(meals.breakfast.items.includes('Hot weak green tea'));
  assert.equal(meals.breakfast.items.includes('Stewed or dried fruit + hot weak green tea'), false);
});

test('the summer luncheon is a light intake of fruit, a little rice, or light fresh vegetables', () => {
  const meals = mealsFor('summer', 'maintain');
  assert.ok(meals.luncheon);
  assert.deepEqual(meals.luncheon.items, [
    'Light intake consisting of fresh fruit alone (or with a small quantity of rice), or light fresh vegetables',
  ]);
  assert.equal(meals.luncheon.items.includes('Or light fresh seasonal vegetables'), false);
});

test('the summer dinner vegetable list follows the book’s raw and boiled choices', () => {
  const meals = mealsFor('summer', 'maintain');
  const veg = meals.dinner.items.find((item) => item.startsWith('2 to 3 vegetables'));
  assert.equal(
    veg,
    '2 to 3 vegetables: raw tomatoes, raw onions, carrots, boiled cucumbers, celery, raw lettuce, raw turnip, or raw cabbage/spinach',
  );
  assert.equal(veg.includes('radishes'), false);
});

test('the summer dinner pairs steamed rice with fresh fish', () => {
  const meals = mealsFor('summer', 'maintain');
  assert.ok(meals.dinner.items.includes('Steamed rice paired with fresh fish'));
  assert.equal(meals.dinner.items.includes('Steamed rice + fresh ocean fish'), false);
});

test('the summer dinner ends with plain green tea', () => {
  const meals = mealsFor('summer', 'maintain');
  assert.ok(meals.dinner.items.includes('Ending with plain green tea'));
  assert.equal(meals.dinner.items.includes('Finish with plain weak green tea'), false);
});

test('the summer breakfast names a bowl of weak green tea', () => {
  const meals = mealsFor('summer', 'maintain');
  assert.ok(meals.breakfast.items.includes('A bowl of weak green tea'));
  assert.equal(meals.breakfast.items.includes('Plain weak green tea'), false);
});

test('the summer breakfast names a modest portion of cooked fresh fish', () => {
  const meals = mealsFor('summer', 'maintain');
  assert.ok(meals.breakfast.items.includes('A modest portion of cooked fresh fish'));
  assert.equal(meals.breakfast.items.includes('Modest cooked fresh fish'), false);
});

test('the nutrition opening says adaptation deconstructs the core food groups', () => {
  const page = readFileSync(new URL('../pages/nutrition.astro', import.meta.url), 'utf8');
  assert.match(
    page,
    /To successfully adapt traditional Japanese vitality practices into contemporary life, one must deconstruct the functional roles of their core food groups/,
  );
});

test('the nutrition opening calls nutrition the primary fuel source', () => {
  const page = readFileSync(new URL('../pages/nutrition.astro', import.meta.url), 'utf8');
  assert.match(
    page,
    /Nutrition serves as the primary fuel source for human energy production and metabolic renewal/,
  );
});

test('the nutrition opening avoids heavy culinary preparations for easily assimilated whole foods', () => {
  const page = readFileSync(new URL('../pages/nutrition.astro', import.meta.url), 'utf8');
  assert.match(
    page,
    /The traditional Japanese diet avoids complex, heavy culinary preparations in favor of clean, easily assimilated whole foods that yield high energy without generating metabolic toxicity/,
  );
  assert.equal(page.includes('high athletic glycogen'), false);
  assert.equal(page.includes('visceral sluggishness'), false);
});

test('the seasonal opening says requirements fluctuate with temperature and seasonal stress', () => {
  const page = readFileSync(new URL('../pages/nutrition.astro', import.meta.url), 'utf8');
  assert.match(
    page,
    /Human nutritional requirements fluctuate with ambient temperature and seasonal environmental stresses/,
  );
});

test('the seasonal opening says pure ingredients give a flexible seasonal nutrition', () => {
  const page = readFileSync(new URL('../pages/nutrition.astro', import.meta.url), 'utf8');
  assert.match(
    page,
    /By strategically combining these pure, unadulterated ingredients across varying thermal and environmental demands, the traditional system provides a flexible, seasonal approach to daily nutrition/,
  );
});

test('the nutrition close says vitalization blends diet with fluid and environmental exposure', () => {
  const page = readFileSync(new URL('../pages/nutrition.astro', import.meta.url), 'utf8');
  assert.match(
    page,
    /While proper nutritional balance maintains internal metabolic efficiency, complete physical vitalization requires blending these solid dietary habits with systemic fluid intake and elemental environmental exposures/,
  );
});

test('the Nagasaki line names 30-to-40-pound baskets and three tablespoons of rice', () => {
  const page = readFileSync(new URL('../pages/nutrition.astro', import.meta.url), 'utf8');
  assert.match(
    page,
    /carrying <strong class="text-white">30-to-40-pound baskets<\/strong> up ship gangways, maintained incredible physical output on minimal food volume/,
  );
  assert.match(page, /One woman completed her shift on just three heaping tablespoons of cooked rice/);
  assert.match(page, /another worked on two raw tomatoes and a single thin rice cake/);
  assert.match(page, /a working child sustained energy on two small rice cakes and an apple/);
  assert.match(
    page,
    /The operational viability of this low-volume, high-yield nutritional system is clearly illustrated by historical manual laborer profiles observed by H\. Irving Hancock in Japanese ports/,
  );
  assert.match(
    page,
    /High physical output is achieved not by overeating, but by eating unburdening, highly digestible foods that minimize energy spent on visceral processing/,
  );
  assert.equal(page.includes('30-to-40-pound coal baskets'), false);
  assert.equal(page.includes('astonishingly compact food allocations'), false);
});

test('the seasonal intro matches seasonal dynamics rather than artificial indoor heating', () => {
  const page = readFileSync(new URL('../pages/nutrition.astro', import.meta.url), 'utf8');
  assert.match(
    page,
    /adjusting dietary volume, food composition, and thermal management strategies to match seasonal dynamics rather than relying on artificial indoor heating/,
  );
  assert.equal(page.includes('heavy artificial indoor heating'), false);
});

test('the refined-sugar rationale says weak green tea is consistently consumed plain', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(page, /Refined sugar is excluded because it masks the natural flavor profile of whole foods and disturbs blood glucose balance/);
  assert.match(page, /Weak green tea is consistently consumed plain/);
  assert.equal(page.includes('Refined sugars and sweetened syrups'), false);
  assert.equal(page.includes('always consumed completely plain'), false);
  assert.equal(page.includes('Weak green tea and pure spring water'), false);
});

test('the tea-and-milk rationale says the compound severely irritates the stomach lining', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(
    page,
    /it forms a tough, leather-like chemical compound that severely irritates the stomach lining and impairs nutrient absorption/,
  );
  assert.equal(page.includes('compound that irritates the stomach lining'), false);
});

test('the fluid-milk rationale says milk leaves inflammatory waste products in the system', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(
    page,
    /Excluded from the general maintenance diet due to its tendency to overload the digestive organs, slow visceral transit time, and leave inflammatory waste products in the system/,
  );
  assert.equal(page.includes('sluggish metabolic residue'), false);
  assert.equal(page.includes('congest digestion'), false);
});

test('the land-meat rationale says meat leaves inflammatory waste products in the system', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(page, /leave inflammatory waste products in the system/);
  assert.equal(page.includes('generate inflammatory waste exudate'), false);
});

test('the aquatic card kicker uses the book heading', () => {
  const page = readFileSync(new URL('../pages/nutrition.astro', import.meta.url), 'utf8');
  assert.match(page, /02 \/\/ Protein &amp; Essential Fats \(Aquatic Sources\)/);
  assert.equal(page.includes('Aquatic Protein &amp; Lipids'), false);
});

test('the aquatic title uses the book heading for essential fats', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(page, /Protein & Essential Fats \(Aquatic Sources\)/);
  assert.equal(page.includes('Essential Marine Lipids'), false);
});

test('the aquatic card calls ocean fish clean marine lipids and amino acids', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(
    page,
    /Raw, salted, dried, or broiled ocean fish \(clean marine lipids and amino acids\)/,
  );
});

test('the aquatic summary names marine proteins and vital lipids', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(
    page,
    /Marine proteins provide essential amino acids and vital lipids without the metabolic strain associated with red meat/,
  );
  assert.equal(page.includes('Ocean fish supplies vital amino acids'), false);
});

test('the dried-fish line names highly concentrated protein for physical tasks', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  assert.match(page, /offering highly concentrated protein for sustained physical tasks/);
  assert.equal(page.includes('concentrated protein for sustained physical work'), false);
});

test('the leanness dinner row names the night-time sedative', () => {
  const meals = mealsFor('summer', 'leanness');
  assert.equal(meals.dinner.label, 'Meal 2 of 2 (Night-time Sedatives + Oil)');
  assert.equal(meals.dinner.shortLabel, 'NIGHT-TIME SEDATIVES');
  assert.equal(meals.dinner.label.includes('Evening Sedative'), false);
  assert.equal(meals.dinner.shortLabel.includes('EVENING'), false);
});

test('the maintain dinner row names the night-time sedative', () => {
  const maintain = mealsFor('summer', 'maintain');
  const obesity = mealsFor('summer', 'obesity');
  assert.equal(maintain.dinner.label, 'Dinner & Night-time Sedatives');
  assert.equal(obesity.dinner.label, 'Dinner & Night-time Sedatives');
  assert.equal(maintain.dinner.shortLabel, 'NIGHT-TIME SEDATIVES');
  assert.equal(obesity.dinner.shortLabel, 'NIGHT-TIME SEDATIVES');
  assert.equal(maintain.dinner.label.includes('Evening Lettuce Sedative'), false);
  assert.equal(maintain.dinner.shortLabel.includes('DINNER + SEDATIVE'), false);
});

test('the exclusion intro says the system strictly excludes meats, fluid milk, and refined sugars', () => {
  const page = readFileSync(new URL('../pages/nutrition.astro', import.meta.url), 'utf8');
  assert.match(
    page,
    /The traditional system strictly excludes land-animal meats, fluid milk, and refined sugars, based on clear physiological principles/,
  );
});

test('the exclusion section names the complete absence of land meats, dairy, tea-milk, and refined sugars', () => {
  const page = readFileSync(new URL('../pages/nutrition.astro', import.meta.url), 'utf8');
  assert.match(
    page,
    /Complete absence of land meats, dairy, tea-milk mixtures, and refined sugars/,
  );
});

test('the botanical card names enzyme-rich plants, evening sedatives, and hot-boiled roots', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  const view = readFileSync(new URL('../pages/nutrition.astro', import.meta.url), 'utf8');
  assert.match(page, /Raw enzyme-rich plants, evening sedatives, and hot-boiled roots/);
  assert.match(view, /NUTRITIONAL_PILLARS\.botanical\.summary/);
});

test('the botanical section heading says Night-time Sedatives', () => {
  const page = readFileSync(new URL('../pages/nutrition.astro', import.meta.url), 'utf8');
  assert.match(page, /Raw Vegetables, Night-time Sedatives &amp; Boiled Delicacies/);
  assert.equal(page.includes('Raw Enzymes'), false);
  assert.equal(page.includes('Boiled Fibers'), false);
  assert.equal(page.includes('Evening Sedatives'), false);
});

test('the night-time sedative card uses the book heading', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  const start = page.indexOf('botanical:');
  assert.ok(start > 0);
  const slice = page.slice(start, start + 1200);
  assert.match(slice, /name: 'Night-time Sedatives'/);
  assert.equal(slice.includes("name: 'Evening Lettuce Sedative'"), false);
});

test('the raw-enzyme card keeps the onion’s functional medicinal value', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  const start = page.indexOf("name: 'Raw Vegetables'");
  assert.ok(start > 0);
  const slice = page.slice(start, start + 450);
  assert.match(
    slice,
    /Japanese physical culture contends that heat destroys their functional medicinal value and active enzymes/,
  );
  assert.match(slice, /Tomatoes, carrots, raw cabbage, and raw onions, consumed regularly throughout the week/);
  assert.equal(/destroys their medicinal value/.test(slice), false);
  assert.equal(slice.includes('strictly uncooked onions'), false);
  assert.equal(slice.includes('Raw Enzyme Vegetables'), false);
});

test('the hot-boiled delicacies card keeps the fibers gentle on digestion', () => {
  const page = readFileSync(new URL('../data/vitalityData.ts', import.meta.url), 'utf8');
  const start = page.indexOf("name: 'Boiled Delicacies'");
  assert.ok(start > 0);
  const slice = page.slice(start, start + 500);
  assert.match(slice, /Reversing typical Western culinary habits, the hot boil or very mild pickle renders their fibrous structures gentle on the digestive tract/);
  assert.equal(slice.includes('soft and effortless'), false);
  assert.equal(slice.includes('raw-salad habits'), false);
  assert.equal(slice.includes('Hot-Boiled'), false);
});

test('the nutrition plate calls evening lettuce a sedative', () => {
  const page = readFileSync(new URL('../components/NutritionVisuals.astro', import.meta.url), 'utf8');
  assert.match(page, /evening lettuce as a sedative/);
  assert.match(page, /Onions are never cooked because heat destroys their functional medicinal value and active enzymes/);
  assert.match(page, /cucumbers, radishes, and celery frequently boiled hot or prepared in a very mild pickle so their fibrous structures are gentle on the digestive tract/);
  assert.equal(page.includes('gentle sedative'), false);
  assert.equal(page.includes('raw evening lettuce'), false);
  assert.equal(page.includes('heat-labile enzymes'), false);
  assert.equal(page.includes('Strictly uncooked onions'), false);
  assert.equal(page.includes('effortless digestion'), false);
});

test('the lineage note says these principles enable complete physiological governance', () => {
  const page = readFileSync(new URL('../components/PillarExplorer.astro', import.meta.url), 'utf8');
  assert.match(
    page,
    /these principles enable the individual to achieve complete physiological governance/,
  );
  assert.equal(page.includes('Transmitted through specialized warrior schools'), false);
});

test('the pillar footer calls digestive health the bedrock of physical power', () => {
  const page = readFileSync(new URL('../components/PillarExplorer.astro', import.meta.url), 'utf8');
  assert.match(
    page,
    /internal digestive health acts as the absolute bedrock for all physical power, providing the essential metabolic foundation upon which the specific nutritional components of the system are constructed/,
  );
  assert.match(page, /min-w-0 flex-1/);
  assert.equal(page.includes('fuels every system'), false);
});

test('the Japanese home line calls weakness an unnatural eccentricity, not an inevitable natural variance', () => {
  const page = readFileSync(new URL('../pages/index.astro', import.meta.url), 'utf8');
  assert.match(
    page,
    /Physical weakness, chronic fatigue, or long illness is viewed not as an inevitable natural variance, but as an unnatural eccentricity or freak occurrence/,
  );
  assert.equal(page.includes('not as ordinary variance'), false);
});

test('the Japanese home line says digestive purity supersedes raw physical force', () => {
  const page = readFileSync(new URL('../pages/index.astro', import.meta.url), 'utf8');
  assert.match(
    page,
    /Foundational diet, digestive purity, and daily environmental habits supersede raw physical force/,
  );
  assert.equal(page.includes('supersede raw muscular bulk'), false);
});

test('the Western home card names brute muscular exertion and heavy feeding', () => {
  const page = readFileSync(new URL('../pages/index.astro', import.meta.url), 'utf8');
  assert.match(
    page,
    /Western physical culture attempts to build power through brute muscular exertion and heavy feeding/,
  );
  assert.equal(page.includes('heavy iron exertion'), false);
});

test('the Western home line celebrates massive muscular bulk and high-calorie consumption', () => {
  const page = readFileSync(new URL('../pages/index.astro', import.meta.url), 'utf8');
  assert.match(page, /Frequently celebrates massive muscular bulk and high-calorie consumption/);
  assert.equal(page.includes('heavy iron exertion'), false);
  assert.equal(page.includes('meat-heavy feeding'), false);
});

test('the home contrast calls bulk without clean digestion an encumbrance', () => {
  const page = readFileSync(new URL('../pages/index.astro', import.meta.url), 'utf8');
  assert.match(
    page,
    /Muscular bulk without clean digestion and efficient cellular respiration is viewed as an encumbrance rather than a functional asset/,
  );
  assert.equal(page.includes('Muscular mass without clean digestion'), false);
  assert.equal(page.includes('becomes an encumbrance'), false);
});

test('the home nutrition card calls evening lettuce a sedative', () => {
  const page = readFileSync(new URL('../pages/index.astro', import.meta.url), 'utf8');
  assert.match(page, /evening lettuce as a sedative/);
  assert.equal(page.includes('evening lettuce sedative'), false);
});

test('the home tier indexes use muted ink', () => {
  const page = readFileSync(new URL('../pages/index.astro', import.meta.url), 'utf8');
  assert.equal(page.includes('text-white/40'), false);
  assert.match(page, /text-\[var\(--text-muted\)\]">0\{idx \+ 1\}/);
});

test('the home tier label wraps beside its index', () => {
  const page = readFileSync(new URL('../pages/index.astro', import.meta.url), 'utf8');
  assert.match(page, /flex items-start justify-between gap-3/);
  assert.match(page, /min-w-0 text-xs uppercase tracking-\[0\.18em\]/);
  assert.match(page, /shrink-0 text-xs text-\[var\(--text-muted\)\]">0\{idx \+ 1\}/);
});

test('the header nav waits until the water pill fits beside it', () => {
  const page = readFileSync(new URL('../components/SiteHeader.astro', import.meta.url), 'utf8');
  assert.match(page, /aria-label="Primary" class="hidden items-center gap-0\.5 min-\[1360px\]:flex"/);
  assert.match(page, /Toggle menu/);
  assert.match(page, /min-\[1360px\]:hidden"/);
  assert.equal(page.includes('gap-0.5 lg:flex'), false);
});

test('the header water readout divider uses muted ink', () => {
  const page = readFileSync(new URL('../components/SiteHeader.astro', import.meta.url), 'utf8');
  assert.equal(page.includes('text-white/25'), false);
  assert.match(page, /text-\[var\(--text-muted\)\]" aria-hidden="true">\|/);
});

test('the mobile menu section numbers stay at full opacity', () => {
  const page = readFileSync(new URL('../components/SiteHeader.astro', import.meta.url), 'utf8');
  assert.equal(page.includes('opacity-60'), false);
  assert.match(page, /stat-mono text-\[10px\]">\{link\.tag\}/);
});

test('the footer section numbers stay at full opacity', () => {
  const page = readFileSync(new URL('../components/SiteFooter.astro', import.meta.url), 'utf8');
  assert.equal(page.includes('opacity-50'), false);
  assert.match(page, /stat-mono mr-1.5 text-xs">\{link\.tag\}/);
});

test('the footer keeps Hancock’s ceiling on the obesity sleep figure', () => {
  const page = readFileSync(new URL('../components/SiteFooter.astro', import.meta.url), 'utf8');
  assert.match(page, /not more than 5 or 6 hours/);
  assert.match(page, /near-boiling bathing followed by a cold rinse or shower/);
  assert.equal(page.includes('cold plunges'), false);
  assert.equal(page.includes('5–6 hour sleep restriction'), false);
});
