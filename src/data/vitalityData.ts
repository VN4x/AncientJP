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

export interface SoloImplement {
  name: string;
  how: string;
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
  /** Same muscular argument with no second person. Throat work is never included. */
  alone?: {
    /** Shown instead of `name` when the reader is training alone. */
    name?: string;
    /** Shown instead of `focus` when the reader is training alone. */
    focus?: string;
    flow: string;
    implements: SoloImplement[];
  };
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
    detail: 'Japanese troops repeatedly outmarched Western regiments—including elite American forces—by fifty percent. This superior stamina was accomplished despite the Japanese soldier’s smaller physical frame and reliance on simple commissary rations. In the jiu-jitsu paradigm, dietary frugality directly drives physical stamina and structural strength.',
    accent: 'fire',
  },
  {
    value: '1 GAL',
    label: 'Daily Pure Water Flush',
    detail: '128 oz (3.78 L) of cool sand-filtered spring or distilled water per 24 hours, for continuous flushing.',
    accent: 'water',
  },
  {
    value: 'NEARLY 900',
    label: 'Public Bathhouses in Tokio Alone',
    detail: 'Tokio alone housed nearly 900, where citizens cleansed themselves multiple times daily. Each visit was a near-boiling soak followed by a cold rinse or shower.',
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
    description: 'Preserving the digestive tract as the primary engine of vital energy, recognizing that all functional strength rests upon clean assimilation.',
  },
  {
    tier: 'External Conditioning',
    element: 'Kūkan · Atmospheric & Thermal',
    description: 'Utilizing precise fluid intake to flush cellular waste, while a near-boiling soak then a cold rinse or shower tones the vascular network.',
  },
  {
    tier: 'Psychological Governance',
    element: 'Fudōshin · Even Temper',
    description: 'Maintaining absolute composure and emotional equilibrium to protect the heart and nervous system from enervation.',
  },
];

export const FOUR_PILLARS: Pillar[] = [
  {
    id: 'stomach-health',
    number: '01',
    title: 'Stomach Health',
    subtitle: 'Primary Engine of Vital Energy',
    historicalPrinciple:
      'All functional strength rests upon clean assimilation. Heavy animal fats, rich meats, and excessive protein burden the digestive organs, generating metabolic exudate and systemic sluggishness. Conversely, a light, nutrient-dense diet leaves the body\'s vital energy unencumbered, directing maximum oxygenated blood flow to active neuromuscular tissues.',
    operationalPractice:
      'Anchor meals around clean steamed rice and ocean fish, keep vegetables simple (raw or mildly boiled), chew nuts thoroughly, and never shock the stomach mucosa with ice-cold liquids. Water must be cool enough to drink, but never frigid.',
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
      'Passed down through warrior schools such as that of Inouye San, veteran master instructor to the Nagasaki police department, anatomical mastery understands physical vulnerabilities, pressure points, and nerve centers to optimize mechanical leverage in both athletic exertion and defensive combat.',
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
      'The jiu-jitsu philosophy treats the internal intestinal tract like a drainage system that requires heavy daily flushing (one gallon of pure water) to eliminate cellular waste, metabolic exudate, and systemic impurities, paired with a 20-minute near-boiling soak followed at once by a cold rinse or shower that contracts the surface vasculature and locks in body heat.',
    operationalPractice:
      'Drink 1 gallon (128 oz) cool spring or distilled water daily without syrups or ice; take a 20-minute near-boiling soak, then a cold rinse or shower.',
    contemporaryLens:
      'A near-boiling soak followed at once by a cold rinse or shower acts as a mechanical vascular pump (vasodilation <-> vasoconstriction), stimulating baroreflex sensitivity and a measurable post-stress parasympathetic vagal rebound.',
    accent: 'water',
  },
  {
    id: 'mental-temperance',
    number: '04',
    title: 'Mental Temperance',
    subtitle: 'The "Even Temper" Cardiovascular Shield',
    historicalPrinciple:
      'Physical weakness, chronic fatigue, or long illness is viewed not as an inevitable natural variance, but as an unnatural eccentricity or freak occurrence. Hancock writes that the Japanese look upon lack of fitness as a freak or an eccentricity. Uncontrolled anger acts as a poisonous irritant to the heart, destabilizing nervous equilibrium and accelerating physical fatigue.',
    operationalPractice:
      'Pair morning and evening deep abdominal breathing (10–15 minutes) with deliberate emotional composure under physical and environmental stress. The lowest abdominal wall extends outward prominently on inhalation and contracts firmly toward the spine on exhalation.',
    contemporaryLens:
      'The lowest abdominal wall extends outward prominently on inhalation and contracts firmly toward the spine on exhalation. That slow breath, the exhale longer than the inhale, directly activates vagal tone, dampening amygdala reactivity and catecholamine spikes that strain arterial walls.',
    accent: 'water',
  },
];

export const NUTRITIONAL_PILLARS = {
  grain: {
    title: 'Grain Engine: Rice as Clean Fuel',
    summary: 'Boiled/steamed rice and rice-flour cakes (clean carbohydrate fuel), prepared carefully without sodden stirring, or compressed into toasted rice-flour pats and cakes.',
    points: [
      'Rice provides an exceptionally clean, high-yield carbohydrate.',
      'Unlike wheat flour, which contains dense gluten complexes, or heavy potatoes, rice digests smoothly without generating intestinal fermentation, gas, or visceral lethargy.',
      'It served as the sole march ration for elite samurai forces, who carried small bags of rice on long campaigns to deliver sustained glycogen replenishment with minimal digestive expenditure.',
    ],
  },
  aquatic: {
    title: 'Protein & Essential Fats (Aquatic Sources)',
    summary: 'Raw, salted, dried, or broiled ocean fish (clean marine lipids and amino acids). Marine proteins provide essential amino acids and vital lipids without the metabolic strain associated with red meat.',
    preparations: [
      { name: 'Raw Fish', detail: 'Served clean or in a very mild pickle solution, preserving delicate natural enzymes.' },
      { name: 'Boiled Fish', detail: 'Prepared simply with salt, preserving organic mineral ratios and structural integrity.' },
      { name: 'Dried Fish', detail: 'Served over rice or eaten directly, offering highly concentrated protein for sustained physical tasks.' },
      { name: 'Broiled Fish', detail: 'Accompanied occasionally by melted butter in wealthier households.' },
    ],
    commissionNote:
      'The physiological rationale for prioritizing marine protein over land animals was confirmed in 1899, when an Imperial Commission appointed by the Emperor evaluated whether introducing meat would increase the height and weight of the population. After extensive investigation, the commission reported that no material advantage would result from increasing physical size, noting that meat was unnecessary and that the traditional rice-and-fish diet produced athletic prowess and physical endurance far exceeding that of Western meat-eating populations.',
  },
  botanical: {
    title: 'Vegetable & Botanical Dynamics',
    summary: 'Raw enzyme-rich plants, evening sedatives, and hot-boiled roots.',
    cards: [
      {
        name: 'Raw Vegetables',
        items: 'Tomatoes, carrots, raw cabbage, and raw onions, consumed regularly throughout the week.',
        mechanism:
          'Onions are never cooked: Japanese physical culture contends that heat destroys their functional medicinal value and active enzymes.',
        modernNote:
          'Modern food chemistry confirms slicing raw onions activates heat-labile alliinase-family enzymes that rapidly generate bioactive sulfur thiosulfinates—compounds halted by cooking.',
      },
      {
        name: 'Night-time Sedatives',
        items: 'Raw lettuce consumed specifically during evening meals.',
        mechanism:
          'Acts as a natural sedative to calm the nervous system and promote deep, restorative sleep.',
        modernNote:
          'Garden lettuce (Lactuca sativa) contains trace sesquiterpene lactones (lactucin and lactucopicrin) in its latex sap (lactucarium), studied for mild CNS-calming properties.',
      },
      {
        name: 'Boiled Delicacies',
        items: 'Cucumbers, radishes, and celery boiled hot or mildly pickled.',
        mechanism:
          'Reversing typical Western culinary habits, the hot boil or very mild pickle renders their fibrous structures gentle on the digestive tract.',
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
      'Excluded because heavy animal flesh and fats overload the digestive organs, slow visceral transit time, leave inflammatory waste products in the system, and divert oxygenated blood away from active neuromuscular tissue.',
    modernBiochemistry:
      'High-fat red meats delay gastric emptying and increase post-prandial lipemia; shifting protein toward lean marine fish provides omega-3 EPA/DHA and complete amino acids with lighter gastric demand.',
  },
  {
    id: 'fluid-milk',
    title: 'Fluid Milk (General Regimen)',
    tag: 'CONTEXTUAL EXCLUSION',
    severity: 'Mucosa & Transit Slowdown',
    historicalRationale:
      'Excluded from the general maintenance diet due to its tendency to overload the digestive organs, slow visceral transit time, and leave inflammatory waste products in the system—except as a targeted, temporary tissue-building intervention in severe Leanness Correction (where tolerated).',
    modernBiochemistry:
      'Adult lactase non-persistence is historically widespread across East Asia, making fluid dairy a common trigger for fermentation and bloating unless specifically tolerated.',
  },
  {
    id: 'tea-milk',
    title: 'Tea + Milk Chemical Incompatibility',
    tag: 'PROHIBITED COMBINATION',
    severity: 'Gastric Irritant',
    historicalRationale:
      'Combining tea with milk is strictly prohibited. When tannic acid in tea interacts with the casein protein in milk, it forms a tough, leather-like chemical compound that severely irritates the stomach lining and impairs nutrient absorption.',
    modernBiochemistry:
      'Tea polyphenols (catechins such as EGCG and tannins) bind directly to milk casein micelles via hydrophobic and hydrogen bonding, altering polyphenol release kinetics—keeping weak green tea plain preserves crisp unbuffered catechin activity.',
  },
  {
    id: 'refined-sugar',
    title: 'Refined Sugar & Sweet Syrups',
    tag: 'ZERO TOLERANCE',
    severity: 'Glycemic Instability',
    historicalRationale:
      'Refined sugar is excluded because it masks the natural flavor profile of whole foods and disturbs blood glucose balance. Weak green tea is consistently consumed plain.',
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
    breakfast: ['Fresh seasonal fruit', 'Small bowl of steamed rice', 'A modest portion of cooked fresh fish', 'A bowl of weak green tea'],
    luncheon: ['Light intake consisting of fresh fruit alone (or with a small quantity of rice), or light fresh vegetables'],
    dinner: [
      'Steamed rice paired with fresh fish',
      '2 to 3 vegetables: raw tomatoes, raw onions, carrots, boiled cucumbers, celery, raw lettuce, raw turnip, or raw cabbage/spinach',
      'Ending with plain green tea',
    ],
  },
  winter: {
    breakfast: [
      'Steamed rice with dried or fresh fish',
      '1 to 2 hard-boiled eggs',
      'Toasted or browned rice cakes',
      'Stewed or dried fruit',
      'Hot weak green tea',
    ],
    luncheon: ['Browned rice cakes or boiled rice', 'Stewed dried fruit', 'Green tea'],
    dinner: [
      'Generous portion of boiled rice',
      'Fish',
      'Hard-boiled eggs',
      'Stewed dried fruit',
      'Additional rice cakes',
      'Hot green tea',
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
        label: 'Dinner & Night-time Sedatives',
        shortLabel: 'NIGHT-TIME SEDATIVES',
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
        label: 'Meal 2 of 2 (Night-time Sedatives + Oil)',
        shortLabel: 'NIGHT-TIME SEDATIVES',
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
      label: dinnerIsSedative ? 'Dinner & Night-time Sedatives' : 'Dinner',
      shortLabel: dinnerIsSedative ? 'NIGHT-TIME SEDATIVES' : 'DINNER',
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
    leanness: 'At least 10 hours',
    obesity: 'Not more than 5 or 6 hours',
  },
  {
    variable: 'Meal Frequency',
    leanness: 'Structured 2 meals per day',
    obesity: 'Gradual reduction of daily intake volume',
  },
  {
    variable: 'Primary Foods',
    leanness: 'Rice, milk, eggs, masticated nuts, olive oil (1 oz 3–4×/day; not cottonseed)',
    obesity: 'Dried fish, raw/boiled green vegetables, dried fruits',
  },
  {
    variable: 'Excluded Foods',
    leanness: 'Land-animal meats',
    obesity: 'Starches (rice, peas), fats, oils, sugar, eggs, meat',
  },
  {
    variable: 'Bathing Protocol',
    leanness: 'Warm soak followed by mild, brief cool rinse',
    obesity: 'Near-boiling soak, then a cold rinse or shower; winter ice-breaking baths',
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
      { id: 'p1-1', text: 'Practice morning and evening deep abdominal breathing for 10–15 minutes upon waking and before retiring. The lowest abdominal wall extends outward prominently on inhalation and contracts firmly toward the spine on exhalation.' },
      { id: 'p1-2', text: 'Increase daily fluid intake to 1 gallon of pure spring or distilled water; eliminate ice-cold beverages and fruit syrups.' },
      { id: 'p1-3', text: 'Light hand-edge strikes: strike the outer edge of the hand and little finger against wooden chair arms or desks using light, springy recoil blows, 3 to 4 times daily. Stop if the edge bruises or a joint complains.' },
      { id: 'p1-4', text: 'Transition breakfast to consist exclusively of fresh fruit, steamed rice, cooked fresh fish, and plain weak green tea.' },
    ],
  },
  {
    id: 'phase-2',
    phaseLabel: 'PHASE 02',
    weeks: 'Weeks 3–4',
    title: 'Nutritional Re-Architecturing',
    themeColor: 'fire',
    tasks: [
      { id: 'p2-1', text: 'Eliminate land-animal meats, fluid milk mixed with tea, and refined sugars.' },
      { id: 'p2-2', text: 'Transition lunch and dinner to the Rice-and-Fish framework, incorporating raw onions, raw tomatoes, and evening lettuce as a sedative.' },
      { id: 'p2-3', text: 'Implement the dual-action bath protocol: bathers remain immersed in near-boiling water for approximately twenty minutes, followed immediately by a cold rinse or shower to tone the vascular system.' },
    ],
  },
  {
    id: 'phase-3',
    phaseLabel: 'PHASE 03',
    weeks: 'Weeks 5–6',
    title: 'Physical Resistance & Environmental Integration',
    themeColor: 'amber',
    tasks: [
      { id: 'p3-1', text: 'Introduce daily resistant exercises ("The Struggle", wrist-to-wrist, back-to-back, leg resistance, spine-clasp) with a practice partner or through self-resisting tension movements.' },
      { id: 'p3-2', text: 'Open bedroom windows to establish full night-air ventilation; wear loose-fitting attire to promote skin aeration.' },
      { id: 'p3-3', text: 'Adjust sleep to the composition goal: at least 10 hours for leanness, not more than 5 or 6 hours for obesity reduction, and 7 or 8 hours for ordinary maintenance.' },
    ],
  },
  {
    id: 'phase-4',
    phaseLabel: 'PHASE 04',
    weeks: 'Week 7+',
    title: 'Advanced Mastery & Systemic Maintenance',
    themeColor: 'dual',
    tasks: [
      { id: 'p4-1', text: 'Fully adopt seasonal menu schedules (Summer vs. Winter adjustments).' },
      { id: 'p4-2', text: 'Practice agility, safe falling, and rapid rising drills (mule kicks, pole catching, side-rolling).' },
      { id: 'p4-3', text: 'Maintain complete emotional composure and mental temperance under all physical and environmental stresses.' },
    ],
  },
];

export const MOVEMENT_MATRIX: MovementProtocol[] = [
  {
    id: 'deep-breathing',
    number: 1,
    name: 'Deep Abdominal Breathing Protocol',
    category: 'solo',
    focus: 'The lowest abdominal wall extends outward prominently on inhalation and contracts firmly toward the spine on exhalation.',
    setup: 'Stand erect in open outdoor air or before an open window with feet shoulder-width apart. Draw the breath for 10 to 15 minutes, morning and evening.',
    execution:
      'Draw air deep into the lungs for 10 to 15 minutes, forcing the lowest abdominal wall to extend outward prominently on inhalation and contract firmly toward the spine on exhalation. Rest and repeat morning and evening.',
    alone: {
      flow: 'Already a one-person drill. Stand at an open window with the feet shoulder-width apart. The breath itself is drawn for 10 to 15 minutes, morning and evening, the lowest abdominal wall extending outward prominently on inhalation and contracting firmly toward the spine on exhalation. Let the belly drive one breath out for five counts while the ribs stay quiet, then let the ribs widen while the belly yields. Stop if the heart pounds violently.',
      implements: [
        { name: 'Two limbs', how: 'Hands rest on the lower ribs. The lowest abdominal wall extends outward prominently on inhalation, and the hands resist it lightly; on exhalation it contracts firmly toward the spine, and the hands follow without collapsing the chest.' },
        { name: 'Doorway', how: 'Stand in the frame with the feet shoulder-width apart, fingertips on both jambs. The lowest abdominal wall extends outward prominently on inhalation and contracts firmly toward the spine on exhalation, and the chest opens into the doorway without the neck reaching.' },
      ],
    },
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
      'Both contestants push forcefully chest-to-chest, attempting to drive the opponent backward from a center line across a designated goal line. Maintain tense muscle engagement without overtaxing the heart. Stop if you pant or the heart races.',
    alone: {
      flow: 'The chest and the arms trade the role of the missing partner, feet as far back and wide apart as possible. For five slow counts the chest drives forward while the arms hold it back at equal force. For the next five the arms win a few centimetres and the chest yields without going slack. Then they trade again. The lowest abdominal wall extends outward prominently on inhalation and contracts firmly toward the spine on exhalation. Stop if you pant or the heart races.',
      implements: [
        { name: 'Wall corner', how: 'Face the corner, feet as far back and wide apart as possible, forearms on both walls. Press the chest toward the corner while the arms push the walls away. Alternate which side wins.' },
        { name: 'Doorway', how: 'Hands on both jambs at shoulder height, feet as far back and wide apart as possible, body slanted back. Lean through the frame, then let the arms push you back to the start. Elbows stay soft.' },
        { name: 'Rubber band', how: 'Loop a light band across the upper back and hold the ends in front. Press the chest through the band while the hands pull backward. Swap the emphasis every five counts. Do not let a band snap toward the face.' },
        { name: 'Wooden stick', how: 'Hold a short stick upright against the sternum. The hands push the stick away while the chest pushes into it. Trade which one advances.' },
      ],
    },
  },
  {
    id: 'wrist-arm-resistance',
    number: 3,
    name: 'Wrist-to-Wrist & Arm Resistance Work',
    category: 'partner',
    focus: 'Forearm toughness, joint stability & bicep/tricep force',
    setup: 'Stand erect facing a partner; cross forearms at the wrists with steady muscular tension.',
    execution:
      'One partner attempts to swerve the opponent’s arms in an arc while the defender applies constant counter-resistance without stopping the movement. Repeat crossing midway to the elbow, at the elbows, at mid-bicep, and interlocking shoulders. Stop if a joint complains.',
    extraTitle: 'Self-Resistant Variation (Solo)',
    extraText:
      'Stand erect, fists tightly clenched below the waist. Force arms upward while pressing downward with equal self-applied muscular resistance; then lower arms against upward self-resistance. Stop if a joint complains.',
    alone: {
      flow: 'This is the book’s own solo form, extended to an alternating current between the two arms. One arm arcs outward while the other resists that arc at the wrist, then at the forearm, then at the elbow. After five counts they swap roles. The moving arm never goes limp and the resisting arm never stops it dead. Stop if a joint complains.',
      implements: [
        { name: 'Two limbs', how: 'Clasp your own wrists. The right arm tries to rise and sweep out while the left presses it down and in. Reverse. Repeat the same argument at the elbows and then with the arms crossed at the chest. Stop if a joint complains.' },
        { name: 'Rubber band', how: 'Hold a light band in both hands at the waist. One hand draws the band up and out while the other hand keeps the near end from following. Trade hands each arc. Stop if a joint complains.' },
        { name: 'Wooden stick', how: 'Hold the stick level. One hand tries to lift its end while the other pins its end down, then they exchange. Keep the stick from striking anything. Stop if a joint complains.' },
        { name: 'Doorway', how: 'One forearm braces the jamb while the free arm sweeps across the body against that fixed pressure. Step to the other jamb and swap arms. Stop if a joint complains.' },
      ],
    },
  },
  {
    id: 'back-to-back-lift',
    number: 4,
    name: 'Back-to-Back Lift',
    category: 'partner',
    focus: 'Spinal erector development & posterior trunk leverage',
    setup: 'Stand back-to-back with a partner, arms extended horizontally at the sides, fingers tightly interlaced with backs of hands opposing.',
    execution:
      'One practitioner bends forward at the hips, leveraging the partner off the floor and holding them suspended for 10 to 60 seconds. Alternate turns to strengthen back muscles and spinal column leverage. Stop if the low back pinches.',
    alone: {
      flow: 'You cannot lift a second person alone, so the stick or the doorframe takes their weight and your two arms argue over it. Hinge forward for five counts while the hands try to keep the stick from rising, then return tall for five counts while the back resists the hands pulling you down. The neck stays long. Stop if the low back pinches.',
      implements: [
        { name: 'Two limbs', how: 'Clasp your hands behind the waist. One elbow draws back while the other elbow resists, then they swap, and only then hinge a little at the hips. Stop if the low back pinches.' },
        { name: 'Wooden stick', how: 'Rest a broom handle across the shoulders, hands wider than the shoulders. Hinge forward as if lifting, while each hand in turn tries to press its end of the stick down. Stop if the low back pinches.' },
        { name: 'Doorway', how: 'Hold both jambs behind you. Lean the chest forward through the frame while the hands hold you. Come back upright against that hold. Do not hang from the neck. Stop if the low back pinches.' },
        { name: 'Wall corner', how: 'Shoulder blades touch the walls, feet a step forward. Press the back into the corner while the hands, clasped at the waist, pull forward. Alternate which shoulder presses harder. Stop if the low back pinches.' },
      ],
    },
  },
  {
    id: 'seated-leg-resistance',
    number: 5,
    name: 'Seated Leg Resistance Protocols',
    category: 'partner',
    focus: 'Quadricep, hamstring, and hip adductor/abductor power',
    setup: 'Both practitioners sit on the floor facing each other, trunks erect, palms braced firmly on the ground behind them for arm support.',
    execution:
      'Press the flat of the right foot against the flat of the opponent’s left foot, raising engaged feet high while applying maximum force to drive the opponent backward. Repeat with inside ankle-to-ankle, mid-shin, and knee-to-knee contact. Stop if a joint complains.',
    alone: {
      flow: 'Sit as the book describes, but set one foot against the other, or one foot against the wall. For five counts the right leg drives and the left yields only a little. For five counts they reverse. Run the same trade at the soles, then the inner ankles, then the shins, then the knees. Hands stay on the floor behind you. Do not bounce. Stop if a joint complains.',
      implements: [
        { name: 'Two limbs', how: 'Soles together, or the sole of one foot against the inner ankle of the other. Lift both and let them push. Swap which leg is trying to topple you. Stop if a joint complains.' },
        { name: 'Wall corner', how: 'Sit facing the wall, one foot flat on it. The other foot presses that ankle or shin. Trade feet. The wall is the partner who does not move. Stop if a joint complains.' },
        { name: 'Rubber band', how: 'A light band around both thighs, just above the knees. Press the knees out against it, then let one knee yield inward while the other keeps pressing. Swap. Stop if a joint complains.' },
        { name: 'Doorway', how: 'Sit in the doorway with the outer knees near the jambs. Press the knees outward into the frame, then ease one side and load the other. Stop if a joint complains.' },
      ],
    },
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
      'Training limit: no neck compression, no partner drill without a cooperative partner, and hand-edge strikes stay light. Stop if the edge bruises or a joint complains.',
    alone: {
      name: 'Chest opening and upper-back extension',
      focus: 'Spine extension and chest opening, neck unloaded',
      flow: 'The chin-press and the throat counter are not practised alone. What you can train is the chest opening and the upper-back extension, with the neck unloaded. Open for five counts, return to tall standing for five, and let the two arms alternate which jamb they load. Stop if the neck, jaw, or low back complains.',
      implements: [
        { name: 'Doorway', how: 'Hands on the jambs at shoulder height, or lower, behind the line of the shoulders. Gently open the chest into the frame. The chin stays tucked enough that the throat is slack, never pressed.' },
        { name: 'Wall corner', how: 'Shoulder blades on a padded corner, hands on the hips. A small backward opening of the chest only. The head does not hang back onto the wall.' },
        { name: 'Rubber band', how: 'A light band across the upper back, ends in the hands in front. Open the chest while the hands resist. No band around the neck.' },
        { name: 'Two limbs', how: 'Clasp the hands at the chest and draw the elbows back in turn, one elbow leading while the other holds the clasp from collapsing. This replaces the waist clasp. It does not replace a throat hold.' },
      ],
    },
  },
  {
    id: 'pole-tensioning-agility',
    number: 7,
    name: 'Pole Tensioning & Agility Drills',
    category: 'agility',
    focus: 'Grip density, forearm power, dynamic balance & safe falling',
    setup: 'Two practitioners grasp a short, stout bamboo pole held horizontally between them.',
    execution:
      'Engage in mutual pulling, pushing, and twisting contests to build grip density and bodily equilibrium. Stop if a joint complains.',
    extraTitle: 'Solo Agility & Safe-Falling Drills',
    extraText:
      'Hop on one leg while delivering backward mule-kicks; practice cat-like forward bounds; fall safely onto the sides (never landing flat on the back) followed by lightning-fast recovery springs to the feet. Stop if a joint complains.',
    alone: {
      flow: 'The stick is already the partner. One hand pushes along the shaft while the other pulls, for five counts, then they swap. Add a slow twist in each direction. Falls stay as Hancock has them: onto the side, never flat on the back, then straight up. A band or a doorway only changes the handle, not the rule. Stop if a joint complains.',
      implements: [
        { name: 'Wooden stick', how: 'A short broom handle or dowel, held level. Push, pull, and twist with the hands in opposition. Keep it clear of the face and of glass. Stop if a joint complains.' },
        { name: 'Two limbs', how: 'No stick yet: clasp the hands and try to pull them apart while they refuse, then let one hand rise as the other holds the clasp down. Trade. Stop if a joint complains.' },
        { name: 'Rubber band', how: 'Stand on a light band and pull upward with one hand while the other hand stops the band at the hip. Swap hands. Do not aim the band at the eyes. Stop if a joint complains.' },
        { name: 'Doorway', how: 'One hand high on a jamb, one hand low. Twist as if turning a pole. Then change sides. Use the open floor beside the frame for the side-fall and the rise, not the threshold. Stop if a joint complains.' },
      ],
    },
  },
];
