import { FESTIVAL_IDS, type FestivalId } from '@/lib/types';

/** /festivals/<slug>: the festival id with hyphens ('karwa_chauth' → 'karwa-chauth'). */
export function festivalSlug(id: FestivalId): string {
  return id.replace(/_/g, '-');
}

/** The festival a page slug names; only the hyphenated form is a page. */
export function festivalFromSlug(slug: string): FestivalId | null {
  if (slug.includes('_')) return null;
  const id = slug.replace(/-/g, '_');
  return (FESTIVAL_IDS as readonly string[]).includes(id) ? (id as FestivalId) : null;
}

export function festivalHref(id: FestivalId): string {
  return `/festivals/${festivalSlug(id)}`;
}

export function yearDays(y: number): number {
  return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0 ? 366 : 365;
}
