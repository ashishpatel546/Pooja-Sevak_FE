import { ChevronDown, Info, ShieldAlert } from 'lucide-react';
import { getLocale, getT } from '@/i18n/server';
import { DevotionalDisclosure } from '@/components/devotional/devotional-disclosure';
import { hasSankalpSlots } from '@/lib/sankalp';
import type { DevotionalText, PujaVidhi as Vidhi, VidhiSection } from '@/lib/types';
import { MantraCard } from './mantra-card';
import { SankalpBuilder } from './sankalp-builder';

/** Step-by-step vidhi of a puja: the common Shatkarm, then the puja's own steps. */
export async function PujaVidhi({ vidhi, date }: { vidhi: Vidhi; /** The day the visitor is planning for, if known. */ date?: string | null }) {
  const [t, td] = await Promise.all([getT('catalog'), getT('devotional')]);
  const texts = vidhi.texts ?? [];
  // Sung inside the vidhi's own aarti step; listed separately when the steps are not written yet.
  const inSteps = vidhi.sections.some((s) => s.steps.some(isAartiStep));
  return (
    <section aria-labelledby="vidhi-h" id="vidhi" className="scroll-mt-24">
      <h2 id="vidhi-h" className="text-2xl">
        {t('vidhi.title')}
      </h2>
      <p className="mt-1 max-w-[70ch] text-muted-foreground">
        {vidhi.complete ? t('vidhi.lead') : t('vidhi.leadPartial')}
      </p>
      <p className="mt-3 flex max-w-[70ch] items-start gap-2 text-sm text-muted-foreground">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <span>{t('vidhi.disclaimer')}</span>
      </p>
      <div className="mt-5 grid gap-4">
        {vidhi.sections.map((s) => (
          <Section key={s.key} section={s} texts={texts} date={date} />
        ))}
      </div>
      {!inSteps && texts.length > 0 && (
        <div className="mt-8">
          <h3 className="text-xl text-heading">{td('puja.title')}</h3>
          <div className="mt-4 grid gap-4">
            {texts.map((d) => (
              <DevotionalDisclosure key={d.slug} text={d} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

function isAartiStep(step: { key: string }) {
  return step.key.endsWith('.aarti');
}

/** Page address of a step; dots would be awkward in a URL fragment. */
function stepId(section: string, step: string) {
  return `${section}-${step}`.replace(/[^a-z0-9]+/g, '-');
}

async function Section({ section: s, texts, date }: { section: VidhiSection; texts: DevotionalText[]; date?: string | null }) {
  const [t, locale] = await Promise.all([getT('catalog'), getLocale()]);
  const hi = locale === 'hi';
  const safety = hi ? s.safety_hi : s.safety_en;
  return (
    <details className="group rounded-2xl border bg-card">
      <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 marker:hidden focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none sm:px-6 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0">
          <span className="block font-heading text-xl text-heading">{hi ? s.title_hi : s.title_en}</span>
          <span className="block text-sm text-muted-foreground">{t.plural('vidhi.steps', s.steps.length)}</span>
        </span>
        <ChevronDown
          className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </summary>
      <div className="grid gap-6 border-t px-5 py-5 sm:px-6">
        <p className="max-w-[70ch]">{hi ? s.intro_hi : s.intro_en}</p>
        {safety.length > 0 && (
          <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4">
            <h3 className="flex items-center gap-2 text-base font-semibold text-destructive">
              <ShieldAlert className="size-5 shrink-0" aria-hidden="true" />
              {t('vidhi.safety')}
            </h3>
            <ul className="mt-2 grid list-disc gap-1.5 pl-5">
              {safety.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        )}
        <nav aria-label={t('vidhi.stepList')}>
          <p className="text-sm font-medium text-muted-foreground">{t('vidhi.stepList')}</p>
          <ol className="mt-2 flex flex-wrap gap-2">
            {s.steps.map((step, i) => (
              <li key={step.key}>
                <a
                  href={`#${stepId(s.key, step.key)}`}
                  className="inline-flex min-h-11 items-center rounded-full border px-4 text-sm hover:bg-chandan focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                  {i + 1}. {hi ? step.title_hi : step.title_en}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <ol className="grid gap-8">
          {s.steps.map((step, i) => {
            const note = hi ? step.note_hi : step.note_en;
            return (
              <li key={step.key} id={stepId(s.key, step.key)} className="grid scroll-mt-24 gap-3">
                <h3 className="text-xl text-heading">
                  <span className="block text-sm text-muted-foreground">{t('vidhi.step', { n: i + 1 })}</span>
                  {hi ? step.title_hi : step.title_en}
                </h3>
                <div className="max-w-[70ch]">
                  <p className="text-sm font-medium text-muted-foreground">{t('vidhi.do')}</p>
                  <p className="text-[1.05rem]">{hi ? step.do_hi : step.do_en}</p>
                  {note && (
                    <p className="mt-2 text-sm text-muted-foreground">
                      <WithLinks text={note} />
                    </p>
                  )}
                </div>
                {step.mantras.some(hasSankalpSlots) ? (
                  <SankalpBuilder mantras={step.mantras} date={date} />
                ) : (
                  step.mantras.map((m) => (
                    <MantraCard
                      key={m.id}
                      mantra={m}
                      hi={hi}
                      label={m.lang === 'hi' ? t('vidhi.sankalp') : t('vidhi.mantra')}
                      meaningLabel={t('vidhi.meaning')}
                    />
                  ))
                )}
                {isAartiStep(step) && texts.map((d) => <DevotionalDisclosure key={d.slug} text={d} />)}
              </li>
            );
          })}
        </ol>
      </div>
    </details>
  );
}

/** Step notes may name a web page; the split keeps the address as its own part. */
function WithLinks({ text }: { text: string }) {
  return text.split(/(https:\/\/\S+)/).map((part, i) =>
    i % 2 ? (
      <a
        key={part}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className="break-all text-primary underline underline-offset-4"
      >
        {part}
      </a>
    ) : (
      part
    ),
  );
}
