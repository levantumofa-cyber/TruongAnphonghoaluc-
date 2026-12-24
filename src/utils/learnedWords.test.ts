import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanStory, validateStoryPayload } from '../../server/geminiStory.ts';
import { HSK_MASTER_2400_DECK } from '../data/hskMasterDeck';
import { collectLearnedWords, knownShare, pickFocusWords, segmentText, storyLevelFor } from './learnedWords';
import { reviewSrsCard } from './srsEngine';

const NOW = 1_800_000_000_000;
const DAY = 86_400_000;
const base = { deck: HSK_MASTER_2400_DECK, customCards: [], srs: {}, completedEpisodeIds: [], placementLevel: null, now: NOW };

test('a new learner has no learned words', () => {
  assert.equal(collectLearnedWords(base).length, 0);
});

test('finished episodes and mastered levels count, the recommended level does not', () => {
  const one = collectLearnedWords({ ...base, completedEpisodeIds: [13] });
  assert.ok(one.length >= 10 && one.every((w) => w.hskLevel === 2), 'episode 13 is HSK 2 Hồi 1');
  const placed = collectLearnedWords({ ...base, placementLevel: 3 });
  assert.deepEqual([...new Set(placed.map((w) => w.hskLevel))].sort(), [1, 2]);
});

test('a forgotten card stops counting as known until it is remembered', () => {
  const id = 'hsk1-茶';
  const good = reviewSrsCard(undefined, id, 'good', NOW - 5 * DAY);
  const forgot = reviewSrsCard(good, id, 'again', NOW - DAY);
  const find = (state: typeof good) =>
    collectLearnedWords({ ...base, completedEpisodeIds: Array.from({ length: 12 }, (_, i) => i + 1), srs: { [id]: state } }).find((w) => w.hanzi === '茶');
  assert.equal(find(good)?.due, true);
  assert.equal(find(forgot), undefined);
});

test('focus words are due cards first and rotate between stories', () => {
  const srs = Object.fromEntries(['茶', '水', '书'].map((h) => [`hsk1-${h}`, reviewSrsCard(undefined, `hsk1-${h}`, 'good', NOW - 5 * DAY)]));
  const words = collectLearnedWords({ ...base, completedEpisodeIds: [1, 2, 3], srs });
  const first = pickFocusWords(words, 3).map((w) => w.hanzi);
  assert.deepEqual([...first].sort(), ['书', '水', '茶'].sort());
  const second = pickFocusWords(words, 3, new Set(first)).map((w) => w.hanzi);
  assert.ok(second.every((w) => !first.includes(w)));
});

test('pronouns and particles do not take the place of words worth reviewing', () => {
  const words = collectLearnedWords({ ...base, completedEpisodeIds: [1, 2] });
  const focus = pickFocusWords(words, 8).map((w) => w.hanzi);
  assert.equal(focus.length, 8);
  assert.ok(!focus.some((w) => ['我', '你', '他', '她', '我们', '这', '那', '哪'].includes(w)), focus.join(' '));
});

test('the story level needs enough words of that level', () => {
  const words = collectLearnedWords({ ...base, completedEpisodeIds: [1, 2] });
  assert.equal(storyLevelFor(words), 1);
  assert.equal(storyLevelFor(collectLearnedWords({ ...base, placementLevel: 5 })), 4);
});

test('text is split by the longest word and coverage counts characters', () => {
  const dict = new Set(['我', '喜欢', '喝', '茶', '喜']);
  const tokens = segmentText('我喜欢喝茶，对。', dict);
  assert.deepEqual(tokens.map((t) => t.text), ['我', '喜欢', '喝', '茶', '，对。']);
  assert.equal(knownShare(tokens, () => true), 83);
  assert.equal(knownShare([], () => true), 0);
});

test('story requests are cleaned and need real words', () => {
  assert.equal(validateStoryPayload(null).ok, false);
  assert.equal(validateStoryPayload({ focusWords: ['茶', 'hack', ''] }).ok, false);
  const ok = validateStoryPayload({ hskLevel: 2, focusWords: ['茶', '水', '书', '茶'], knownWords: ['我', 5], setting: 'x', length: 'medium' });
  assert.ok(ok.ok);
  if (ok.ok) {
    assert.deepEqual(ok.data.focusWords, ['茶', '水', '书']);
    assert.deepEqual(ok.data.knownWords, ['我']);
    assert.equal(ok.data.setting, 'truong_an');
  }
});

test('broken parts of an AI story are dropped and an empty story is an error', () => {
  const s = (paragraph: number, hanzi: string) => ({ paragraph, hanzi, pinyin: 'x', vi: 'y' });
  const q = (options: string[], correctIndex: number) => ({ questionVi: 'Ai?', options, correctIndex, explanationVi: '' });
  const story = cleanStory({
    titleHanzi: '茶',
    sentences: [s(1, '我喝茶。'), s(2, '他也喝。'), s(1, '很好。'), s(3, 'no hanzi')],
    newWords: [{ hanzi: '也', pinyin: 'yě', vi: 'cũng' }, { hanzi: '飞机', pinyin: 'fēijī', vi: 'máy bay' }],
    questions: [q(['a', 'b', 'c'], 2), q(['a', 'a', 'c'], 0), q(['a', 'b', 'c'], 3)],
  });
  assert.deepEqual(story.sentences.map((x) => x.paragraph), [1, 2, 2], 'paragraphs never go backwards');
  assert.deepEqual(story.newWords.map((w) => w.hanzi), ['也']);
  assert.equal(story.questions.length, 1);
  assert.throws(() => cleanStory({ sentences: [s(1, '好。')] }));
});

test('the cast keeps its canonical names and the text stays simplified', () => {
  const story = cleanStory({
    titleHanzi: '長安茶館',
    titleVi: 'Lý Triều Tu uống trà',
    sentences: [
      { paragraph: 1, hanzi: '李朝修去茶馆。', pinyin: 'Lǐ CháoXiū qù cháguǎn.', vi: 'Lý Triều Tu đến quán trà.' },
      { paragraph: 1, hanzi: '那裡有很多人。', pinyin: 'Nàlǐ yǒu hěn duō rén.', vi: 'Ở đó có rất nhiều người.' },
      { paragraph: 1, hanzi: '裴昭璃笑了。', pinyin: 'Péi Zhāo Lí xiào le.', vi: 'Bùi Chiêu Li đã cười.' },
    ],
    questions: [{ questionVi: 'Ai cười?', options: ['Bùi Chiều Li', 'Lý Triều Tu', 'Cô giáo'], correctIndex: 0, explanationVi: '裴昭璃笑了' }],
  });
  assert.equal(story.titleHanzi, '长安茶馆');
  assert.equal(story.titleVi, 'Lý Triêu Tu uống trà');
  assert.deepEqual(story.sentences.map((s) => s.pinyin), ['Lǐ Zhāoxiū qù cháguǎn.', 'Nàlǐ yǒu hěn duō rén.', 'Péi Zhāolí xiào le.']);
  assert.equal(story.sentences[1].hanzi, '那里有很多人。');
  assert.equal(story.sentences[2].vi, 'Bùi Chiêu Ly đã cười.');
  assert.deepEqual(story.questions[0].options, ['Bùi Chiêu Ly', 'Lý Triêu Tu', 'Cô giáo']);
});
