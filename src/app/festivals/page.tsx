import type { Metadata } from 'next';
import { CloudOff } from 'lucide-react';
import { getLocale, getT } from '@/i18n/server';
import { yearDays } from '@/lib/festivals';
import { DEFAULT_PLACE, placeName, samePlace, type Place } from '@/lib/place';
import { publicMetadata } from '@/lib/seo/metadata';
import { breadcrumbSchema } from '@/lib/seo/schema';
import { cn } from '@/lib/utils';
import { JsonLd } from '@/components/seo/json-ld';
import { ToolLinks } from '@/components/tools/tool-links';
import { pujaNamesFrom } from '@/components/ritual/observance';
import { FestivalCalendar } from '@/components/ritual/festival-calendar';
import { FestivalYearPicker, parseFestivalYear } from '@/components/ritual/festival-year-picker';
import { fetchCatalog, fetchUpcoming, getPlace, todayKey } from '@/components/ritual/panchang-server';
import { PlaceControl, PlaceSync } from '@/components/ritual/place-control';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT('panchang');
  const year = todayKey().slice(0, 4);
  return publicMetadata({
    path: '/festivals',
    title: t('fhub.metaTitle', { year }),
    description: t('fhub.metaDescription'),
    imageBase: '/panchang',
  });
}

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

/** The next 12 months, or calendar year `fy`, of festivals for `place`. */
async function festivalsFor(place: Place, fy: number | null) {
  const today = todayKey(place.tz);
  return fetchUpcoming(fy ? yearDays(fy) : 366, fy ? `${fy}-01-01` : today, place, ['festival']);
}

export default async function FestivalsPage({ searchParams }: Props) {
  const query = await searchParams;
  const thisYear = Number(todayKey().slice(0, 4));
  const fy = parseFestivalYear(query.fy, thisYear);
  const requested = await getPlace();
  const [first, catalog, t, ts, locale] = await Promise.all([
    festivalsFor(requested, fy),
    fetchCatalog(),
    getT('panchang'),
    getT('seo'),
    getLocale(),
  ]);
  // The API could not answer for this place: show the default place's dates.
  let place = requested;
  let festivals = first;
  if (!festivals && !samePlace(requested, DEFAULT_PLACE)) {
    place = DEFAULT_PLACE;
    festivals = await festivalsFor(place, fy);
  }
  const placeLabel = placeName(place, locale) ?? t('place.yourLocation');

  return (
    <>
      <JsonLd
        data={breadcrumbSchema(
          [
            { name: ts('breadcrumb.home'), path: '/' },
            { name: t('fpage.hub'), path: '/festivals' },
          ],
          locale,
        )}
      />
      <PlaceSync requested={requested} />
      <section className="sandhya stars relative overflow-hidden">
        <div className="relative mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14">
          <h1
            className={cn('max-w-3xl text-4xl text-balance sm:text-5xl', locale === 'hi' ? 'leading-[1.3]' : 'leading-tight')}
          >
            {t('fhub.h1')} <span className="text-3xl">{fy ?? `${thisYear}–${String(thisYear + 1).slice(2)}`}</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg">{t('fhub.intro', { place: placeLabel })}</p>
          <PlaceControl place={place} tone="dark" className="mt-6" />
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <FestivalYearPicker
          base="/festivals"
          fy={fy}
          thisYear={thisYear}
          label={t('festivals.rangeLabel')}
          aheadLabel={t('festivals.ahead')}
          className="mb-6"
        />
        {festivals === null ? (
          <div className="flex items-start gap-3 rounded-xl border border-dashed p-5 text-muted-foreground">
            <CloudOff className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
            <p>{t('festivals.unavailable')}</p>
          </div>
        ) : festivals.length === 0 ? (
          <p className="text-muted-foreground">{t('festivals.empty')}</p>
        ) : (
          <FestivalCalendar
            key={fy ?? 'ahead'}
            items={festivals}
            pujaNames={pujaNamesFrom(catalog)}
            tz={place.tz}
            feature={!fy}
          />
        )}
        <ToolLinks current="panchang" className="mt-16" />
      </div>
    </>
  );
}
