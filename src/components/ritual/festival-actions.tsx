'use client';

import Link from 'next/link';
import { BellPlus, CalendarCheck } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { dateKeyIn } from '@/lib/format';
import { observanceBookingDay, pujaHrefFor } from '@/lib/booking-date';
import type { Observance } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { occasionOf, pujaName, remindHref, remindKeyOf, signedInHref, type PujaNames } from './observance';
import { useWhen } from './sacred-days';
import { usePanchangText } from './use-panchang-text';

/** "In 12 days" (or "Ongoing") for a festival, in the visitor's clock. */
export function FestivalWhen({ o, tz }: { o: Observance; tz: string }) {
  const when = useWhen(tz)(o);
  return (
    <span className="font-semibold text-diya" suppressHydrationWarning>
      {when.relative}
    </span>
  );
}

/** "Ashwin Krishna Amavasya": the festival's lunar date. */
export function FestivalLunarLine({ o }: { o: Observance }) {
  const { lunarLine } = usePanchangText();
  const line = lunarLine(o);
  return line ? <p className="mt-1 text-[#f4e6d4]/80">{line}</p> : null;
}

/** Book its first puja and set a reminder (when one notifies). */
export function FestivalActions({ o, tz, pujaNames }: { o: Observance; tz: string; pujaNames?: PujaNames }) {
  const { t, typeName, locale, text } = usePanchangText();
  const { user } = useAuth();
  const remindKey = remindKeyOf(o);
  const slug = o.suggested_puja_slugs[0];
  const name = text(o, 'name');
  const day = observanceBookingDay(o, dateKeyIn(tz));

  return (
    <div className="flex flex-wrap gap-3">
        {slug && (
          <Button
            size="lg"
            className="bg-diya text-[#2a1208] hover:bg-[#ebb253]"
            render={<Link href={pujaHrefFor(slug, day, occasionOf(o))} />}
            nativeButton={false}
          >
            <CalendarCheck aria-hidden="true" />
            {pujaName(slug, pujaNames, locale)}
          </Button>
        )}
        {remindKey && (
          <Button
            size="lg"
            variant="outline"
            className="border-[#fbe3b6]/40 bg-transparent text-[#fbe3b6] hover:bg-white/10 hover:text-[#fbe3b6]"
            render={<Link href={signedInHref(remindHref(remindKey), !!user)} />}
            nativeButton={false}
            aria-label={
              remindKey === 'festival'
                ? t('festivals.remindAria', { name })
                : t('list.remindAria', { name: typeName(remindKey) })
            }
          >
            <BellPlus aria-hidden="true" />
            {t('list.remind')}
          </Button>
        )}
    </div>
  );
}
