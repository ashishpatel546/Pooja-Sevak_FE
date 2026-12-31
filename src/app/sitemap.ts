import type { MetadataRoute } from 'next';
import { LOCALES } from '@/i18n/config';
import { fetchCatalogList, fetchDevotionalTexts, fetchListedPandits } from '@/lib/seo/data';
import { absoluteUrl, withLang } from '@/lib/seo/site';
import { fetchBusinessProfile } from '@/lib/business-profile';
import { kindRoute, MUHURAT_KINDS } from '@/lib/muhurat';
import { RASHIS } from '@/lib/rashifal';
import { festivalHref } from '@/lib/festivals';
import { FESTIVAL_IDS } from '@/lib/types';

// Regenerate hourly so new pujas and pandits appear without a rebuild.
export const revalidate = 3600;

/** Seeded catalog, used when the API can't be reached (e.g. during a build). */
const FALLBACK_SLUGS = [
  'satyanarayan-katha',
  'griha-pravesh',
  'rudrabhishek',
  'vivah-sanskar',
  'namkaran-sanskar',
  'mundan-sanskar',
  'annaprashan',
  'bhoomi-pujan',
  'vastu-shanti',
  'navgraha-shanti',
  'mahamrityunjay-jaap',
  'kaal-sarp-dosh-nivaran',
  'sundarkand-path',
  'hanuman-chalisa-path',
  'durga-saptashati-path',
  'lakshmi-puja',
  'ganesh-puja',
  'pitru-paksha-shraddh',
  'upanayan-sanskar',
  'vahan-puja',
  'vyapar-udghatan-puja',
  'shani-shanti-puja',
  'mangal-dosh-nivaran',
  'tripindi-shraddh',
  'akhand-ramayan-path',
  'navratri-puja',
  'karwa-chauth-puja',
  'chhath-puja',
  'gayatri-havan',
  'janmadivas-sanskar',
  'vivah-divas-sanskar',
];

const HREFLANG = { hi: 'hi-IN', en: 'en-IN' } as const;

type Entry = Omit<MetadataRoute.Sitemap[number], 'url' | 'alternates'>;

/**
 * One entry per language variant (`?lang=hi` / `?lang=en`, the canonical URLs —
 * see languageAlternates in src/lib/seo/metadata.ts), each listing all variants.
 */
function localized(path: string, entry: Entry): MetadataRoute.Sitemap {
  const languages: Record<string, string> = { 'x-default': absoluteUrl(path) };
  for (const l of LOCALES) languages[HREFLANG[l]] = absoluteUrl(withLang(path, l));
  return LOCALES.map((l) => ({ url: absoluteUrl(withLang(path, l)), alternates: { languages }, ...entry }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  // Each lookup fails soft: the sitemap never errors because the API is down.
  const [catalog, pandits, business, texts] = await Promise.all([
    fetchCatalogList(),
    fetchListedPandits(),
    fetchBusinessProfile(),
    fetchDevotionalTexts(),
  ]);
  const legalUpdated = new Date(`${business.legal_last_updated}T00:00:00Z`);
  const slugs = catalog
    ? catalog.filter((d) => d.slug && d.is_active !== false).map((d) => d.slug)
    : FALLBACK_SLUGS;

  return [
    ...localized('/', { lastModified: now, changeFrequency: 'daily', priority: 1 }),
    ...localized('/pujas', { lastModified: now, changeFrequency: 'weekly', priority: 0.9 }),
    ...localized('/panchang', { lastModified: now, changeFrequency: 'daily', priority: 0.8 }),
    ...localized('/festivals', { lastModified: now, changeFrequency: 'weekly', priority: 0.8 }),
    ...FESTIVAL_IDS.flatMap((id) =>
      localized(festivalHref(id), { lastModified: now, changeFrequency: 'weekly', priority: 0.7 }),
    ),
    ...localized('/kundali', { lastModified: now, changeFrequency: 'monthly', priority: 0.8 }),
    ...localized('/kundali-milan', { lastModified: now, changeFrequency: 'monthly', priority: 0.8 }),
    ...localized('/muhurat', { lastModified: now, changeFrequency: 'weekly', priority: 0.8 }),
    ...MUHURAT_KINDS.flatMap((k) =>
      localized(`/muhurat/${kindRoute(k)}`, { lastModified: now, changeFrequency: 'weekly', priority: 0.7 }),
    ),
    ...localized('/rashifal', { lastModified: now, changeFrequency: 'daily', priority: 0.8 }),
    ...RASHIS.flatMap((r) =>
      localized(`/rashifal/${r.slug}`, { lastModified: now, changeFrequency: 'daily', priority: 0.7 }),
    ),
    ...localized('/aarti-sangrah', { lastModified: now, changeFrequency: 'monthly', priority: 0.8 }),
    ...(texts ?? []).flatMap((d) =>
      localized(`/aarti-sangrah/${encodeURIComponent(d.slug)}`, { changeFrequency: 'yearly', priority: 0.7 }),
    ),
    ...localized('/online', { lastModified: now, changeFrequency: 'weekly', priority: 0.8 }),
    ...localized('/browse', { lastModified: now, changeFrequency: 'weekly', priority: 0.6 }),
    ...localized('/about', { lastModified: now, changeFrequency: 'monthly', priority: 0.5 }),
    ...localized('/faq', { lastModified: now, changeFrequency: 'monthly', priority: 0.5 }),
    ...localized('/contact', { lastModified: now, changeFrequency: 'yearly', priority: 0.4 }),
    ...['/terms', '/privacy', '/refund-policy'].flatMap((path) =>
      localized(path, { lastModified: legalUpdated, changeFrequency: 'yearly', priority: 0.3 }),
    ),
    ...slugs.flatMap((slug) =>
      localized(`/pujas/${encodeURIComponent(slug)}`, { lastModified: now, changeFrequency: 'weekly', priority: 0.8 }),
    ),
    ...(pandits ?? []).flatMap((p) =>
      localized(`/pandits/${encodeURIComponent(p.id)}`, { lastModified: now, changeFrequency: 'weekly', priority: 0.6 }),
    ),
  ];
}
