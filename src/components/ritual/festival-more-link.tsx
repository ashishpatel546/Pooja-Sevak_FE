'use client';

import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import type { FestivalId } from '@/lib/types';
import { festivalHref } from '@/lib/festivals';
import { cn } from '@/lib/utils';
import { usePanchangText } from './use-panchang-text';

/**
 * The festival's own page, as a button people see is tappable: a light sweeps
 * across it and the arrow nudges a few times after it appears, then on hover.
 */
export function FestivalMoreLink({
  festival,
  name,
  onDark = false,
  className,
}: {
  festival: FestivalId;
  name: string;
  /** On a twilight (dark) card. */
  onDark?: boolean;
  className?: string;
}) {
  const { t } = usePanchangText();
  return (
    <Link
      href={festivalHref(festival)}
      aria-label={t('festivals.moreAria', { name })}
      className={cn(
        'festival-more group inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold ring-1 transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
        onDark
          ? 'bg-diya text-[#2a1208] ring-diya hover:bg-[#ebb253]'
          : 'bg-chandan text-sindoor ring-sindoor/35 hover:bg-primary hover:text-primary-foreground dark:bg-kumkum/15 dark:text-diya dark:ring-diya/40 dark:hover:bg-diya dark:hover:text-[#1a1208]',
        className,
      )}
    >
      <BookOpen className="size-4 shrink-0" aria-hidden="true" />
      {t('festivals.more')}
      <ArrowRight className="nudge-arrow size-4 shrink-0" aria-hidden="true" />
    </Link>
  );
}
