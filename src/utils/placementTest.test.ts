import test from 'node:test';
import assert from 'node:assert/strict';
import { HSK_MASTER_2400_DECK } from '../data/hskMasterDeck';
import type { AnyHskLevel } from '../data/hskLevelBundles';
import { getPlacementSet } from '../data/placementQuestions';
import { getAnsweredQuestion, getPlacementQuestion, getPlacementStep, QUESTIONS_PER_LEVEL, type PlacementAnswer } from './placementTest';

const LEVELS: AnyHskLevel[] = [1, 2, 3, 4, 5, 6];

/** Plays a learner who gets `right[level]` questions right, then misses the rest. */
function play(start: AnyHskLevel, right: Partial<Record<AnyHskLevel, number>>) {
  const answers: PlacementAnswer[] = [];
  for (let guard = 0; guard < 40; guard += 1) {
    const step = getPlacementStep(start, answers);
    if (step.done) return { ...step, asked: answers.length };
    const correct = step.indexInLevel < (right[step.level] ?? 0);
    answers.push({ questionId: `${step.level}-${step.indexInLevel}`, level: step.level, picked: 0, correct });
  }
  throw new Error('placement test never ended');
}

test('a complete beginner lands on HSK 1 from any start', () => {
  for (const start of LEVELS) assert.equal(play(start, {}).level, 1);
  assert.equal(play(1, {}).asked, 3, 'stops after three misses');
});

test('every true level is found from every start', () => {
  for (const start of LEVELS) {
    for (const truth of LEVELS) {
      const right = Object.fromEntries(LEVELS.filter((l) => l < truth).map((l) => [l, 5]));
      assert.equal(play(start, right).level, truth, `start ${start}, true level ${truth}`);
    }
  }
});

test('three right out of five places the learner at that level', () => {
  const result = play(3, { 3: 3 });
  assert.equal(result.level, 3);
  assert.deepEqual(result.scores, [{ level: 3, correct: 3, asked: 5, outcome: 'partial' }]);
});

test('passing HSK 6 reports that everything is mastered', () => {
  const result = play(5, { 5: 5, 6: 5 });
  assert.equal(result.level, 6);
  assert.equal(result.masteredAll, true);
  assert.equal(play(5, { 5: 5, 6: 3 }).masteredAll, false);
});

test('question sets are complete, unique and taught at their level', () => {
  const ids = new Set<string>();
  const slots = [0, 0, 0, 0];
  for (const level of LEVELS) {
    const deck = new Set(HSK_MASTER_2400_DECK.filter((c) => c.hskLevel === level).map((c) => c.hanzi));
    for (const attempt of [0, 1]) {
      const set = getPlacementSet(level, attempt);
      const silent = getPlacementSet(level, attempt, false);
      assert.equal(set.length, QUESTIONS_PER_LEVEL);
      assert.equal(new Set(set.slice(0, 3).map((q) => q.skill)).size, 3, 'three misses cover three skills');
      assert.equal(new Set(set.map((q) => q.skill)).size, 4);
      assert.deepEqual(silent.map((q, i) => q.id === set[i].id), set.map((q) => q.skill !== 'listening'), 'only the spoken question is swapped');
      [...set, ...silent.filter((q) => !set.some((x) => x.id === q.id))].forEach((q) => {
        ids.add(q.id);
        assert.equal(new Set(q.options).size, 4, q.id);
        if (q.skill === 'word') assert.ok(deck.has(q.text), `${q.text} is not an HSK ${level} word in the app`);
        if (q.skill === 'grammar') assert.ok(q.text.includes('＿＿'), q.id);
        if (q.skill === 'listening') assert.ok(q.lines?.length && q.lines.every((l) => l.text.length <= 220 && q.text.includes(l.text)), q.id);
        else assert.equal(Boolean(q.pinyin), level <= 2, q.id);
        const shown = getAnsweredQuestion({ questionId: q.id, level, picked: 0, correct: false }, attempt);
        assert.ok(shown);
        assert.equal(shown.options[shown.correctIndex], q.options[0], q.id);
        slots[shown.correctIndex] += 1;
      });
    }
  }
  assert.equal(ids.size, 72);
  assert.equal(getPlacementQuestion(1, 2, 0).skill, 'listening');
  assert.equal(getPlacementQuestion(1, 2, 0, false).skill, 'word');
  assert.ok(Math.min(...slots) >= 8, `answers are spread over A–D: ${slots}`);
});
