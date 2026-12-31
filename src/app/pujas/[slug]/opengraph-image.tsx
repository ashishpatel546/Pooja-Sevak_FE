import { fetchPujaBySlug } from '@/lib/seo/data';
import { brandCard, DEFAULT_CARD, OG_SIZE } from '@/lib/seo/og';

export const alt = 'Pooja Sevak — step-by-step vidhi and mantras of this puja';
export const size = OG_SIZE;
export const contentType = 'image/png';

// English name only (see src/lib/seo/og.tsx for why the card has no Devanagari).
export default async function PujaOpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { data: puja } = await fetchPujaBySlug(slug);
  if (!puja) return brandCard(DEFAULT_CARD);
  return brandCard({
    eyebrow: 'Puja vidhi and mantras',
    title: puja.name,
    subtitle: 'Every step, every mantra and its meaning, in simple Hindi. Free to read.',
  });
}
