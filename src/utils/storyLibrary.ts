export interface StorySentence {
  paragraph: number;
  hanzi: string;
  pinyin: string;
  vi: string;
}

export interface StoryQuestion {
  questionVi: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
}

export interface GeneratedStory {
  titleHanzi: string;
  titleVi: string;
  sentences: StorySentence[];
  newWords: { hanzi: string; pinyin: string; vi: string }[];
  questions: StoryQuestion[];
}

export interface SavedStory extends GeneratedStory {
  id: string;
  date: string;
  hskLevel: number;
  /** Words this story was asked to bring back. */
  focusWords: string[];
  /** Reading was finished once, so the reward is not given again. */
  finished: boolean;
}

const STORAGE_KEY = 'truong_an_stories_v1';
const MAX_STORIES = 12;

export function loadStories(): SavedStory[] {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]') as SavedStory[];
    return Array.isArray(parsed) ? parsed.filter((s) => s?.id && Array.isArray(s.sentences) && Array.isArray(s.focusWords)) : [];
  } catch {
    return [];
  }
}

/** Adds or updates a story, newest first, and returns the new shelf. */
export function saveStory(story: SavedStory): SavedStory[] {
  const stories = loadStories();
  const known = stories.some((s) => s.id === story.id);
  const next = (known ? stories.map((s) => (s.id === story.id ? story : s)) : [story, ...stories]).slice(0, MAX_STORIES);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Private mode or full storage: the story can still be read now.
  }
  return next;
}
