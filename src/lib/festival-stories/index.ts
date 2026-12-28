import type { Locale } from '@/i18n/config';
import type { FestivalId } from '@/lib/types';
import { STORIES_A } from './batch-a';
import { STORIES_B } from './batch-b';
import { STORIES_C } from './batch-c';
import type { FestivalStory, FestivalStoryText } from './types';

export type { FestivalStory, FestivalStoryText } from './types';

/** Stories for the main festivals; the rest show only their short description. */
export const FESTIVAL_STORIES: Partial<Record<FestivalId, FestivalStoryText>> = {
  ...STORIES_A,
  ...STORIES_B,
  ...STORIES_C,
};

export function festivalStory(id: FestivalId, locale: Locale): FestivalStory | null {
  return FESTIVAL_STORIES[id]?.[locale] ?? null;
}
