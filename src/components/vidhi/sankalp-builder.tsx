'use client';

import { useId, useState } from 'react';
import { CalendarDays, ChevronDown, Loader2 } from 'lucide-react';
import { useFormat, useLocale, useT } from '@/i18n';
import type { Messages } from '@/i18n/messages';
import { useAuth } from '@/lib/auth-context';
import { dateKeyIn, formatTimeIn } from '@/lib/format';
import { isPanchangDate, PANCHANG_MAX_DATE, PANCHANG_MIN_DATE, shiftDate } from '@/lib/panchang-date';
import { placeQuery, type Place } from '@/lib/place';
import {
  defaultTithi,
  forGender,
  isAfterNewMoon,
  sankalpMonth,
  sankalpPaksha,
  sankalpTithi,
  sankalpWeekday,
  splitSlots,
  tithisOfDay,
  type SankalpSlot,
  type SankalpValues,
  type SlotValue,
} from '@/lib/sankalp';
import { hasLatin, nameToDevanagari } from '@/lib/transliterate';
import type { FamilyProfile, PanchangDay, VidhiMantra } from '@/lib/types';
import { useApiQuery, useNow } from '@/components/customer/use-api';
import { vikramSamvat } from '@/components/ritual/observance';
import { PlaceControl } from '@/components/ritual/place-control';
import { usePlace, usePlaceName, writePlaceCookie } from '@/components/ritual/use-place';
import { usePanchangText } from '@/components/ritual/use-panchang-text';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MantraCard } from './mantra-card';

type CatalogKey = keyof Messages['catalog'] & string;

/** What the family typed, in both scripts ("Lucknow" is read as लखनऊ in the mantra). */
function typed(text: string, deva?: string | null): SlotValue | undefined {
  const s = text.trim();
  if (!s) return undefined;
  return { deva: deva ?? (hasLatin(s) ? nameToDevanagari(s) : s), roman: s };
}

/** A guessed place ("India") is good enough for the tithi but is not where the puja is held. */
const isKnown = (p: Place) => p.source === 'gps' || p.source === 'manual' || p.source === 'saved';

/**
 * The sankalp step. Samvat, month, paksha, tithi and weekday always come from the
 * panchang; every other blank says in plain words what to speak there. An optional
 * form fills those too, so the sankalp can be read straight out.
 */
export function SankalpBuilder({ mantras, date: plannedDate }: { mantras: VidhiMantra[]; date?: string | null }) {
  const t = useT('catalog');
  const f = useFormat();
  const { locale } = useLocale();
  const { tithiName, pakshaName } = usePanchangText();
  const hi = locale === 'hi';
  const id = useId();
  const { user, token } = useAuth();

  // null = untouched, so the suggestion (account, chosen city) shows until the visitor types.
  const [name, setName] = useState<string | null>(null);
  const [gotra, setGotra] = useState<string | null>(null);
  const [town, setTown] = useState<string | null>(null);
  const [region, setRegion] = useState('');
  const [who, setWho] = useState<'male' | 'female' | null>(null);
  // Account details are suggested only once the visitor opens the form.
  const [used, setUsed] = useState(false);
  const family = useApiQuery<FamilyProfile>(used && token ? '/users/me/family-profile' : null, { token });
  const [amanta, setAmanta] = useState(false);
  const [picked, setPicked] = useState<{ date: string; tithi: number } | null>(null);
  const [chosenDate, setChosenDate] = useState<string | null>(plannedDate ?? null);

  const place = usePlace();
  const placeLabel = usePlaceName();
  const now = useNow(60_000);
  const today = dateKeyIn(place.tz, 0, new Date(now));
  const date = chosenDate ?? today;
  const valid = isPanchangDate(date);

  const day = useApiQuery<PanchangDay>(valid ? '/panchang/day' : null, { query: { date, ...placeQuery(place) } });
  const d = day.data;
  const tithi = d
    ? picked?.date === date
      ? picked.tithi
      : defaultTithi(d, date === today ? new Date(now).toISOString() : null)
    : null;
  // The day's month is the one at sunrise; after a new moon later that day it is the next day's.
  const turned = !!d && tithi !== null && isAfterNewMoon(d, tithi);
  const nextDay = useApiQuery<PanchangDay>(turned ? '/panchang/day' : null, {
    query: { date: shiftDate(valid ? date : today, 1), ...placeQuery(place) },
  });
  const monthEn = turned ? nextDay.data?.lunar_month_en : d?.lunar_month_en;
  const samvat = monthEn ? vikramSamvat(date, monthEn) : null;
  const month = monthEn && tithi ? sankalpMonth(monthEn, tithi, amanta ? 'amanta' : 'purnimanta') : null;
  const otherMonth = monthEn && tithi ? sankalpMonth(monthEn, tithi, 'amanta') : null;
  const monthsDiffer =
    !!monthEn && !!tithi && sankalpMonth(monthEn, tithi, 'purnimanta')?.roman !== otherMonth?.roman;

  const nameText = name ?? (used ? user?.name : null) ?? '';
  const gotraText = gotra ?? family.data?.gotra ?? '';
  const suggestedTown = used && isKnown(place) && place.label ? placeLabel(place) : '';
  const townText = town ?? suggestedTown;

  const values: SankalpValues = {
    name: typed(nameText),
    gotra: typed(gotraText),
    place: town === null ? typed(place.label && townText ? place.label : '', place.label_hi) : typed(townText),
    region: typed(region),
    weekday: valid ? sankalpWeekday(date) : undefined,
    ...(tithi && { tithi: sankalpTithi(tithi), paksha: sankalpPaksha(tithi) }),
    ...(month && { month }),
    ...(samvat && { samvat: { deva: String(samvat), roman: String(samvat) } }),
  };

  const render = (text: string, script: 'deva' | 'roman') =>
    splitSlots(forGender(text, who)).map((part, i) =>
      typeof part === 'string' ? part : <Slot key={i} value={values[part.slot]?.[script]} blank={blank(part.slot)} />,
    );
  const blank = (slot: SankalpSlot) => t(`sankalp.blank.${slot}` as CatalogKey);

  const pickPlace = (p: Place) => {
    writePlaceCookie(p);
    setTown(null);
  };

  const options = d ? tithisOfDay(d) : [];
  const time = (iso: string) => formatTimeIn(iso, place.tz, locale, { spoken: true });

  const fields: { key: 'name' | 'gotra' | 'place' | 'region'; value: string; set: (v: string) => void }[] = [
    { key: 'name', value: nameText, set: setName },
    { key: 'gotra', value: gotraText, set: setGotra },
    { key: 'place', value: townText, set: setTown },
    { key: 'region', value: region, set: setRegion },
  ];

  return (
    <>
        <div className="grid min-w-0 gap-3 rounded-xl border border-diya/40 bg-card p-4 sm:p-5">
          <h4 className="flex items-center gap-2 font-medium">
            <CalendarDays className="size-5 shrink-0 text-primary" aria-hidden="true" />
            {t('sankalp.panchang')}
          </h4>
          <div className="grid min-w-0 max-w-xs gap-1.5">
            <Label htmlFor={`${id}-date`}>{t('sankalp.date')}</Label>
            <Input
              id={`${id}-date`}
              type="date"
              min={PANCHANG_MIN_DATE}
              max={PANCHANG_MAX_DATE}
              value={date}
              onChange={(e) => setChosenDate(e.target.value || null)}
              className="h-11 text-base md:text-base"
              suppressHydrationWarning
            />
          </div>
          {d && tithi ? (
            <>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
                <Fact label={t('sankalp.samvat')} value={samvat ? String(samvat) : '…'} />
                <Fact label={t('sankalp.month')} value={month ? (hi ? month.deva : month.roman) : '…'} />
                <Fact label={t('sankalp.paksha')} value={pakshaName(tithi > 15 ? 'krishna' : 'shukla')} />
                <Fact label={t('sankalp.tithi')} value={tithiName(tithi)} />
                <Fact label={t('sankalp.weekday')} value={f.dateKey(date, { weekday: 'long', day: undefined, month: undefined, year: undefined })} />
              </dl>
              {options.length > 1 && (
                <fieldset className="min-w-0">
                  <legend className="text-sm text-muted-foreground">{t('sankalp.tithiPick')}</legend>
                  <div className="flex flex-wrap gap-x-6">
                    {options.map((o, i) => (
                      <label key={o.tithi} className="flex min-h-11 cursor-pointer items-center gap-2">
                        <input
                          type="radio"
                          name={`${id}-tithi`}
                          checked={tithi === o.tithi}
                          onChange={() => setPicked({ date, tithi: o.tithi })}
                          className="size-5 shrink-0 accent-primary"
                        />
                        {i === 0
                          ? t('sankalp.until', { tithi: tithiName(o.tithi), time: time(o.end) })
                          : t('sankalp.from', { tithi: tithiName(o.tithi), time: time(o.start) })}
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}
              {monthsDiffer && otherMonth && (
                <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm">
                  <input type="checkbox" checked={amanta} onChange={(e) => setAmanta(e.target.checked)} className="size-5 shrink-0 accent-primary" />
                  {t('sankalp.amanta', { month: hi ? otherMonth.deva : otherMonth.roman })}
                </label>
              )}
            </>
          ) : day.error ? (
            <div role="status" className="grid justify-items-start gap-2">
              <p>{t('sankalp.error')}</p>
              <Button type="button" variant="outline" className="h-11" onClick={day.reload}>
                {t('sankalp.retry')}
              </Button>
            </div>
          ) : (
            <p role="status" className="flex items-center gap-2 text-muted-foreground">
              <Loader2 className="size-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
              {t('sankalp.loading')}
            </p>
          )}
          <PlaceControl place={place} text={t('sankalp.placeText', { place: placeLabel(place) })} onChange={pickPlace} />
        </div>

      <details
        className="group/form min-w-0 rounded-xl border border-diya/40 bg-card"
        onToggle={(e) => {
          if (e.currentTarget.open) setUsed(true);
        }}
      >
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 font-medium focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none sm:px-5 [&::-webkit-details-marker]:hidden">
          <span className="min-w-0">
            <span className="block">{t('sankalp.title')}</span>
            <span className="block text-sm font-normal text-muted-foreground">{t('sankalp.help')}</span>
          </span>
          <ChevronDown
            className="size-5 shrink-0 text-muted-foreground transition-transform group-open/form:rotate-180 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </summary>
        <div className="grid min-w-0 gap-5 border-t p-4 sm:p-5">
          <p className="max-w-[70ch] text-muted-foreground">{t('sankalp.lead')}</p>
        <div className="grid min-w-0 gap-4 sm:grid-cols-2">
          {fields.map(({ key, value, set }) => (
            <div key={key} className="grid min-w-0 content-start gap-1.5">
              <Label htmlFor={`${id}-${key}`}>{t(`sankalp.${key}`)}</Label>
              <Input
                id={`${id}-${key}`}
                value={value}
                maxLength={80}
                autoComplete="off"
                onChange={(e) => set(e.target.value)}
                aria-describedby={`${id}-${key}-hint`}
                className="h-11 text-base md:text-base"
              />
              <p id={`${id}-${key}-hint`} className="text-sm text-muted-foreground">
                {t(`sankalp.${key}Hint`)}
              </p>
            </div>
          ))}
          <fieldset className="min-w-0">
            <legend className="text-sm font-medium">{t('sankalp.who')}</legend>
            <div className="flex flex-wrap gap-x-6">
              {(['male', 'female'] as const).map((v) => (
                <label key={v} className="flex min-h-11 cursor-pointer items-center gap-2">
                  <input type="radio" name={`${id}-who`} checked={who === v} onChange={() => setWho(v)} className="size-5 accent-primary" />
                  {t(`sankalp.${v}`)}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        </div>
      </details>

      {mantras.map((m) => (
        <MantraCard
          key={m.id}
          mantra={m}
          hi={hi}
          label={m.lang === 'hi' ? t('vidhi.sankalp') : t('vidhi.mantra')}
          meaningLabel={t('vidhi.meaning')}
          render={render}
        />
      ))}
    </>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}

/** A filled value stands out; an empty one says in plain words what belongs there. */
function Slot({ value, blank }: { value?: string; blank: string }) {
  return value ? (
    <strong className="font-semibold text-primary">{value}</strong>
  ) : (
    <span className="box-decoration-clone rounded border border-dashed border-primary/60 bg-card px-1.5 font-sans text-base text-muted-foreground not-italic">{blank}</span>
  );
}
