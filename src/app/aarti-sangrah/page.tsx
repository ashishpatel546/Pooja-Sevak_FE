import type { Metadata } from 'next';
import { CloudOff } from 'lucide-react';
import { getLocale, getT } from '@/i18n/server';
import { EmptyState } from '@/components/common/empty-state';
import { PageHeader, PageShell } from '@/components/common/page-header';
import { JsonLd } from '@/components/seo/json-ld';
import { fetchDevotionalTexts } from '@/lib/seo/data';
import { publicMetadata } from '@/lib/seo/metadata';
import { breadcrumbSchema, linkListSchema } from '@/lib/seo/schema';
import { SangrahList } from './sangrah-list';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT('devotional');
  return publicMetadata({
    path: '/aarti-sangrah',
    title: t('meta.title'),
    description: t('meta.description'),
    imageBase: '/aarti-sangrah',
  });
}

export default async function AartiSangrahPage() {
  const [t, ts, locale, texts] = await Promise.all([
    getT('devotional'),
    getT('seo'),
    getLocale(),
    fetchDevotionalTexts(),
  ]);
  return (
    <PageShell size="wide">
      <JsonLd
        data={[
          breadcrumbSchema(
            [
              { name: ts('breadcrumb.home'), path: '/' },
              { name: t('breadcrumb'), path: '/aarti-sangrah' },
            ],
            locale,
          ),
          linkListSchema(
            (texts ?? []).map((d) => ({ name: d[`title_${locale}`], path: `/aarti-sangrah/${d.slug}` })),
            locale,
          ),
        ]}
      />
      <PageHeader title={t('title')} description={t('intro')} />
      {texts ? (
        <SangrahList texts={texts} />
      ) : (
        <EmptyState icon={CloudOff} title={t('loadError')}>
          {t('loadErrorHint')}
        </EmptyState>
      )}
    </PageShell>
  );
}
