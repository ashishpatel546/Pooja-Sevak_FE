import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CloudOff } from 'lucide-react';
import { getLocale, getT } from '@/i18n/server';
import { pick } from '@/i18n/translate';
import { EmptyState } from '@/components/common/empty-state';
import { PageShell } from '@/components/common/page-header';
import { Reader } from '@/components/devotional/reader';
import { TextCard } from '@/components/devotional/text-card';
import { DevotionalVerses } from '@/components/devotional/verses';
import { JsonLd } from '@/components/seo/json-ld';
import { fetchCatalogList, fetchDevotionalText, fetchDevotionalTexts, isMissing } from '@/lib/seo/data';
import { publicMetadata } from '@/lib/seo/metadata';
import { breadcrumbSchema } from '@/lib/seo/schema';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [{ data: d }, t, locale] = await Promise.all([fetchDevotionalText(slug), getT('devotional'), getLocale()]);
  const path = `/aarti-sangrah/${encodeURIComponent(slug)}`;
  if (!d) return publicMetadata({ path, title: t('meta.title'), description: t('meta.description') });
  return publicMetadata({
    path,
    title: t('text.metaTitle', { name: d[`title_${locale}`] }),
    description: t('text.metaDescription', { about: d[`about_${locale}`] }),
    type: 'article',
    imageBase: path,
  });
}

export default async function DevotionalTextPage({ params }: Props) {
  const { slug } = await params;
  const [{ data: d, status }, all, catalog, t, ts, locale] = await Promise.all([
    fetchDevotionalText(slug),
    fetchDevotionalTexts(),
    fetchCatalogList(),
    getT('devotional'),
    getT('seo'),
    getLocale(),
  ]);
  if (!d && isMissing(status)) notFound();

  const back = (
    <Link
      href="/aarti-sangrah"
      className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground print:hidden"
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      {t('back')}
    </Link>
  );
  if (!d) {
    return (
      <PageShell size="narrow">
        {back}
        <EmptyState icon={CloudOff} title={t('loadError')}>
          {t('loadErrorHint')}
        </EmptyState>
      </PageShell>
    );
  }

  const title = d[`title_${locale}`];
  const author = d[`author_${locale}`];
  const pujas = (catalog ?? []).filter((p) => p.is_active !== false && p.text_slugs?.includes(d.slug));
  // Same deity first, then the rest of its kind.
  const others = (all ?? []).filter((o) => o.slug !== d.slug);
  const more = [
    ...others.filter((o) => o.deity_en === d.deity_en),
    ...others.filter((o) => o.deity_en !== d.deity_en && o.kind === d.kind),
  ].slice(0, 4);

  return (
    <PageShell size="narrow">
      <JsonLd
        data={breadcrumbSchema(
          [
            { name: ts('breadcrumb.home'), path: '/' },
            { name: t('breadcrumb'), path: '/aarti-sangrah' },
            { name: title, path: `/aarti-sangrah/${encodeURIComponent(d.slug)}` },
          ],
          locale,
        )}
      />
      {back}
      <h1 className="mt-2 text-3xl leading-tight text-balance sm:text-4xl">{title}</h1>
      <p className="mt-2 text-muted-foreground">{d[`about_${locale}`]}</p>
      {author && <p className="mt-1 text-sm text-muted-foreground">{t('author', { name: author })}</p>}

      <article className="mt-6 rounded-2xl border bg-chandan px-4 py-5 sm:px-8 sm:py-7">
        <Reader>
          <DevotionalVerses text={d} locale={locale} />
        </Reader>
      </article>
      <p className="mt-4 text-sm text-muted-foreground">{t('variation')}</p>

      {pujas.length > 0 && (
        <section aria-labelledby="text-pujas-h" className="mt-10 print:hidden">
          <h2 id="text-pujas-h" className="text-2xl">
            {t('pujas.title')}
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {pujas.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/pujas/${encodeURIComponent(p.slug)}`}
                  className="inline-flex min-h-11 items-center rounded-full border bg-card px-4 text-sm font-medium transition-colors hover:border-primary/40 hover:bg-accent/40 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                  {pick(p, 'name', locale)}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      {more.length > 0 && (
        <section aria-labelledby="text-more-h" className="mt-10 print:hidden">
          <h2 id="text-more-h" className="text-2xl">
            {t('more.title')}
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {more.map((o) => (
              <li key={o.slug} className="flex min-w-0">
                <TextCard text={o} locale={locale} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </PageShell>
  );
}
