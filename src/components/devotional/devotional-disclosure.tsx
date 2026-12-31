import Link from 'next/link';
import { ArrowRight, BookOpen, ChevronDown } from 'lucide-react';
import { getLocale, getT } from '@/i18n/server';
import type { DevotionalText } from '@/lib/types';
import { DevotionalVerses } from './verses';

/** One aarti or path inside a puja page: closed until it is time to sing it. */
export async function DevotionalDisclosure({ text: d }: { text: DevotionalText }) {
  const [t, locale] = await Promise.all([getT('devotional'), getLocale()]);
  return (
    <details className="group/text rounded-xl border bg-chandan">
      <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 rounded-xl px-4 py-3 font-medium text-heading marker:hidden focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none sm:px-5 [&::-webkit-details-marker]:hidden">
        <BookOpen className="size-5 shrink-0 text-primary" aria-hidden="true" />
        <span className="min-w-0 flex-1">{d[`title_${locale}`]}</span>
        <ChevronDown
          className="size-5 shrink-0 text-muted-foreground transition-transform group-open/text:rotate-180 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </summary>
      <div className="border-t px-4 py-5 text-xl sm:px-5">
        <DevotionalVerses text={d} locale={locale} />
        <Link
          href={`/aarti-sangrah/${encodeURIComponent(d.slug)}`}
          className="mt-5 inline-flex min-h-11 items-center gap-1.5 text-base font-medium text-primary hover:underline"
        >
          {t('puja.open')}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </details>
  );
}
