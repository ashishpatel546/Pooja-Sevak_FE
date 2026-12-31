'use client';

import { useState, type ReactNode } from 'react';
import { AArrowDown, AArrowUp } from 'lucide-react';
import { useT } from '@/i18n';
import { Button } from '@/components/ui/button';

const SIZES = ['1.125rem', '1.3rem', '1.55rem', '1.85rem'];

/** Lets the reader make the text larger or smaller, for reading at arm's length during puja. */
export function Reader({ children }: { children: ReactNode }) {
  const t = useT('devotional');
  const [size, setSize] = useState(1);
  return (
    <>
      <div role="group" aria-label={t('size.label')} className="mb-6 flex items-center gap-2 print:hidden">
        <span className="mr-1 text-sm text-muted-foreground">{t('size.label')}</span>
        <Button
          variant="outline"
          size="icon"
          className="size-11"
          aria-label={t('size.smaller')}
          disabled={size === 0}
          onClick={() => setSize((s) => Math.max(0, s - 1))}
        >
          <AArrowDown aria-hidden="true" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="size-11"
          aria-label={t('size.larger')}
          disabled={size === SIZES.length - 1}
          onClick={() => setSize((s) => Math.min(SIZES.length - 1, s + 1))}
        >
          <AArrowUp aria-hidden="true" />
        </Button>
      </div>
      <div style={{ fontSize: SIZES[size] }}>{children}</div>
    </>
  );
}
