/** The story behind a festival and how it is kept, for its /festivals/<name> page. */
export type FestivalStory = {
  /** The legend or history: two to four short paragraphs. */
  story: readonly string[];
  /** How the day is kept: four to six short lines, each one custom or rite. */
  customs: readonly string[];
};

/** Hindi and English are written separately, never translated word for word. */
export type FestivalStoryText = { hi: FestivalStory; en: FestivalStory };
