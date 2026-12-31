/**
 * Ready-made Hindi share pictures in public/share (1200x630 JPEG), by image
 * base path. The generated cards (og.tsx) cannot shape Devanagari, so these
 * were rendered in a browser. A page without one falls back to the English
 * card: add its picture and its path here together.
 */
const HINDI_CARDS = new Set([
  '/aarti-sangrah',
  '/kundali',
  '/kundali-milan',
  '/muhurat',
  '/panchang',
  '/rashifal',
  '/pujas/akhand-ramayan-path',
  '/pujas/annaprashan',
  '/pujas/bhoomi-pujan',
  '/pujas/chhath-puja',
  '/pujas/durga-saptashati-path',
  '/pujas/ganesh-puja',
  '/pujas/gayatri-havan',
  '/pujas/griha-pravesh',
  '/pujas/hanuman-chalisa-path',
  '/pujas/janmadivas-sanskar',
  '/pujas/kaal-sarp-dosh-nivaran',
  '/pujas/karwa-chauth-puja',
  '/pujas/lakshmi-puja',
  '/pujas/mahamrityunjay-jaap',
  '/pujas/mangal-dosh-nivaran',
  '/pujas/mundan-sanskar',
  '/pujas/namkaran-sanskar',
  '/pujas/navgraha-shanti',
  '/pujas/navratri-puja',
  '/pujas/pitru-paksha-shraddh',
  '/pujas/rudrabhishek',
  '/pujas/satyanarayan-katha',
  '/pujas/shani-shanti-puja',
  '/pujas/sundarkand-path',
  '/pujas/tripindi-shraddh',
  '/pujas/upanayan-sanskar',
  '/pujas/vahan-puja',
  '/pujas/vastu-shanti',
  '/pujas/vivah-divas-sanskar',
  '/pujas/vivah-sanskar',
  '/pujas/vyapar-udghatan-puja',
]);

export function hindiCard(imageBase: string): string | null {
  if (!imageBase) return '/share-hi.jpg';
  return HINDI_CARDS.has(imageBase) ? `/share${imageBase}.jpg` : null;
}
