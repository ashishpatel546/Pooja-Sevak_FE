import type { Locale } from '@/i18n/config';
import type { DevotionalText } from '@/lib/types';

const bare = (s: string) => s.replace(/[\s,।॥ॐ]/g, '');

/** The refrain follows a verse unless that verse is a labelled part or already sings it. */
function followsRefrain(verse: DevotionalText['verses'][number], refrain: string) {
  return !verse.label_hi && !bare(verse.text).includes(bare(refrain));
}

/** The full text. Sizes are in `em`, so the parent's font size scales everything. */
export function DevotionalVerses({ text: d, locale }: { text: DevotionalText; locale: Locale }) {
  const hi = locale === 'hi';
  return (
    <div className="grid gap-[1.1em]">
      {d.verses.map((v, i) => {
        const label = hi ? v.label_hi : v.label_en;
        return (
          <div key={i}>
            {label && <p className="mb-[0.4em] text-[0.8em] font-medium text-muted-foreground">{label}</p>}
            <p lang={d.lang} className="font-heading leading-relaxed whitespace-pre-line text-heading">
              {v.text}
            </p>
            {!hi && (
              <p lang={`${d.lang}-Latn`} className="mt-[0.3em] text-[0.85em] whitespace-pre-line italic">
                {v.translit}
              </p>
            )}
            {d.refrain && followsRefrain(v, d.refrain) && (
              <p className="mt-[0.4em] text-[0.9em] text-primary">
                <span lang={d.lang} className="font-heading">
                  {d.refrain}
                </span>
                {!hi && (
                  <span lang={`${d.lang}-Latn`} className="block text-[0.9em] italic">
                    {d.refrain_translit}
                  </span>
                )}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
