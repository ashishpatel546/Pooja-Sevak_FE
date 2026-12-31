/**
 * Puja search that forgives spelling. Hindi words have many English spellings (Havan, Hawan;
 * Puja, Pooja; Shiv, Shiva), so both sides are reduced to the same simple form before comparing.
 */

/** Different words families use for the same thing. Any of them finds the others. */
const SAME_MEANING = [
  ['gayatri', 'gaytri', 'gayitri'],
  ['havan', 'yagya', 'yagna', 'yajna', 'homam', 'हवन', 'यज्ञ', 'होम'],
  ['diwali', 'deepavali', 'dipavali', 'दिवाली', 'दीवाली', 'दीपावली'],
  ['birthday', 'janmadivas', 'janamdin', 'janamdivas', 'जन्मदिन', 'जन्मदिवस'],
  ['anniversary', 'salgirah', 'varshganth', 'सालगिरह', 'वर्षगांठ'],
  ['vivah', 'shaadi', 'shadi', 'wedding', 'marriage', 'विवाह', 'शादी'],
].map((group) => group.map(simplify));

/** Words that do not tell one puja from another: "shadi ki salgirah", "gayatri puja" (a havan by name). */
const IGNORED = new Set(
  ['ki', 'ka', 'ke', 'की', 'का', 'के', 'and', 'for', 'of', 'puja', 'pooja', 'pujan', 'poojan', 'पूजा', 'पूजन'].map(simplify),
);

/** One word in its simple form: no accents, one spelling per sound, no final "a". */
function simplify(word: string): string {
  const s = word
    .normalize('NFKD')
    .replace(/[\u0300-\u036f\u093c]/g, '')
    .toLowerCase()
    // Hindi: short and long i/u, and the two nasal signs, are often mixed up.
    .replace(/ी/g, 'ि')
    .replace(/ू/g, 'ु')
    .replace(/ई/g, 'इ')
    .replace(/ऊ/g, 'उ')
    .replace(/ँ/g, 'ं')
    // English letters: one spelling per sound.
    .replace(/w/g, 'v')
    .replace(/ph/g, 'f')
    .replace(/z/g, 'j')
    .replace(/x/g, 'ks')
    .replace(/ee/g, 'i')
    .replace(/oo/g, 'u')
    .replace(/([bcdgjkst])h/g, '$1')
    .replace(/([a-z])\1/g, '$1');
  return s.length > 3 ? s.replace(/a$/, '') : s;
}

function words(text: string): string[] {
  return text
    .split(/[^\p{L}\p{M}\p{N}]+/u)
    .filter(Boolean)
    .map(simplify);
}

/** True when every word typed is found somewhere in the given texts. An empty search matches all. */
export function matchesPujaSearch(query: string, texts: (string | null | undefined)[]): boolean {
  const typed = words(query).filter((w) => !IGNORED.has(w));
  if (typed.length === 0) return true;
  const found = new Set(texts.flatMap((text) => words(text ?? '')));
  for (const group of SAME_MEANING) {
    if (group.some((w) => found.has(w))) group.forEach((w) => found.add(w));
  }
  const all = [...found];
  return typed.every((w) => all.some((f) => f.includes(w)));
}
