import type { MovementProtocol } from '../data/vitalityData.ts';

export const ALONE_DAY_ORDER =
  'Order for a day without a partner: a deep diaphragmatic breath at the window with the feet shoulder-width apart, the lowest abdominal wall extending outward prominently on inhalation and contracting firmly toward the spine on exhalation. The breath itself is drawn for 10 to 15 minutes, morning and evening. Let the belly drive one breath out for five counts while the ribs stay quiet. Then let the ribs widen while the belly yields. Stop if the heart pounds violently. Then the corner struggle, feet as far back and wide apart as possible. Stop if you pant or the heart races. Then the two-arm arcs. The moving arm never goes limp. The resisting arm never stops the arc dead. Then the stick hinge. Stop if the low back pinches. Then the feet against each other. Do not bounce. Then a doorway chest opening with the neck unloaded. Stop if the neck complains. Then the stick twist plus a side fall. Keep the stick clear of the face and of glass. The fall stays onto the side, never flat on the back. Then rise straight up. Stop if a joint complains. Morning about fifteen to twenty minutes. Later, twenty to thirty. After the practice, a near-boiling soak, then a cold rinse or shower. The day keeps light food, chiefly rice and vegetables, and approximately one gallon of cool, pure water every 24 hours. The legs carry the march. They are not the wellspring of stamina. Sleep follows the goal: at least 10 hours for leanness, not more than 5 or 6 hours for a short reduction, and 7 or 8 hours for ordinary maintenance. The short figure is not a standing bedtime.';

export const ALONE_DAY_LIMIT =
  'Training limit: do not press the throat or jaw. Drill 06’s chin-press and throat counter are not practised alone. Hand-edge strikes stay light. Stop if the edge bruises or a joint complains.';

export function alonePracticeText(drill: MovementProtocol): string {
  if (!drill.alone) return '';
  return [drill.alone.name, drill.alone.focus, drill.alone.flow, ...drill.alone.implements.map((tool) => `${tool.name}. ${tool.how}`)]
    .filter((part) => part)
    .join(' ');
}

/** A sentence trains the throat or jaw when it names that target and does not refuse it. */
export function sentenceTrainsThroatOrJaw(sentence: string): boolean {
  if (!/\b(throat|jaw|adam['’]s apple|chin-press)\b/i.test(sentence)) return false;
  return !/(?:\bnot\b|\bnever\b|\bdo not\b|\bdoes not\b|\bstops? if\b)/i.test(sentence);
}
