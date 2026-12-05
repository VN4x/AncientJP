export interface HeroStat {
  value: string;
  label: string;
  detail: string;
  accent: 'fire' | 'water';
}

export interface Pillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  historicalPrinciple: string;
  operationalPractice: string;
  contemporaryLens: string;
  accent: 'fire' | 'water';
}

export interface ExclusionItem {
  id: string;
  title: string;
  tag: string;
  severity: string;
  historicalRationale: string;
  modernBiochemistry: string;
}

export interface MovementProtocol {
  id: string;
  number: number;
  name: string;
  category: 'solo' | 'partner' | 'agility';
  focus: string;
  setup: string;
  execution: string;
  extraTitle?: string;
  extraText?: string;
  limit?: string;
}

export interface IntegrationPhase {
  id: string;
  phaseLabel: string;
  weeks: string;
  title: string;
  themeColor: 'water' | 'fire' | 'amber' | 'dual';
  tasks: { id: string; text: string }[];
}

export const HERO_STATS: HeroStat[] = [
  {
    value: '+50%',
    label: '1900 Allied Campaign Endurance',
    detail: 'Japanese regiments repeatedly outmarched Western forces—including elite American troops—by fifty percent on simple commissary rations.',
    accent: 'fire',
  },
  {
    value: '1 GAL',
    label: 'Daily Pure Water Flush',
    detail: '128 oz (3.78 L) of cool sand-filtered spring or distilled water per 24 hours to clear cellular waste without shocking stomach mucosa.',
    accent: 'water',
  },
  {
    value: '~900',
    label: 'Public Bathhouses in Meiji Tokio',
    detail: 'Urban infrastructure supporting multi-daily hot-to-cold thermal contrast bathing for pore cleansing and vascular toning.',
    accent: 'water',
  },
  {
    value: '1899',
    label: 'Imperial Diet Commission',
    detail: 'Concluded land meat was unnecessary and that rice-and-fish nutrition produced athletic prowess exceeding meat-eating populations.',
    accent: 'fire',
  },
];

export const SAMURAI_TIERS = [
  {
    tier: 'Internal Foundation',
    element: 'Kaen · Digestive Fire',
    description: 'Digestive purity, stomach health, and strategic hyper-hydration form the unencumbered metabolic engine.',
  },
  {
    tier: 'External Conditioning',
    element: 'Kūkan · Atmospheric & Thermal',
    description: 'Continuous atmospheric ventilation, hot-to-cold thermal bath protocols, and daily resistant gymnastics.',
  },
  {
    tier: 'Psychological Governance',
    element: 'Fudōshin · Even Temper',
    description: 'Absolute emotional composure ("even temper") protecting the heart and autonomic nervous system from enervation.',
  },
];

export const FOUR_PILLARS: Pillar[] = [
  {
    id: 'stomach-health',
    number: '01',
    title: 'Stomach Health',
    subtitle: 'Primary Engine of Vital Energy',
    historicalPrinciple:
      'All functional strength rests upon clean assimilation. Heavy animal fats, rich meats, and excessive protein burden the digestive organs, generating metabolic exudate and systemic sluggishness. A light, clean diet leaves vital energy unencumbered to drive maximum oxygenated blood flow to active neuromuscular tissues.',
    operationalPractice:
      'Anchor meals around clean steamed rice and ocean fish, keep vegetables simple (raw or mildly boiled), chew nuts thoroughly, and never shock the stomach mucosa with ice-cold liquids.',
    contemporaryLens:
      'Lower visceral digestive load preserves parasympathetic recovery and prevents post-prandial blood flow diversion, sustaining steady cognitive and physical stamina across long workdays.',
    accent: 'fire',
  },
  {
    id: 'anatomical-mastery',
    number: '02',
    title: 'Anatomical Mastery',
    subtitle: 'Mechanical Leverage & Resistant Strength',
    historicalPrinciple:
      'Passed down through warrior schools such as that of Inouye San, veteran master instructor to the Nagasaki police department, anatomical mastery maps physical vulnerabilities, pressure points, and nerve centers—building functional leverage rather than superficial muscular hypertrophy.',
    operationalPractice:
      'Train daily with partner and self-resistant movements ("The Struggle", wrist-to-wrist arcs, back-to-back lifts, pole tensioning) and agility fall-and-recovery drills.',
    contemporaryLens:
      'Isometric and variable-angle accommodating resistance strengthens tendons, joint capsules, and spinal stabilizers with minimal eccentric micro-trauma or equipment.',
    accent: 'fire',
  },
  {
    id: 'hydropathy',
    number: '03',
    title: 'Internal & External Hydropathy',
    subtitle: 'Cellular Flushing & Vascular Tempering',
    historicalPrinciple:
      'Treats the intestinal tract like a drainage system requiring heavy daily flushing (one gallon of pure water), paired with a 20-minute near-boiling hot bath followed instantly by a cold shock plunge to contract surface vasculature and lock in vital heat.',
    operationalPractice:
      'Drink 1 gallon (128 oz) cool spring or distilled water daily without syrups or ice; alternate deep hot immersion with crisp cold water exposure.',
    contemporaryLens:
      'Contrast hydrotherapy acts as a mechanical vascular pump (vasodilation <-> vasoconstriction), stimulating baroreflex sensitivity and a measurable post-stress parasympathetic vagal rebound.',
    accent: 'water',
  },
  {
    id: 'mental-temperance',
    number: '04',
    title: 'Mental Temperance',
    subtitle: 'The "Even Temper" Cardiovascular Shield',
    historicalPrinciple:
      'Weakness, chronic fatigue, or long illness is viewed not as natural variance, but as an unnatural eccentricity or freak occurrence. Hancock writes that the Japanese look upon lack of fitness as a freak or an eccentricity. Uncontrolled anger acts as a poisonous irritant to the heart, destabilizing nervous equilibrium and accelerating physical exhaustion.',
    operationalPractice:
      'Pair morning and evening deep abdominal breathing (10–15 minutes) with deliberate emotional composure under physical and environmental stress.',
    contemporaryLens:
      'Slow diaphragmatic breathing (exhale longer than inhale) directly activates vagal tone, dampening amygdala reactivity and catecholamine spikes that strain arterial walls.',
    accent: 'water',
  },
];

export const NUTRITIONAL_PILLARS = {
  grain: {
    title: 'Grain Engine: Rice as Clean Fuel',
    summary: 'Boiled/steamed rice (prepared cleanly without sodden stirring) and toasted rice-flour pats/cakes.',
    points: [
      'Delivers clean, high-yield glycogen replenishment with minimal digestive expenditure.',
      'Unlike gluten-dense wheat flour or heavy potatoes, rice digests smoothly without intestinal fermentation, gas, or visceral lethargy.',
      'Served as the sole march ration for elite samurai forces carrying small bags of rice on extended campaigns.',
    ],
  },
  aquatic: {
    title: 'Aquatic Protein & Essential Marine Lipids',
    summary: 'Ocean fish supplies vital amino acids and lipids without the metabolic strain of red meat.',
    preparations: [
      { name: 'Raw Fish', detail: 'Served clean or in a very mild pickle solution, preserving delicate natural enzymes.' },
      { name: 'Boiled Fish', detail: 'Prepared simply with salt, preserving organic mineral ratios and structural integrity.' },
      { name: 'Dried Fish', detail: 'Served over rice or eaten directly, offering concentrated protein for sustained physical work.' },
      { name: 'Broiled Fish', detail: 'Accompanied occasionally by melted butter in wealthier households.' },
    ],
    commissionNote:
      '1899 Imperial Commission: Appointed by the Emperor to test whether introducing meat would raise height and weight, the commission concluded no material advantage would follow—confirming meat was unnecessary and the rice-and-fish diet produced superior endurance.',
  },
  botanical: {
    title: 'Vegetable & Botanical Dynamics',
    cards: [
      {
        name: 'Raw Enzyme Vegetables',
        items: 'Tomatoes, carrots, raw cabbage, and strictly uncooked onions.',
        mechanism:
          'Onions are never cooked: Japanese physical culture holds that heat destroys their medicinal value and active enzymes.',
        modernNote:
          'Modern food chemistry confirms slicing raw onions activates heat-labile alliinase-family enzymes that rapidly generate bioactive sulfur thiosulfinates—compounds halted by cooking.',
      },
      {
        name: 'Evening Lettuce Sedative',
        items: 'Raw lettuce consumed specifically during evening meals.',
        mechanism:
          'Acts as a natural sedative to calm the nervous system and promote deep, restorative sleep.',
        modernNote:
          'Garden lettuce (Lactuca sativa) contains trace sesquiterpene lactones (lactucin and lactucopicrin) in its latex sap (lactucarium), studied for mild CNS-calming properties.',
      },
      {
        name: 'Hot-Boiled Delicacies',
        items: 'Cucumbers, radishes, and celery boiled hot or mildly pickled.',
        mechanism:
          'Reversing Western raw-salad habits, boiling renders dense fibrous structures soft and effortless for the digestive tract.',
        modernNote:
          'Gentle thermal softening hydrolyzes tough plant hemicellulose and pectin matrices, lowering mechanical work in sensitive stomachs.',
      },
    ],
  },
};

export const EXCLUSION_MATRIX: ExclusionItem[] = [
  {
    id: 'land-meats',
    title: 'Land-Animal Meats',
    tag: 'STRICT EXCLUSION',
    severity: 'High Visceral Burden',
    historicalRationale:
      'Excluded because heavy animal flesh and fats overload the digestive organs, slow visceral transit time, generate inflammatory waste exudate, and divert oxygenated blood away from active neuromuscular tissue.',
    modernBiochemistry:
      'High-fat red meats delay gastric emptying and increase post-prandial lipemia; shifting protein toward lean marine fish provides omega-3 EPA/DHA and complete amino acids with lighter gastric demand.',
  },
  {
    id: 'fluid-milk',
    title: 'Fluid Milk (General Regimen)',
    tag: 'CONTEXTUAL EXCLUSION',
    severity: 'Mucosa & Transit Slowdown',
    historicalRationale:
      'Excluded from the general maintenance diet due to its tendency to congest digestion and leave sluggish metabolic residue—except as a targeted, temporary tissue-building intervention in severe Leanness Correction (where tolerated).',
    modernBiochemistry:
      'Adult lactase non-persistence is historically widespread across East Asia, making fluid dairy a common trigger for fermentation and bloating unless specifically tolerated.',
  },
  {
    id: 'tea-milk',
    title: 'Tea + Milk Chemical Incompatibility',
    tag: 'PROHIBITED COMBINATION',
    severity: 'Gastric Irritant',
    historicalRationale:
      'Combining tea with milk is strictly prohibited. When tannic acid in tea interacts with the casein protein in milk, it forms a tough, leather-like chemical compound that irritates the stomach lining and impairs nutrient absorption.',
    modernBiochemistry:
      'Tea polyphenols (catechins such as EGCG and tannins) bind directly to milk casein micelles via hydrophobic and hydrogen bonding, altering polyphenol release kinetics—keeping weak green tea plain preserves crisp unbuffered catechin activity.',
  },
  {
    id: 'refined-sugar',
    title: 'Refined Sugar & Sweet Syrups',
    tag: 'ZERO TOLERANCE',
    severity: 'Glycemic Instability',
    historicalRationale:
      'Refined sugars and sweetened syrups mask the natural flavor profile of whole foods and disturb blood glucose balance. Weak green tea and pure spring water are always consumed completely plain.',
    modernBiochemistry:
      'Eliminating liquid fructose/sucrose prevents sharp glycemic spikes, reactive hypoglycemia, and oxidative metabolic stress—keeping energy flat and steady.',
  },
];

export const SEASONAL_MATRIX = [
  {
    parameter: 'Primary Goal',
    summer: 'Cool systemic vitality, vascular hydration, light digestion',
    winter: 'Natural internal thermogenesis, structural stamina, heat conservation',
  },
  {
    parameter: 'Carbohydrate Form',
    summer: 'Soft boiled/steamed rice, fresh local fruits',
    winter: 'Baked/browned rice cakes, dense boiled rice, dried fruits',
  },
  {
    parameter: 'Protein Profile',
    summer: 'Fresh raw or boiled ocean fish, light vegetable broths',
    winter: 'Dried fish, hard-boiled eggs, concentrated fish preparations',
  },
  {
    parameter: 'Vegetable Focus',
    summer: 'Raw tomatoes, raw onions, raw cabbage, evening lettuce',
    winter: 'Stewed dried fruits, boiled root vegetables, boiled radishes/celery',
  },
  {
    parameter: 'Thermal Strategy',
    summer: 'Heat dissipation via hydration, wet headwear, parasols',
    winter: 'Layered outdoor attire, minimal artificial heat (hibachi) reliance',
  },
];

export interface MealSlot {
  label: string;
  shortLabel: string;
  eyebrow: string;
  items: string[];
}

export interface DayMeals {
  breakfast: MealSlot;
  luncheon: MealSlot | null;
  dinner: MealSlot;
}

const OBESITY_MEALS = {
  breakfast: ['Fresh seasonal fruit', 'Modest dried fish', 'Plain weak green tea'],
  luncheon: ['Gradually tapered greens (celery, radishes)', 'Fresh fruit'],
  dinner: ['Dried fish', 'Raw onions', 'Boiled cucumbers or celery', 'Raw evening lettuce'],
};

export const SEASONAL_MENUS = {
  summer: {
    breakfast: ['Fresh seasonal fruit', 'Small bowl of steamed rice', 'Modest cooked fresh fish', 'Plain weak green tea'],
    luncheon: ['Fresh fruit alone (or small quantity of rice)', 'Or light fresh seasonal vegetables'],
    dinner: [
      'Steamed rice + fresh ocean fish',
      '2–3 vegetables: tomatoes, onions, carrots, radishes, celery, lettuce, turnips (uncooked or boiled), raw cabbage, or spinach',
      'Finish with plain weak green tea',
    ],
  },
  winter: {
    breakfast: [
      'Steamed rice with dried or fresh fish',
      '1 to 2 hard-boiled eggs',
      'Toasted or browned rice cakes',
      'Stewed or dried fruit + hot weak green tea',
    ],
    luncheon: ['Browned rice cakes or boiled rice', 'Stewed dried fruit', 'Hot plain green tea'],
    dinner: [
      'Generous portion of boiled rice',
      'Ocean fish + hard-boiled eggs',
      'Stewed dried fruit + additional rice cakes',
      'Hot plain green tea',
    ],
  },
};

function seasonKey(season: string): 'summer' | 'winter' {
  return season === 'winter' ? 'winter' : 'summer';
}

export function mealsFor(season: string, goal: string): DayMeals {
  const s = seasonKey(season);
  const name = s === 'winter' ? 'WINTER' : 'SUMMER';
  const base = SEASONAL_MENUS[s];
  const dinnerIsSedative = base.dinner.some((item) => item.toLowerCase().includes('lettuce'));

  if (goal === 'obesity') {
    return {
      breakfast: {
        label: `Breakfast (${name})`,
        shortLabel: 'BREAKFAST',
        eyebrow: `${name} · BREAKFAST`,
        items: OBESITY_MEALS.breakfast,
      },
      luncheon: {
        label: 'Luncheon (Light Digestive Load)',
        shortLabel: 'LUNCHEON',
        eyebrow: `${name} · LUNCHEON`,
        items: OBESITY_MEALS.luncheon,
      },
      dinner: {
        label: 'Dinner & Evening Lettuce Sedative',
        shortLabel: 'DINNER + SEDATIVE',
        eyebrow: `${name} · DINNER`,
        items: OBESITY_MEALS.dinner,
      },
    };
  }

  if (goal === 'leanness') {
    return {
      breakfast: {
        label: 'Meal 1 of 2 (Leanness Augmentation)',
        shortLabel: 'MEAL 1 OF 2 (MORNING)',
        eyebrow: `${name} · MEAL 1 OF 2`,
        items: base.breakfast,
      },
      luncheon: null,
      dinner: {
        label: 'Meal 2 of 2 (Evening Sedative + Oil)',
        shortLabel: 'MEAL 2 OF 2 (EVENING)',
        eyebrow: `${name} · MEAL 2 OF 2`,
        items: base.dinner,
      },
    };
  }

  return {
    breakfast: {
      label: `Breakfast (${name})`,
      shortLabel: 'BREAKFAST',
      eyebrow: `${name} · BREAKFAST`,
      items: base.breakfast,
    },
    luncheon: {
      label: 'Luncheon (Light Digestive Load)',
      shortLabel: 'LUNCHEON',
      eyebrow: `${name} · LUNCHEON`,
      items: base.luncheon,
    },
    dinner: {
      label: dinnerIsSedative ? 'Dinner & Evening Lettuce Sedative' : 'Dinner',
      shortLabel: dinnerIsSedative ? 'DINNER + SEDATIVE' : 'DINNER',
      eyebrow: `${name} · DINNER`,
      items: base.dinner,
    },
  };
}

export function buildMealCatalog(): Record<string, Record<string, DayMeals>> {
  const catalog: Record<string, Record<string, DayMeals>> = {};
  for (const season of ['summer', 'winter'] as const) {
    catalog[season] = {};
    for (const goal of ['maintain', 'leanness', 'obesity'] as const) {
      catalog[season][goal] = mealsFor(season, goal);
    }
  }
  return catalog;
}

export const NAGASAKI_PROFILES = [
  {
    id: 'woman',
    subject: 'Female Port Coal-Passer',
    shift: '10–12 hrs · 30–40 lb coal baskets up ship gangways',
    ration: 'Three heaping tablespoons of cooked rice',
    insight: 'Sustained full-shift climbing output with virtually zero visceral energy diverted to digesting heavy fats.',
  },
  {
    id: 'laborer',
    subject: 'Adult Dockside Laborer',
    shift: '10–12 hrs · Continuous gangway basket relay',
    ration: 'Two raw tomatoes and a single thin rice cake',
    insight: 'Combined enzymatic hydration from raw tomatoes with clean, compact starch energy.',
  },
  {
    id: 'youth',
    subject: 'Working Youth Laborer',
    shift: 'Full port workday alongside adult crews',
    ration: 'Two small rice cakes and one apple',
    insight: 'Demonstrates Hancock’s core thesis: high output stems from unburdening foods rather than caloric excess.',
  },
];

export const COMPOSITION_TABLE = [
  {
    variable: 'Sleep Duration',
    leanness: 'Extended (Minimum 10 hours per day)',
    obesity: 'Restricted (5 to 6 hours per day)',
  },
  {
    variable: 'Meal Frequency',
    leanness: 'Structured 2 meals per day',
    obesity: 'Gradual reduction of daily intake volume',
  },
  {
    variable: 'Primary Foods',
    leanness: 'Rice, milk, eggs, masticated nuts, vegetable oils (1 oz 3–4×/day)',
    obesity: 'Dried fish, raw/boiled green vegetables, dried/fresh fruits',
  },
  {
    variable: 'Excluded Foods',
    leanness: 'Land-animal meats',
    obesity: 'Starches (rice, peas), fats, oils, sugar, eggs, meat',
  },
  {
    variable: 'Bathing Protocol',
    leanness: 'Warm soak followed by mild, brief cool rinse',
    obesity: 'Cold water immersion; winter ice-breaking baths',
  },
  {
    variable: 'Activity Level',
    leanness: 'Maximized physical rest; minimal exertion',
    obesity: 'High-intensity resistant work and active physical labor',
  },
];

export const INTEGRATION_PHASES: IntegrationPhase[] = [
  {
    id: 'phase-1',
    phaseLabel: 'PHASE 01',
    weeks: 'Weeks 1–2',
    title: 'Foundation & Detoxification',
    themeColor: 'water',
    tasks: [
      { id: 'p1-1', text: 'Practice morning & evening deep abdominal breathing for 10–15 minutes upon waking and before retiring.' },
      { id: 'p1-2', text: 'Increase daily fluid intake to 1 gallon of pure spring or distilled water; eliminate ice-cold drinks and fruit syrups.' },
      { id: 'p1-3', text: 'Initiate hand toughening: strike outer edge of hand and little finger against wooden chair arms/desks using light, springy recoil blows (3–4× daily).' },
      { id: 'p1-4', text: 'Transition breakfast exclusively to fresh fruit, steamed rice, cooked fresh fish, and plain weak green tea.' },
    ],
  },
  {
    id: 'phase-2',
    phaseLabel: 'PHASE 02',
    weeks: 'Weeks 3–4',
    title: 'Nutritional Re-Architecturing',
    themeColor: 'fire',
    tasks: [
      { id: 'p2-1', text: 'Eliminate land-animal meats, fluid milk mixed with tea, and refined sugars completely.' },
      { id: 'p2-2', text: 'Transition lunch and dinner to the Rice-and-Fish framework with raw onions, raw tomatoes, and evening lettuce sedative.' },
      { id: 'p2-3', text: 'Implement the dual-action bath protocol: a near-boiling hot soak (about 20 minutes) followed immediately by a cold rinse or shower.' },
    ],
  },
  {
    id: 'phase-3',
    phaseLabel: 'PHASE 03',
    weeks: 'Weeks 5–6',
    title: 'Physical Resistance & Environmental Integration',
    themeColor: 'amber',
    tasks: [
      { id: 'p3-1', text: 'Introduce daily resistant exercises ("The Struggle", wrist-to-wrist, back-to-back, leg resistance, spine-clasp) with a partner or self-resistance.' },
      { id: 'p3-2', text: 'Open bedroom windows for full night-air ventilation; wear loose-fitting attire to promote skin aeration.' },
      { id: 'p3-3', text: 'Adjust sleep duration to target body composition goals (10+ hrs for Leanness; 5–6 hrs for Obesity reduction; 7–8 hrs for Maintenance).' },
    ],
  },
  {
    id: 'phase-4',
    phaseLabel: 'PHASE 04',
    weeks: 'Week 7+',
    title: 'Advanced Mastery & Systemic Maintenance',
    themeColor: 'dual',
    tasks: [
      { id: 'p4-1', text: 'Fully adopt seasonal menu schedules (Summer light hydration vs. Winter thermogenic menus).' },
      { id: 'p4-2', text: 'Practice agility, safe falling, and rapid rising drills (mule kicks, pole catching, side-rolling).' },
      { id: 'p4-3', text: 'Uphold the "Even Temper" rule—complete emotional composure under all physical and environmental stresses.' },
    ],
  },
];

export const MOVEMENT_MATRIX: MovementProtocol[] = [
  {
    id: 'deep-breathing',
    number: 1,
    name: 'Deep Abdominal Breathing Protocol',
    category: 'solo',
    focus: 'Diaphragmatic lung expansion & internal organ massage',
    setup: 'Stand erect in open outdoor air or before an open window with feet shoulder-width apart.',
    execution:
      'Draw air deep into the lungs for 10 to 15 minutes, forcing the lowest abdominal wall to extend outward prominently on inhalation and contract firmly toward the spine on exhalation. Rest and repeat morning and evening.',
  },
  {
    id: 'the-struggle',
    number: 2,
    name: '"The Struggle" (Full-Body Trunk Resistance)',
    category: 'partner',
    focus: 'Full-body trunk drive, chest expansion & cardiac stamina',
    setup:
      'Two practitioners stand face-to-face, extend arms laterally, interlace fingers palm-to-palm, and fall forward chest-to-chest. Place feet as far back and wide apart as possible, forming a slanting body position.',
    execution:
      'Both contestants push forcefully chest-to-chest, attempting to drive the opponent backward from a center line across a designated goal line. Maintain tense muscle engagement without overtaxing the heart.',
  },
  {
    id: 'wrist-arm-resistance',
    number: 3,
    name: 'Wrist-to-Wrist & Arm Resistance Work',
    category: 'partner',
    focus: 'Forearm toughness, joint stability & bicep/tricep force',
    setup: 'Stand erect facing a partner; cross forearms at the wrists with steady muscular tension.',
    execution:
      'One partner attempts to swerve the opponent’s arms in an arc while the defender applies constant counter-resistance without stopping the movement. Repeat crossing midway to the elbow, at the elbows, at mid-bicep, and interlocking shoulders.',
    extraTitle: 'Self-Resistant Variation (Solo)',
    extraText:
      'Stand erect, fists tightly clenched below the waist. Force arms upward while pressing downward with equal self-applied muscular resistance; then lower arms against upward self-resistance.',
  },
  {
    id: 'back-to-back-lift',
    number: 4,
    name: 'Back-to-Back Lift',
    category: 'partner',
    focus: 'Spinal erector development & posterior trunk leverage',
    setup: 'Stand back-to-back with a partner, arms extended horizontally at the sides, fingers tightly interlaced with backs of hands opposing.',
    execution:
      'One practitioner bends forward at the hips, leveraging the partner off the floor and holding them suspended for 10 to 60 seconds. Alternate turns to strengthen back muscles and spinal column leverage.',
  },
  {
    id: 'seated-leg-resistance',
    number: 5,
    name: 'Seated Leg Resistance Protocols',
    category: 'partner',
    focus: 'Quadricep, hamstring, and hip adductor/abductor power',
    setup: 'Both practitioners sit on the floor facing each other, trunks erect, palms braced firmly on the ground behind them for arm support.',
    execution:
      'Press the flat of the right foot against the flat of the opponent’s left foot, raising engaged feet high while applying maximum force to drive the opponent backward. Repeat with inside ankle-to-ankle, mid-shin, and knee-to-knee contact.',
  },
  {
    id: 'spine-clasp-chin-press',
    number: 6,
    name: 'Spine-Clasp / Chin-Press ("The Back-Breaker")',
    category: 'agility',
    focus: 'Spine extension, chest drive & defensive throat counters',
    setup: 'The assailant throws arms around the defender’s waist, interlocking fingers tightly against the spine at the small of the back.',
    execution:
      'The assailant digs their chin forcefully into the defender’s chest (1.5 inches below top of shoulder) while pulling clasped hands forward, driving the defender’s spine into extreme backward flex.',
    extraTitle: 'Throat & Jaw-Angle Counter',
    extraText:
      'The defender counters immediately by crossing thumbs over the assailant’s "Adam’s apple" and shoving back, or digging thumbs into the angles of the assailant’s jaw-bones to break the waist grip instantly.',
    limit:
      'Training limit: no neck compression, no partner drill without a cooperative partner, and hand-edge strikes stay light.',
  },
  {
    id: 'pole-tensioning-agility',
    number: 7,
    name: 'Pole Tensioning & Agility Drills',
    category: 'agility',
    focus: 'Grip density, forearm power, dynamic balance & safe falling',
    setup: 'Two practitioners grasp a short, stout bamboo pole held horizontally between them.',
    execution:
      'Engage in mutual pulling, pushing, and twisting contests to build grip density and bodily equilibrium.',
    extraTitle: 'Solo Agility & Safe-Falling Drills',
    extraText:
      'Hop on one leg while delivering backward mule-kicks; practice cat-like forward bounds; fall safely onto the sides (never landing flat on the back) followed by lightning-fast recovery springs to the feet.',
  },
];
