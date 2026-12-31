'use client';

import { useMemo, useState } from 'react';
import { Search, SearchX, X } from 'lucide-react';
import { useLocale, useT } from '@/i18n';
import { matchesPujaSearch } from '@/lib/puja-search';
import type { DevotionalKind, DevotionalSummary } from '@/lib/types';
import { cn } from '@/lib/utils';
import { EmptyState } from '@/components/common/empty-state';
import { TextCard } from '@/components/devotional/text-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const KINDS: DevotionalKind[] = ['aarti', 'chalisa', 'path'];

export function SangrahList({ texts }: { texts: DevotionalSummary[] }) {
  const t = useT('devotional');
  const { locale } = useLocale();
  const [q, setQ] = useState('');
  const [kind, setKind] = useState<DevotionalKind | null>(null);

  const found = useMemo(
    () =>
      texts.filter(
        (d) =>
          (!kind || d.kind === kind) &&
          matchesPujaSearch(q, [d.title_hi, d.title_en, d.deity_hi, d.deity_en, d.slug]),
      ),
    [texts, q, kind],
  );

  return (
    <>
      <div className="mb-8 grid gap-4">
        <div className="relative max-w-md">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <label htmlFor="text-search" className="sr-only">
            {t('searchLabel')}
          </label>
          <Input
            id="text-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="pr-10 pl-9"
          />
          {q && (
            <button
              type="button"
              onClick={() => setQ('')}
              aria-label={t('clearSearch')}
              className="absolute top-1/2 right-1 grid size-9 -translate-y-1/2 place-items-center rounded-md text-muted-foreground hover:text-foreground"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>
        <div role="group" aria-label={t('filterLabel')} className="flex flex-wrap gap-2">
          {[null, ...KINDS].map((k) => (
            <button
              key={k ?? 'all'}
              type="button"
              aria-pressed={kind === k}
              onClick={() => setKind(k)}
              className={cn(
                'inline-flex h-11 items-center rounded-full border px-4 text-sm font-medium whitespace-nowrap transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
                kind === k
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'bg-card hover:border-primary/40 hover:bg-accent/40',
              )}
            >
              {t(`kind.${k ?? 'all'}`)}
            </button>
          ))}
        </div>
      </div>

      {found.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title={t('noMatch', { q: q.trim() })}
          action={
            <Button
              variant="outline"
              onClick={() => {
                setQ('');
                setKind(null);
              }}
            >
              {t('showAll')}
            </Button>
          }
        >
          {t('noMatchHint')}
        </EmptyState>
      ) : (
        <div className="grid gap-10">
          {KINDS.map((k) => {
            const list = found.filter((d) => d.kind === k);
            if (list.length === 0) return null;
            return (
              <section key={k} aria-labelledby={`kind-${k}`}>
                <h2 id={`kind-${k}`} className="text-2xl sm:text-3xl">
                  {t(`kind.${k}`)}
                </h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((d) => (
                    <li key={d.slug} className="flex min-w-0">
                      <TextCard text={d} locale={locale} />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      )}
    </>
  );
}
