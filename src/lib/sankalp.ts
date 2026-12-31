// Fills the {slots} of the full sankalp: the family's own details and the day's
// panchang, in the forms the Sanskrit sentence needs. Pure; no imports at runtime.

import type { DayTithi, PanchangDay, VidhiMantra } from './types';

export const SANKALP_SLOTS = ['region', 'place', 'samvat', 'month', 'paksha', 'tithi', 'weekday', 'gotra', 'name'] as const;
export type SankalpSlot = (typeof SANKALP_SLOTS)[number];
/** Devanagari for the mantra, Roman for its transliteration. */
export type SlotValue = { deva: string; roman: string };
export type SankalpValues = Partial<Record<SankalpSlot, SlotValue>>;

const SLOT = /\{(region|place|samvat|month|paksha|tithi|weekday|gotra|name)\}/;

export function hasSankalpSlots(m: Pick<VidhiMantra, 'text'>): boolean {
  return SLOT.test(m.text);
}

/** "a {name} b" → ["a ", {slot: 'name'}, " b"]. */
export function splitSlots(text: string): (string | { slot: SankalpSlot })[] {
  return text
    .split(new RegExp(SLOT, 'g'))
    .map((part, i) => (i % 2 ? { slot: part as SankalpSlot } : part))
    .filter((p) => p !== '');
}

/** Lunar months from Chaitra: the API's English name and the Sanskrit one. */
const MONTHS: [string, string][] = [
  ['Chaitra', 'चैत्र'],
  ['Vaishakha', 'वैशाख'],
  ['Jyeshtha', 'ज्येष्ठ'],
  ['Ashadha', 'आषाढ'],
  ['Shravana', 'श्रावण'],
  ['Bhadrapada', 'भाद्रपद'],
  ['Ashwin', 'आश्विन'],
  ['Kartika', 'कार्तिक'],
  ['Margashirsha', 'मार्गशीर्ष'],
  ['Pausha', 'पौष'],
  ['Magha', 'माघ'],
  ['Phalguna', 'फाल्गुन'],
];

/**
 * The month to say. The API names amanta months (Gujarat, Maharashtra, South India);
 * in the North Indian purnimanta count the krishna paksha already belongs to the next
 * month. An adhik (extra) month keeps its name in both.
 */
export function sankalpMonth(amantaEn: string, tithi: number, calendar: 'purnimanta' | 'amanta'): SlotValue | null {
  const adhik = /^Adhik\s+/i.test(amantaEn);
  let i = MONTHS.findIndex(([en]) => en === amantaEn.replace(/^Adhik\s+/i, ''));
  if (i < 0) return null;
  if (calendar === 'purnimanta' && tithi > 15 && !adhik) i = (i + 1) % 12;
  const [en, sa] = MONTHS[i];
  return adhik ? { deva: `अधिक ${sa}`, roman: `Adhik ${en}` } : { deva: sa, roman: en };
}

/** Tithi names in the locative ("on the eighth"), as said before “तिथौ”. */
const TITHI_LOCATIVE: SlotValue[] = (
  [
    ['प्रतिपदायां', 'pratipadāyāṃ'],
    ['द्वितीयायां', 'dvitīyāyāṃ'],
    ['तृतीयायां', 'tṛtīyāyāṃ'],
    ['चतुर्थ्यां', 'caturthyāṃ'],
    ['पञ्चम्यां', 'pañcamyāṃ'],
    ['षष्ठ्यां', 'ṣaṣṭhyāṃ'],
    ['सप्तम्यां', 'saptamyāṃ'],
    ['अष्टम्यां', 'aṣṭamyāṃ'],
    ['नवम्यां', 'navamyāṃ'],
    ['दशम्यां', 'daśamyāṃ'],
    ['एकादश्यां', 'ekādaśyāṃ'],
    ['द्वादश्यां', 'dvādaśyāṃ'],
    ['त्रयोदश्यां', 'trayodaśyāṃ'],
    ['चतुर्दश्यां', 'caturdaśyāṃ'],
    ['पूर्णिमायां', 'pūrṇimāyāṃ'],
  ] as const
).map(([deva, roman]) => ({ deva, roman }));

export function sankalpTithi(tithi: number): SlotValue {
  return tithi === 30 ? { deva: 'अमावस्यायां', roman: 'amāvasyāyāṃ' } : TITHI_LOCATIVE[(tithi - 1) % 15];
}

export function sankalpPaksha(tithi: number): SlotValue {
  return tithi > 15 ? { deva: 'कृष्ण', roman: 'kṛṣṇa' } : { deva: 'शुक्ल', roman: 'śukla' };
}

/** Sunday first; said before “वासरे”. */
const WEEKDAYS: SlotValue[] = (
  [
    ['रवि', 'ravi'],
    ['सोम', 'soma'],
    ['मङ्गल', 'maṅgala'],
    ['बुध', 'budha'],
    ['गुरु', 'guru'],
    ['शुक्र', 'śukra'],
    ['शनि', 'śani'],
  ] as const
).map(([deva, roman]) => ({ deva, roman }));

export function sankalpWeekday(dateKey: string): SlotValue {
  return WEEKDAYS[new Date(`${dateKey}T00:00:00Z`).getUTCDay()];
}

/** Tithis one can hold the puja in: a tithi that ends before sunrise belongs to the day before. */
export function tithisOfDay(day: Pick<PanchangDay, 'sunrise' | 'tithis'>): DayTithi[] {
  return (day.tithis ?? []).filter((x) => x.end > day.sunrise);
}

/** The tithi running now when the puja is today, else the one at sunrise. */
export function defaultTithi(day: Pick<PanchangDay, 'sunrise' | 'tithi' | 'tithis'>, now: string | null): number {
  const running = now ? tithisOfDay(day).find((x) => x.start <= now && now < x.end) : undefined;
  return running?.tithi ?? day.tithi;
}

/** True when `tithi` is after the new moon that falls on this day, so the next day's month applies. */
export function isAfterNewMoon(day: Pick<PanchangDay, 'tithi'>, tithi: number): boolean {
  return tithi < day.tithi;
}

/** “गोत्रोत्पन्नः” and “लेता/लेती” for the person taking the sankalp; both forms stay until they say. */
export function forGender(text: string, who: 'male' | 'female' | null): string {
  if (!who) return text;
  const f = who === 'female';
  return text
    .replace('गोत्रोत्पन्नः', f ? 'गोत्रोत्पन्ना' : 'गोत्रोत्पन्नः')
    .replace('gotrotpannaḥ', f ? 'gotrotpannā' : 'gotrotpannaḥ')
    .replace('लेता/लेती', f ? 'लेती' : 'लेता')
    .replace('leta/leti', f ? 'leti' : 'leta');
}
