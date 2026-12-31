import { fetchDevotionalText } from '@/lib/seo/data';
import { brandCard, DEFAULT_CARD, OG_SIZE } from '@/lib/seo/og';

export const alt = 'Pooja Sevak — full text from the Aarti Sangrah';
export const size = OG_SIZE;
export const contentType = 'image/png';

// English only (see src/lib/seo/og.tsx for why the card has no Devanagari).
export default async function DevotionalTextImage({ params }: { params: Promise<{ slug: string }> }) {
  const { data: d } = await fetchDevotionalText((await params).slug);
  if (!d) return brandCard(DEFAULT_CARD);
  return brandCard({ eyebrow: 'Aarti Sangrah', title: d.title_en, subtitle: d.about_en });
}
