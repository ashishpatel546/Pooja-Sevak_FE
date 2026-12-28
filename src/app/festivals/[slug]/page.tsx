import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CloudOff, Moon, Sparkles, Sunrise, Sunset } from 'lucide-react';
import { getLocale, getT } from '@/i18n/server';
import type { Locale } from '@/i18n/config';
import { festivalFromSlug, festivalHref } from '@/lib/festivals';
import { placeName, type Place } from '@/lib/place';
import { publicMetadata, excerpt } from '@/lib/seo/metadata';
import { breadcrumbSchema } from '@/lib/seo/schema';
import type { FestivalMuhurat, Observance, PanchangDay } from '@/lib/types';
import { cn } from '@/lib/utils';
import { JsonLd } from '@/components/seo/json-ld';
import { ShareButtons } from '@/components/share/share-buttons';
import { ToolLinks } from '@/components/tools/tool-links';
import { localized, pujaName, pujaNamesFrom, type PujaNames } from '@/components/ritual/observance';
import { ObservanceIcon } from '@/components/ritual/observance-icon';
import { fetchCatalog, fetchUpcoming, loadFestival } from '@/components/ritual/panchang-server';
import { PlaceControl, PlaceSync } from '@/components/ritual/place-control';
import { FestivalActions, FestivalLunarLine, FestivalWhen } from '@/components/ritual/festival-actions';
import { observanceBookingDay, pujaHrefFor } from '@/lib/booking-date';
import { DEFAULT_PLACE } from '@/lib/place';
import { yearDays } from '@/lib/festivals';
import { festivalStory, type FestivalStory } from '@/lib/festival-stories';

type Props = { params: Promise<{ slug: string }> };

const INTL: Record<Locale, string> = { hi: 'hi-IN', en: 'en-IN' };

function dateLong(key: string, locale: Locale) {
  return new Intl.DateTimeFormat(INTL[locale], {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${key}T00:00:00Z`));
}

function dateShort(key: string, locale: Locale) {
  return new Intl.DateTimeFormat(INTL[locale], { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(
    new Date(`${key}T00:00:00Z`),
  );
}

/** "6:12 pm", with the date too when the instant is not on `onDay` in `tz`. */
function timeAt(iso: string, tz: string, locale: Locale, onDay: string) {
  const at = new Date(iso);
  const key = new Intl.DateTimeFormat('en-CA', { timeZone: tz }).format(at);
  const time = new Intl.DateTimeFormat(INTL[locale], { hour: 'numeric', minute: '2-digit', timeZone: tz }).format(at);
  return key === onDay ? time : `${dateShort(key, locale)}, ${time}`;
}

/** The festival as computed for Lucknow this year and next: for metadata, which must not vary by visitor. */
async function canonical(slug: string) {
  const id = festivalFromSlug(slug);
  if (!id) return null;
  const year = new Date().getUTCFullYear();
  const lists = await Promise.all(
    [year, year + 1].map((y) => fetchUpcoming(yearDays(y), `${y}-01-01`, DEFAULT_PLACE, ['festival'])),
  );
  const today = new Date().toISOString().slice(0, 10);
  const all = lists.flatMap((l) => l ?? []).filter((o) => o.festival === id);
  return { id, o: all.find((o) => (o.end_date ?? o.date) >= today) ?? all[0] ?? null };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const found = await canonical(slug);
  if (!found) return {};
  const [t, locale] = await Promise.all([getT('panchang'), getLocale()]);
  const o = found.o;
  const name = o ? localized(o, 'name', locale) : slug;
  const year = o ? o.date.slice(0, 4) : '';
  return publicMetadata({
    path: festivalHref(found.id),
    title: t('fpage.metaTitle', { name, year }),
    description:
      (o && t('fpage.metaDescription', { name, year, date: dateLong(o.date, locale) })) ||
      excerpt(o ? localized(o, 'description', locale) : '') ||
      '',
    imageBase: '/panchang',
  });
}

function Muhurat({
  m,
  day,
  tz,
  locale,
  label,
}: {
  m: FestivalMuhurat;
  day: string;
  tz: string;
  locale: Locale;
  label: string;
}) {
  const start = timeAt(m.start, tz, locale, day);
  const end = timeAt(m.end, tz, locale, day);
  return (
    <div className="rounded-2xl border border-diya/40 bg-chandan/60 p-5 dark:bg-card">
      <p className="text-sm font-semibold text-sindoor">{label}</p>
      <p className="mt-1 font-heading text-3xl text-heading tabular-nums">
        {m.start === m.end ? start : `${start} – ${end}`}
      </p>
    </div>
  );
}

function Timings({
  o,
  day,
  place,
  locale,
  t,
}: {
  o: Observance;
  day: PanchangDay | null;
  place: Place;
  locale: Locale;
  t: Awaited<ReturnType<typeof getT<'panchang'>>>;
}) {
  const tz = place.tz;
  const tithi = day?.tithis?.find((x) => x.tithi === o.tithi);
  const rows: { icon: React.ReactNode; label: string; value: string }[] = [];
  if (tithi) {
    rows.push({
      icon: <Moon className="size-5" aria-hidden="true" />,
      label: t('fpage.tithi'),
      value: `${locale === 'hi' ? tithi.name_hi : tithi.name_en}: ${t('fpage.range', {
        start: timeAt(tithi.start, tz, locale, o.date),
        end: timeAt(tithi.end, tz, locale, o.date),
      })}`,
    });
  }
  if (day) {
    rows.push(
      {
        icon: <Sunrise className="size-5" aria-hidden="true" />,
        label: t('fpage.sunrise'),
        value: timeAt(day.sunrise, tz, locale, o.date),
      },
      {
        icon: <Sunset className="size-5" aria-hidden="true" />,
        label: t('fpage.sunset'),
        value: timeAt(day.sunset, tz, locale, o.date),
      },
      {
        icon: <Sparkles className="size-5" aria-hidden="true" />,
        label: t('fpage.nakshatra'),
        value: locale === 'hi' ? day.nakshatra_hi : day.nakshatra_en,
      },
    );
  }
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,22rem)_1fr] lg:items-start">
      {o.muhurat ? (
        <Muhurat m={o.muhurat} day={o.date} tz={tz} locale={locale} label={t(`fpage.muhurat.${o.muhurat.kind}`)} />
      ) : (
        <div className="rounded-2xl border border-dashed p-5 text-muted-foreground">{t(o.tithi ? 'fpage.wholeDay' : 'fpage.wholeDayPlain')}</div>
      )}
      {rows.length > 0 && (
        <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {rows.map((r) => (
            <div key={r.label} className="flex items-start gap-3">
              <span className="mt-0.5 text-primary">{r.icon}</span>
              <div>
                <dt className="text-sm text-muted-foreground">{r.label}</dt>
                <dd className="font-medium tabular-nums">{r.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

function Story({ story, customsTitle }: { story: FestivalStory; customsTitle: string }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-start">
      <div className="max-w-prose space-y-4 text-lg leading-relaxed">
        {story.story.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
      <div className="rounded-2xl border border-diya/40 bg-chandan/60 p-5 dark:bg-card">
        <h3 className="font-heading text-xl text-heading">{customsTitle}</h3>
        <ul className="mt-3 space-y-3">
          {story.customs.map((line, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-sindoor" aria-hidden="true" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function PujaList({
  o,
  pujaNames,
  locale,
  today,
}: {
  o: Observance;
  pujaNames: PujaNames;
  locale: Locale;
  today: string;
}) {
  const day = observanceBookingDay(o, today);
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {o.suggested_puja_slugs.map((slug) => (
        <li key={slug}>
          <Link
            href={pujaHrefFor(slug, day, o.key === 'festival' ? null : o.key)}
            className="group flex h-full items-center justify-between gap-3 rounded-2xl border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-accent/30 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <span className="font-heading text-lg text-heading group-hover:text-primary">
              {pujaName(slug, pujaNames, locale)}
            </span>
            <ArrowRight className="size-5 shrink-0 text-primary" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default async function FestivalPage({ params }: Props) {
  const { slug } = await params;
  const id = festivalFromSlug(slug);
  if (!id) notFound();
  const [view, catalog, t, ts, locale] = await Promise.all([
    loadFestival(id),
    fetchCatalog(),
    getT('panchang'),
    getT('seo'),
    getLocale(),
  ]);
  const pujaNames = pujaNamesFrom(catalog);
  const o = view?.next ?? null;
  const name = o ? localized(o, 'name', locale) : slug;
  const year = o ? o.date.slice(0, 4) : '';
  const path = festivalHref(id);
  const h2 = cn('text-3xl', locale === 'hi' ? 'leading-[1.3]' : 'leading-tight');
  const story = festivalStory(id, locale);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema(
          [
            { name: ts('breadcrumb.home'), path: '/' },
            { name: t('fpage.hub'), path: '/festivals' },
            { name, path },
          ],
          locale,
        )}
      />
      {view && <PlaceSync requested={view.requested} />}

      <section className="sandhya stars relative overflow-hidden">
        <div className="relative mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14">
          <nav aria-label={ts('breadcrumb.home')} className="text-sm">
            <Link href="/festivals" className="underline-offset-4 hover:underline">
              {t('fpage.hub')}
            </Link>
            <span aria-hidden="true"> / </span>
            <span>{name}</span>
          </nav>
          {!view || !o ? (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-dashed border-[#fbe3b6]/30 p-5">
              <CloudOff className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              <p>{t('fpage.unavailable')}</p>
            </div>
          ) : (
            <div className="mt-4 grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
              <div className="flex min-w-0 items-start gap-4">
                <ObservanceIcon observanceKey={o.key} festival={o.festival} tithi={o.tithi} size="lg" tone="gold" />
                <div className="min-w-0">
                  <h1
                    className={cn(
                      'text-4xl text-balance sm:text-5xl',
                      locale === 'hi' ? 'leading-[1.3]' : 'leading-tight',
                    )}
                  >
                    {t('fpage.lead', { name, year })}
                  </h1>
                  <p className="mt-3 text-lg">
                    <FestivalWhen o={o} tz={view.place.tz} />
                    <span aria-hidden="true"> · </span>
                    <span className="sr-only">, </span>
                    {o.end_date && o.end_date !== o.date
                      ? t('fpage.range', { start: dateLong(o.date, locale), end: dateLong(o.end_date, locale) })
                      : dateLong(o.date, locale)}
                  </p>
                  <FestivalLunarLine o={o} />
                  <p className="mt-4 max-w-2xl">{localized(o, 'description', locale)}</p>
                  <div className="mt-6">
                    <FestivalActions o={o} tz={view.place.tz} pujaNames={pujaNames} />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {view && o && (
        <div className="mx-auto grid w-full max-w-6xl gap-14 px-4 py-12 sm:px-6 sm:py-16">
          <ShareButtons
            text={t('fpage.shareText', { name, year, date: dateLong(o.date, locale) })}
            path={path}
            source="festival"
            whatsapp={false}
            className="-mb-6"
          />
          <section aria-labelledby="timings">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="timings" className={h2}>
                {t('fpage.timingsTitle')}
              </h2>
              <PlaceControl
                place={view.place}
                text={t('fpage.place', { place: placeName(view.place, locale) ?? t('place.yourLocation') })}
              />
            </div>
            <div className="mt-6">
              <Timings o={o} day={view.day} place={view.place} locale={locale} t={t} />
            </div>
          </section>

          {story && (
            <section aria-labelledby="story">
              <h2 id="story" className={h2}>
                {t('fpage.storyTitle', { name })}
              </h2>
              <div className="mt-6">
                <Story story={story} customsTitle={t('fpage.customsTitle')} />
              </div>
            </section>
          )}

          <section aria-labelledby="pujas">
            <h2 id="pujas" className={h2}>
              {t('fpage.pujasTitle', { name })}
            </h2>
            <p className="mt-2 text-muted-foreground">
              {o.suggested_puja_slugs.length ? t('fpage.pujasText') : t('fpage.pujasNone')}
            </p>
            <div className="mt-5">
              {o.suggested_puja_slugs.length > 0 && (
                <PujaList o={o} pujaNames={pujaNames} locale={locale} today={view.today} />
              )}
              <Link
                href="/pujas"
                className="mt-4 inline-flex items-center gap-2 font-medium text-primary underline-offset-4 hover:underline"
              >
                {t('fpage.browsePujas')}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </section>

          {view.occurrences.length > 1 && (
            <section aria-labelledby="dates">
              <h2 id="dates" className={h2}>
                {t('fpage.datesTitle', { name })}
              </h2>
              <ul className="mt-5 divide-y rounded-2xl border bg-card">
                {view.occurrences.map((x) => (
                  <li key={x.date} className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-4">
                    <span className="font-heading text-xl text-heading">{x.date.slice(0, 4)}</span>
                    <span className={cn(x.date < view.today && 'text-muted-foreground')}>
                      {x.end_date && x.end_date !== x.date
                        ? t('fpage.range', { start: dateLong(x.date, locale), end: dateLong(x.end_date, locale) })
                        : dateLong(x.date, locale)}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {view.ahead.length > 0 && (
            <section aria-labelledby="ahead">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 id="ahead" className={h2}>
                  {t('fpage.aheadTitle')}
                </h2>
                <Link
                  href="/festivals"
                  className="inline-flex items-center gap-2 font-medium text-primary underline-offset-4 hover:underline"
                >
                  {t('fpage.allFestivals')}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {view.ahead.slice(0, 6).map((x) => (
                  <li key={`${x.festival}-${x.date}`}>
                    <Link
                      href={festivalHref(x.festival!)}
                      className="group flex h-full items-center gap-4 rounded-2xl border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-accent/30 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                    >
                      <ObservanceIcon observanceKey={x.key} festival={x.festival} tithi={x.tithi} size="sm" />
                      <span className="min-w-0">
                        <span className="block font-medium text-foreground group-hover:text-primary">
                          {localized(x, 'name', locale)}
                        </span>
                        <span className="text-sm text-muted-foreground">{dateLong(x.date, locale)}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <ToolLinks current="panchang" />
        </div>
      )}
    </>
  );
}
