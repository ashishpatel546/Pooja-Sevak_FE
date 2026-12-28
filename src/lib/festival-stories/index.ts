import type { Locale } from '@/i18n/config';
import type { FestivalId } from '@/lib/types';
import { STORIES_A } from './batch-a';
import { STORIES_B } from './batch-b';
import { STORIES_C } from './batch-c';
import { STORIES_D } from './batch-d';
import { STORIES_E } from './batch-e';
import { STORIES_F } from './batch-f';
import { STORIES_G } from './batch-g';
import type { FestivalStory, FestivalStoryText } from './types';

export type { FestivalStory, FestivalStoryText } from './types';

/** A story for every festival; a festival added without one shows only its short description. */
export const FESTIVAL_STORIES: Partial<Record<FestivalId, FestivalStoryText>> = {
  ...STORIES_A,
  ...STORIES_B,
  ...STORIES_C,
  ...STORIES_D,
  ...STORIES_E,
  ...STORIES_F,
  ...STORIES_G,
};

export function festivalStory(id: FestivalId, locale: Locale): FestivalStory | null {
  return FESTIVAL_STORIES[id]?.[locale] ?? null;
}
