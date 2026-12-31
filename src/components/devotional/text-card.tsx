import Link from 'next/link';
import type { Locale } from '@/i18n/config';
import type { DevotionalSummary } from '@/lib/types';

export function TextCard({ text: d, locale }: { text: DevotionalSummary; locale: Locale }) {
  return (
    <Link
      href={`/aarti-sangrah/${encodeURIComponent(d.slug)}`}
      className="group flex h-full w-full min-w-0 flex-col rounded-2xl border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-accent/30 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none sm:p-5"
    >
      <span className="font-heading text-xl text-heading group-hover:text-primary">{d[`title_${locale}`]}</span>
      <span className="mt-1 text-sm text-muted-foreground">{d[`about_${locale}`]}</span>
    </Link>
  );
}
