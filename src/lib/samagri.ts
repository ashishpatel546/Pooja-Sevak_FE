import type { Locale } from '@/i18n/config';
import type { PanditServiceSamagri, PujaMode, SamagriItem, SamagriList } from '@/lib/types';

type ServiceLike = PanditServiceSamagri & {
  offers_lighter_mode?: boolean;
  lighter_mode_price?: number | null;
};

/** True when the service offers the shorter (lighter) version of the puja. */
export const offersLighter = (s: ServiceLike) => !!s.offers_lighter_mode && s.lighter_mode_price != null;

/**
 * The samagri list for a version of the puja. The shorter version has its own
 * list; older services without one fall back to the full list (`fallback`).
 */
export function samagriListFor(
  s: ServiceLike,
  mode: PujaMode,
): { list: SamagriList | null; fallback: boolean } {
  if (mode === 'lighter' && offersLighter(s)) {
    if (s.lighter_samagri_list) return { list: s.lighter_samagri_list, fallback: false };
    return { list: s.samagri_list ?? null, fallback: true };
  }
  return { list: s.samagri_list ?? null, fallback: false };
}

/**
 * Kit price for a version of the puja (display mirror of the backend's
 * samagriKitPriceFor; the server charges and snapshots the real one).
 */
export function samagriKitPriceFor(s: ServiceLike, mode: PujaMode): number {
  const price =
    mode === 'lighter' && offersLighter(s) ? (s.lighter_samagri_kit_price ?? s.samagri_kit_price) : s.samagri_kit_price;
  return Number(price ?? 0);
}

/** Our standard list: items every puja needs, then this puja's own, named in `locale`. */
export function standardSamagri(items: string[], dictionary: SamagriItem[] | null | undefined, locale: Locale) {
  const dict = dictionary ?? [];
  const byName = new Map(dict.map((d) => [d.name, d]));
  const label = (name: string) => (locale === 'hi' && byName.get(name)?.name_hi) || name;
  const common = dict.filter((d) => d.is_common).map((d) => d.name);
  return {
    common: common.map(label),
    puja: [...new Set(items)].filter((n) => !common.includes(n)).map(label),
  };
}
