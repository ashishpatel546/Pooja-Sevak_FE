'use client';

import { Check } from 'lucide-react';
import { useLocale, useT } from '@/i18n';
import type { SamagriItem } from '@/lib/types';
import { standardSamagri } from '@/lib/samagri';

/** Our standard list for a puja: what every puja needs, then this puja's own items. */
export function StandardSamagri({ items, dictionary }: { items: string[]; dictionary?: SamagriItem[] | null }) {
  const t = useT('samagri');
  const { locale } = useLocale();
  const { common, puja } = standardSamagri(items, dictionary, locale);
  const groups = [
    { title: t('viewer.forPuja'), names: puja },
    { title: t('viewer.common'), names: common },
  ].filter((g) => g.names.length > 0);
  return (
    <div className="grid gap-5">
      {groups.map((g) => (
        <div key={g.title}>
          {groups.length > 1 && <h3 className="text-base font-medium text-heading">{g.title}</h3>}
          <ul className="mt-2 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
            {g.names.map((name) => (
              <li key={name} className="flex items-start gap-2.5">
                <Check className="mt-1 size-4 shrink-0 text-tulsi" aria-hidden="true" />
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
