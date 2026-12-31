import type { ReactNode } from 'react';
import type { VidhiMantra } from '@/lib/types';

/** A mantra with its transliteration (English view) and meaning. */
export function MantraCard({
  mantra: m,
  hi,
  label,
  meaningLabel,
  render = (text) => text,
}: {
  mantra: VidhiMantra;
  hi: boolean;
  label: string;
  meaningLabel: string;
  /** Shows the text differently, e.g. with the sankalp's blanks filled. */
  render?: (text: string, script: 'deva' | 'roman') => ReactNode;
}) {
  return (
    <div className="rounded-xl bg-chandan px-4 py-4 sm:px-5">
      <p className="text-sm font-medium text-muted-foreground">{(hi ? m.cue_hi : m.cue_en) ?? label}</p>
      <p lang={m.lang} className="mt-1 font-heading text-xl leading-relaxed whitespace-pre-line text-heading">
        {render(m.text, 'deva')}
      </p>
      {!hi && m.translit && (
        <p lang={`${m.lang}-Latn`} className="mt-2 whitespace-pre-line italic">
          {render(m.translit, 'roman')}
        </p>
      )}
      <p className="mt-3 text-base">
        <span className="font-medium">{meaningLabel}: </span>
        {hi ? m.meaning_hi : m.meaning_en}
      </p>
    </div>
  );
}
