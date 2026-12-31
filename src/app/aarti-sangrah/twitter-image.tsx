import { brandCard, OG_SIZE } from '@/lib/seo/og';

export const alt = 'Pooja Sevak — Aarti Sangrah: aartis, chalisas and stotras';
export const size = OG_SIZE;
export const contentType = 'image/png';

// English only (see src/lib/seo/og.tsx for why the card has no Devanagari).
export default function AartiSangrahImage() {
  return brandCard({
    eyebrow: 'Aarti Sangrah',
    title: 'Aartis, Chalisas and Stotras',
    subtitle: 'Ganesh, Lakshmi, Durga, Shiv, Hanuman and Gayatri aarti, Hanuman Chalisa and more. Free to read.',
  });
}
