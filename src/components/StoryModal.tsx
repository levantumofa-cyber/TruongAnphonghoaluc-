import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, ChevronLeft, Loader2, Play, RotateCcw, Sparkles, Square, Volume2 } from 'lucide-react';
import { useFirebase } from '../contexts/FirebaseContext';
import type { SpeechSpeed } from '../data/changanData';
import { HEROINES, PROTAGONIST } from '../data/heroinesData';
import { HSK_MASTER_2400_DECK } from '../data/hskMasterDeck';
import { logActivity } from '../utils/activityLog';
import { readApiJson } from '../utils/apiJson';
import { saveCloudSrsCard } from '../utils/cloudSync';
import { loadCustomSrsCards } from '../utils/customSrsStorage';
import {
  collectLearnedWords,
  knownShare,
  pickFocusWords,
  segmentText,
  storyLevelFor,
  type LearnedWord,
} from '../utils/learnedWords';
import { loadPlacementRecord } from '../utils/placementTest';
import { shuffleChoice } from '../utils/shuffleChoices';
import { speakLines } from '../utils/speakSequence';
import { speakChinese } from '../utils/speech';
import { loadSrsState, reviewSrsCard, saveSrsState } from '../utils/srsEngine';
import { loadStories, saveStory, type GeneratedStory, type SavedStory, type StoryQuestion } from '../utils/storyLibrary';
import StudyDialog from './StudyDialog';
import ThuDongAvatar from './ThuDongAvatar';

interface StoryModalProps {
  /** Finished episodes of all six levels. */
  completedEpisodeIds: number[];
  speed: SpeechSpeed;
  onClose: () => void;
  onOpenFlashcards: () => void;
  onEarnReputation: (delta: number) => void;
}

const MIN_WORDS = 10;
const FOCUS_COUNT = { short: 8, medium: 12 } as const;
const KNOWN_WORDS_SENT = 400;
const FINISH_REWARD = 10;

const NAMES = new Map([PROTAGONIST, ...HEROINES].map((p) => [p.hanzi, p.name]));

type Setting = 'truong_an' | 'modern';
type Length = 'short' | 'medium';

interface WordInfo {
  hanzi: string;
  pinyin: string;
  meaning: string;
  kind: 'known' | 'new' | 'name';
}

function Choice<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-bold">{label}</legend>
      <div className="grid grid-cols-2 gap-2">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => onChange(o.value)}
            className={`min-h-11 cursor-pointer rounded-lg border-2 px-3 text-sm font-semibold ${
              value === o.value ? 'border-[#8E2323] bg-[#FFF3D6]' : 'border-[#B87D28]/40 bg-[#FFFDF8] hover:bg-[#F8ECD2]'
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** Short AI stories written from the words the learner already knows. */
export default function StoryModal({ completedEpisodeIds, speed, onClose, onOpenFlashcards, onEarnReputation }: StoryModalProps) {
  const [stories, setStories] = useState<SavedStory[]>(() => loadStories());
  const [openId, setOpenId] = useState<string | null>(null);
  const [setting, setSetting] = useState<Setting>('truong_an');
  const [length, setLength] = useState<Length>('short');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const [srsVersion, setSrsVersion] = useState(0);
  const words = useMemo(
    () =>
      collectLearnedWords({
        deck: HSK_MASTER_2400_DECK,
        customCards: loadCustomSrsCards(),
        srs: loadSrsState(),
        completedEpisodeIds,
        placementLevel: loadPlacementRecord()?.level ?? null,
      }),
    [completedEpisodeIds, srsVersion]
  );
  const dueCount = words.filter((w) => w.due).length;
  const level = storyLevelFor(words);
  const open = stories.find((s) => s.id === openId);

  const create = async () => {
    setLoading(true);
    setError('');
    try {
      const recent = new Set(stories.slice(0, 3).flatMap((s) => s.focusWords));
      const focus = pickFocusWords(words, FOCUS_COUNT[length], recent).map((w) => w.hanzi);
      const known = [...words].sort((a, b) => b.hskLevel - a.hskLevel).slice(0, KNOWN_WORDS_SENT);
      const res = await fetch('/api/ai/story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          hskLevel: level,
          focusWords: focus,
          knownWords: known.map((w) => w.hanzi),
          setting,
          length,
          avoidTitles: stories.slice(0, 6).map((s) => s.titleVi),
        }),
      });
      const data = await readApiJson<GeneratedStory>(res);
      if (!res.ok) throw new Error(data.error || 'AI chưa viết được truyện. Vui lòng thử lại.');
      const story: SavedStory = {
        ...data,
        id: `s-${Date.now()}`,
        date: new Date().toISOString(),
        hskLevel: level,
        focusWords: focus,
        finished: false,
      };
      const next = saveStory(story);
      if (!alive.current) return;
      setStories(next);
      setOpenId(story.id);
    } catch (err: unknown) {
      if (alive.current) setError(err instanceof Error ? err.message : 'AI chưa viết được truyện. Vui lòng thử lại.');
    } finally {
      if (alive.current) setLoading(false);
    }
  };

  const finish = (story: SavedStory) => {
    if (story.finished) return;
    setStories(saveStory({ ...story, finished: true }));
    logActivity('stories');
    onEarnReputation(FINISH_REWARD);
  };

  if (open) {
    return (
      <StoryReader
        key={open.id}
        story={open}
        words={words}
        speed={speed}
        onBack={() => setOpenId(null)}
        onClose={onClose}
        onFinish={() => finish(open)}
        onReviewed={() => setSrsVersion((n) => n + 1)}
      />
    );
  }

  return (
    <StudyDialog title="Truyện từ vốn từ của bạn" testId="story-dialog" onClose={onClose}>
      {words.length < MIN_WORDS ? (
        <div data-testid="story-empty" className="py-2">
          <div className="flex items-center gap-4">
            <ThuDongAvatar pose="nhac" crop="nguoi" className="h-28 w-24" />
            <p className="text-[15px] leading-relaxed">
              Truyện được viết từ những từ bạn đã thuộc, nên cần ít nhất <strong>{MIN_WORDS} từ</strong>. Hiện bạn có{' '}
              <strong>{words.length} từ</strong>. Ôn vài thẻ nhớ hoặc học xong một hồi là đủ.
            </p>
          </div>
          <button
            type="button"
            data-testid="story-open-srs"
            onClick={onOpenFlashcards}
            className="mt-4 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#A33325] px-4 text-base font-bold text-[#FFFDF8] hover:bg-[#8E2323]"
          >
            Ôn thẻ nhớ <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <ThuDongAvatar pose="vui" crop="nguoi" className="h-24 w-20" />
            <p data-testid="story-word-count" className="text-[15px] leading-relaxed">
              Bạn đang thuộc <strong>{words.length} từ</strong>
              {dueCount > 0 && (
                <>
                  , trong đó <strong>{dueCount} từ</strong> đến lúc ôn lại
                </>
              )}
              . AI sẽ đưa chúng vào một truyện mới ở mức HSK {level}.
            </p>
          </div>
          <Choice
            label="Bối cảnh"
            value={setting}
            onChange={setSetting}
            options={[
              { value: 'truong_an', label: 'Trường An thời Đường' },
              { value: 'modern', label: 'Đời thường ngày nay' },
            ]}
          />
          <Choice
            label="Độ dài"
            value={length}
            onChange={setLength}
            options={[
              { value: 'short', label: `Ngắn, ôn ${FOCUS_COUNT.short} từ` },
              { value: 'medium', label: `Vừa, ôn ${FOCUS_COUNT.medium} từ` },
            ]}
          />
          <button
            type="button"
            data-testid="story-create-btn"
            disabled={loading}
            onClick={() => void create()}
            className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#A33325] px-4 text-base font-bold text-[#FFFDF8] hover:bg-[#8E2323] disabled:cursor-wait disabled:opacity-60"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {loading ? 'AI đang viết truyện…' : 'Viết truyện cho tôi'}
          </button>
          {error && (
            <p role="alert" className="text-sm font-semibold text-[#A33325]">
              {error}
            </p>
          )}
        </div>
      )}

      {stories.length > 0 && (
        <section className="mt-6">
          <h2 className="mb-1.5 text-sm font-bold">Truyện đã viết</h2>
          <ul className="divide-y divide-[#C88A2E]/30 rounded-xl border border-[#C88A2E]/50 bg-[#FFFDF8]">
            {stories.map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  data-testid="story-shelf-item"
                  onClick={() => setOpenId(s.id)}
                  className="flex min-h-14 w-full cursor-pointer items-center gap-3 px-4 py-2 text-left hover:bg-[#F8ECD2]"
                >
                  <span className="min-w-0 flex-1">
                    <span lang="zh" className="block truncate font-hanzi text-lg leading-snug">
                      {s.titleHanzi}
                    </span>
                    <span className="block truncate text-[13px] text-[#6B4C35]">
                      {s.titleVi} · HSK {s.hskLevel} · {new Date(s.date).toLocaleDateString('vi-VN')}
                    </span>
                  </span>
                  {s.finished && <Check className="h-4 w-4 shrink-0 text-[#2F5233]" aria-label="Đã đọc xong" />}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </StudyDialog>
  );
}

function StoryReader({
  story,
  words: currentWords,
  speed,
  onBack,
  onClose,
  onFinish,
  onReviewed,
}: {
  story: SavedStory;
  words: LearnedWord[];
  speed: SpeechSpeed;
  onBack: () => void;
  onClose: () => void;
  onFinish: () => void;
  onReviewed: () => void;
}) {
  // Fixed while the story is open: saving a review changes which words count as known.
  const [words] = useState(currentWords);
  const [byLine, setByLine] = useState(false);
  const [selected, setSelected] = useState<WordInfo | null>(null);
  const [playing, setPlaying] = useState<number | null>(null);
  const stopRef = useRef<(() => void) | null>(null);
  useEffect(() => () => stopRef.current?.(), []);

  const dictionary = useMemo(() => {
    const map = new Map<string, WordInfo>();
    for (const c of HSK_MASTER_2400_DECK) {
      if (!map.has(c.hanzi)) map.set(c.hanzi, { hanzi: c.hanzi, pinyin: c.pinyin, meaning: c.meaning, kind: 'new' });
    }
    for (const w of story.newWords) map.set(w.hanzi, { hanzi: w.hanzi, pinyin: w.pinyin, meaning: w.vi, kind: 'new' });
    for (const w of words) map.set(w.hanzi, { hanzi: w.hanzi, pinyin: w.pinyin, meaning: w.meaning, kind: 'known' });
    for (const [hanzi, name] of NAMES) map.set(hanzi, { hanzi, pinyin: '', meaning: `${name} (tên người)`, kind: 'name' });
    return map;
  }, [story, words]);

  const sentences = useMemo(
    () => story.sentences.map((s) => ({ ...s, tokens: segmentText(s.hanzi, dictionary) })),
    [story, dictionary]
  );
  const focus = new Set(story.focusWords);
  const tokens = sentences.flatMap((s) => s.tokens);
  const text = story.sentences.map((s) => s.hanzi).join('');
  const usedFocus = story.focusWords.filter((w) => text.includes(w));
  const share = knownShare(tokens, (w) => dictionary.get(w)?.kind !== 'new');
  const paragraphs = [...new Set(sentences.map((s) => s.paragraph))];

  const stop = () => {
    stopRef.current?.();
    stopRef.current = null;
    setPlaying(null);
  };
  const play = (from: number, to = sentences.length) => {
    stop();
    stopRef.current = speakLines(
      sentences.slice(from, to).map((s) => ({ text: s.hanzi })),
      speed,
      { onLine: (i) => setPlaying(from + i), onDone: () => setPlaying(null) }
    );
  };

  const renderTokens = (index: number) =>
    sentences[index].tokens.map((token, i) => {
      const info = token.word ? dictionary.get(token.word) : undefined;
      if (!info) return <span key={i}>{token.text}</span>;
      const mark = focus.has(info.hanzi)
        ? 'border-b-2 border-[#C88A2E]'
        : info.kind === 'new'
          ? 'border-b-2 border-dotted border-[#8E2323]'
          : 'border-b-2 border-transparent';
      return (
        <button
          key={i}
          type="button"
          data-word={info.hanzi}
          onClick={() => setSelected(info)}
          className={`cursor-pointer rounded-t-sm hover:bg-[#F5DFA8] ${mark} ${selected?.hanzi === info.hanzi ? 'bg-[#F5DFA8]' : ''}`}
        >
          {token.text}
        </button>
      );
    });

  return (
    <StudyDialog
      title="Truyện từ vốn từ của bạn"
      testId="story-reader"
      onClose={onClose}
      footer={
        <div className="flex min-h-11 items-center gap-2">
          {selected ? (
            <>
              <p data-testid="story-word-card" className="min-w-0 flex-1 text-sm leading-snug" aria-live="polite">
                <span lang="zh" className="mr-2 font-hanzi text-xl">
                  {selected.hanzi}
                </span>
                <span className="text-[#2F5233]">{selected.pinyin}</span>
                <span className="block text-[#4A301F]">{selected.meaning}</span>
              </p>
              <button
                type="button"
                aria-label={`Nghe ${selected.hanzi}`}
                onClick={() => {
                  stop();
                  speakChinese(selected.hanzi, speed);
                }}
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#C88A2E]/50 bg-[#F5E8CD]"
              >
                <Volume2 className="h-4 w-4 text-[#A33325]" />
              </button>
            </>
          ) : (
            <p className="text-sm text-[#5C3D24]">Bấm vào một từ để xem nghĩa.</p>
          )}
        </div>
      }
    >
      <button
        type="button"
        data-testid="story-back"
        onClick={onBack}
        className="-ml-2 inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-lg px-2 text-sm font-bold text-[#5C3D24] hover:bg-[#EFE0C2]"
      >
        <ChevronLeft className="h-4 w-4" /> Các truyện khác
      </button>
      <h2 lang="zh" className="font-hanzi text-3xl leading-tight">
        {story.titleHanzi}
      </h2>
      <p className="mt-1 text-sm text-[#5C3D24]">{story.titleVi}</p>
      <p data-testid="story-coverage" className="mt-2 text-[13px] leading-relaxed text-[#5C3D24]">
        Bạn đã biết khoảng {share}% chữ trong truyện. Ôn lại {usedFocus.length} từ{' '}
        <span className="border-b-2 border-[#C88A2E]">gạch vàng</span>; từ{' '}
        <span className="border-b-2 border-dotted border-[#8E2323]">chấm đỏ</span> là từ mới.
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          data-testid="story-play"
          onClick={() => (playing === null ? play(0) : stop())}
          className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-lg bg-[#A33325] px-4 text-sm font-bold text-[#FFFDF8] hover:bg-[#8E2323]"
        >
          {playing === null ? <Play className="h-4 w-4" /> : <Square className="h-4 w-4" />}
          {playing === null ? 'Nghe cả truyện' : 'Dừng'}
        </button>
        <button
          type="button"
          data-testid="story-by-line"
          aria-pressed={byLine}
          onClick={() => setByLine((v) => !v)}
          className={`min-h-11 cursor-pointer rounded-lg border-2 px-3 text-sm font-semibold ${byLine ? 'border-[#8E2323] bg-[#FFF3D6]' : 'border-[#B87D28]/40 bg-[#FFFDF8]'}`}
        >
          Hiện pinyin và nghĩa
        </button>
      </div>

      <div className="mt-4 space-y-4">
        {paragraphs.map((p) => (
          <div key={p} className={byLine ? 'space-y-3' : 'text-[22px] leading-[2]'}>
            {sentences.map((s, i) => {
              if (s.paragraph !== p) return null;
              const active = playing === i ? 'bg-[#F8E7BE]' : '';
              return byLine ? (
                <div key={i} className={`flex items-start gap-2 rounded-lg ${active}`}>
                  <button
                    type="button"
                    aria-label={`Nghe câu ${i + 1}`}
                    onClick={() => play(i, i + 1)}
                    className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg hover:bg-[#EFE0C2]"
                  >
                    <Volume2 className="h-4 w-4 text-[#A33325]" />
                  </button>
                  <div>
                    <p lang="zh" className="font-hanzi text-[22px] leading-relaxed">
                      {renderTokens(i)}
                    </p>
                    <p className="text-sm text-[#2F5233]">{s.pinyin}</p>
                    <p className="text-sm text-[#4A301F]">{s.vi}</p>
                  </div>
                </div>
              ) : (
                <span key={i} lang="zh" className={`font-hanzi ${active}`}>
                  {renderTokens(i)}
                </span>
              );
            })}
          </div>
        ))}
      </div>

      <StoryQuestions questions={story.questions} />
      <WordReview story={story} words={words.filter((w) => usedFocus.includes(w.hanzi))} onSaved={onReviewed} onFinish={onFinish} />
    </StudyDialog>
  );
}

function StoryQuestions({ questions }: { questions: StoryQuestion[] }) {
  const shuffled = useMemo(() => questions.map((q) => shuffleChoice(q, q.questionVi)), [questions]);
  const [picked, setPicked] = useState<Record<number, number>>({});
  if (shuffled.length === 0) return null;
  return (
    <section className="mt-7">
      <h3 className="font-display text-xl font-bold">Bạn hiểu truyện tới đâu?</h3>
      <ol className="mt-2 space-y-4">
        {shuffled.map((q, qi) => {
          const choice = picked[qi];
          const answered = choice !== undefined;
          return (
            <li key={qi}>
              <p className="text-[15px] font-bold">
                {qi + 1}. {q.questionVi}
              </p>
              <div className="mt-1.5 grid gap-1.5">
                {q.options.map((option, i) => {
                  const right = answered && i === q.correctIndex;
                  const wrong = answered && i === choice && !right;
                  return (
                    <button
                      key={option}
                      type="button"
                      data-testid={`story-q${qi}-o${i}`}
                      disabled={answered}
                      onClick={() => setPicked((prev) => ({ ...prev, [qi]: i }))}
                      className={`min-h-11 rounded-lg border-2 px-3 py-2 text-left text-[15px] leading-snug ${
                        right
                          ? 'border-[#2F5233] bg-[#E6F0E4]'
                          : wrong
                            ? 'border-[#A33325] bg-[#FBE3DC]'
                            : 'border-[#B87D28]/40 bg-[#FFFDF8] enabled:cursor-pointer enabled:hover:bg-[#F8ECD2]'
                      }`}
                    >
                      {option}
                      {right && <span className="font-bold text-[#2F5233]"> · Đáp án đúng</span>}
                      {wrong && <span className="font-bold text-[#8E2323]"> · Bạn chọn</span>}
                    </button>
                  );
                })}
              </div>
              {answered && q.explanationVi && <p className="mt-1.5 text-sm leading-relaxed text-[#4A301F]">{q.explanationVi}</p>}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** Turns the reading into a flashcard review: forgotten words come back soon, the others move on. */
function WordReview({
  story,
  words,
  onSaved,
  onFinish,
}: {
  story: SavedStory;
  words: LearnedWord[];
  onSaved: () => void;
  onFinish: () => void;
}) {
  const { user } = useFirebase();
  const [forgotten, setForgotten] = useState<ReadonlySet<string>>(new Set());
  const [saved, setSaved] = useState(false);

  const toggle = (id: string) =>
    setForgotten((prev) => {
      const next = new Set(prev);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  const save = () => {
    const now = Date.now();
    const deck = loadSrsState();
    let reviewed = 0;
    for (const word of words) {
      const prev = deck[word.id];
      const failed = forgotten.has(word.id);
      // Remembering a card before its day would push it too far away.
      if (!failed && prev && prev.dueAt > now) continue;
      const next = reviewSrsCard(prev, word.id, failed ? 'again' : 'good', now);
      deck[word.id] = next;
      reviewed += 1;
      if (user?.uid && user.emailVerified) void saveCloudSrsCard(user.uid, next, Boolean(prev)).catch(() => {});
    }
    saveSrsState(deck);
    if (reviewed > 0) logActivity('reviews', reviewed);
    setSaved(true);
    onSaved();
    onFinish();
  };

  return (
    <section className="mb-2 mt-7">
      <h3 className="font-display text-xl font-bold">Từ nào bạn đã quên?</h3>
      {saved ? (
        <p data-testid="story-review-saved" role="status" className="mt-2 text-[15px] leading-relaxed text-[#2F5233]">
          Đã ghi vào lịch ôn thẻ nhớ.{' '}
          {forgotten.size > 0 ? `${forgotten.size} từ bạn quên sẽ quay lại sớm.` : 'Bạn nhớ hết các từ trong truyện.'}
        </p>
      ) : (
        <>
          <p className="mt-1 text-sm text-[#5C3D24]">Bấm vào từ bạn phải xem nghĩa. Những từ còn lại được tính là nhớ.</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {words.map((w) => (
              <button
                key={w.id}
                type="button"
                data-testid="story-review-word"
                aria-pressed={forgotten.has(w.id)}
                onClick={() => toggle(w.id)}
                className={`inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-lg border-2 px-3 font-hanzi text-xl ${
                  forgotten.has(w.id) ? 'border-[#A33325] bg-[#FBE3DC]' : 'border-[#B87D28]/40 bg-[#FFFDF8]'
                }`}
              >
                {w.hanzi}
                {forgotten.has(w.id) && <RotateCcw className="h-3.5 w-3.5 text-[#A33325]" aria-label="Đã quên" />}
              </button>
            ))}
          </div>
          <button
            type="button"
            data-testid="story-finish-btn"
            onClick={save}
            className="mt-3 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#A33325] px-4 text-base font-bold text-[#FFFDF8] hover:bg-[#8E2323]"
          >
            <Check className="h-4 w-4 shrink-0" /> Đọc xong, ghi vào lịch ôn
            {!story.finished && <span className="shrink-0 text-sm font-semibold">+{FINISH_REWARD}<span className="hidden sm:inline"> Danh vọng</span></span>}
          </button>
        </>
      )}
    </section>
  );
}
