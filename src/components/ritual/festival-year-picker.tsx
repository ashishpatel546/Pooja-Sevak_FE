import Link from 'next/link';
import { cn } from '@/lib/utils';

/** "Next 12 months" / this year / next year, as links to `${base}?…fy=`. */
export function FestivalYearPicker({
  base,
  fy,
  thisYear,
  label,
  aheadLabel,
  className,
}: {
  /** Path with any fixed query, e.g. '/panchang?view=festivals' or '/festivals'. */
  base: string;
  /** The year shown, or null for the next 12 months. */
  fy: number | null;
  thisYear: number;
  label: string;
  aheadLabel: string;
  className?: string;
}) {
  const join = base.includes('?') ? '&' : '?';
  return (
    <nav aria-label={label} className={cn('flex flex-wrap gap-2', className)}>
      {[null, thisYear, thisYear + 1].map((y) => (
        <Link
          key={y ?? 'ahead'}
          href={y ? `${base}${join}fy=${y}` : base}
          scroll={false}
          aria-current={fy === y ? 'page' : undefined}
          className={cn(
            'inline-flex min-h-11 items-center rounded-lg border px-4 text-sm font-medium transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
            fy === y ? 'border-primary bg-primary/10 text-primary' : 'bg-card hover:border-primary/40 hover:bg-accent/40',
          )}
        >
          {y ?? aheadLabel}
        </Link>
      ))}
    </nav>
  );
}

/** `?fy=` → a whole calendar year: this year or the next (else null). */
export function parseFestivalYear(raw: unknown, thisYear: number): number | null {
  const year = typeof raw === 'string' && /^\d{4}$/.test(raw) ? Number(raw) : NaN;
  return year === thisYear || year === thisYear + 1 ? year : null;
}
