import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { getEpisodeBackdrop } from '../data/episodeBackdrops';
import { FINAL_EXAM_QUIZ, HSK1_EPISODES, MIDTERM_EXAM_QUIZ } from '../data/changanData';
import { DEFAULT_HEROINE_BONDS } from '../data/heroinesData';
import {
  addHeroineBond,
  buildMarkdownSummary,
  clampProgress,
  evaluateSocraticAnswer,
  formatTeaTimer,
  getBondStage,
  getHanziOriginByText,
  getMilestoneExamReward,
  getNextOriginStage,
  getNextVNIndex,
  getProgressForSceneIndex,
  getRankByReputation,
  getSceneIndexFromProgress,
  gradeChapterQuiz,
} from './learningEngine';

test('timeline progress clamps and maps cleanly to 4 comic scenes across all 12 HSK 1 episodes', () => {
  assert.equal(HSK1_EPISODES.length, 12);
  assert.equal(clampProgress(-12), 0);
  assert.equal(clampProgress(145), 100);
  assert.equal(getSceneIndexFromProgress(0, 4), 0);
  assert.equal(getSceneIndexFromProgress(24, 4), 0);
  assert.equal(getSceneIndexFromProgress(26, 4), 1);
  assert.equal(getSceneIndexFromProgress(55, 4), 2);
  assert.equal(getSceneIndexFromProgress(100, 4), 3);
});

test('getProgressForSceneIndex round-trips back to the same scene index', () => {
  for (let i = 0; i < 4; i += 1) {
    const progress = getProgressForSceneIndex(i, 4);
    assert.equal(getSceneIndexFromProgress(progress, 4), i);
  }
});

test('getRankByReputation ascends through Tang Dynasty official ranks', () => {
  assert.equal(getRankByReputation(0).title, 'Cửu phẩm Lục sự');
  assert.equal(getRankByReputation(60).title, 'Bát phẩm Thư lại');
  assert.equal(getRankByReputation(120).title, 'Thất phẩm Phán quan');
  assert.equal(getRankByReputation(180).title, 'Ngũ phẩm Khâm sai');
});

test('getBondStage and addHeroineBond track Tâm Ý milestones and clamp at 100', () => {
  assert.equal(getBondStage(20).label, 'Sơ kiến');
  assert.equal(getBondStage(20).unlockedHeartToHeart, false);
  assert.equal(getBondStage(35).label, 'Tri âm');
  assert.equal(getBondStage(35).unlockedHeartToHeart, true);
  assert.equal(getBondStage(65).label, 'Tâm đầu ý hợp');
  assert.equal(getBondStage(95).label, 'Sinh tử tương tùy');

  const updated = addHeroineBond(DEFAULT_HEROINE_BONDS, 'pei_zhaoli', 15);
  assert.equal(updated.pei_zhaoli, 35);
  const capped = addHeroineBond(updated, 'pei_zhaoli', 999);
  assert.equal(capped.pei_zhaoli, 100);
});

test('getMilestoneExamReward grants +50 for midterm and +100 + HSK 2 unlock for final', () => {
  const mid = getMilestoneExamReward('midterm');
  assert.equal(mid.bonusReputation, 50);
  assert.equal(mid.badgeTitle, 'Lục Sự Thạo Việc');
  assert.equal(mid.unlocksHsk2, false);

  const fin = getMilestoneExamReward('final');
  assert.equal(fin.bonusReputation, 100);
  assert.equal(fin.unlocksHsk2, true);
});

test('evaluateSocraticAnswer never reveals answer on wrong attempts and escalates hints', () => {
  const firstWrong = evaluateSocraticAnswer(1, 0, 0);
  assert.equal(firstWrong.isCorrect, false);
  assert.equal(firstWrong.mood, 'thinking');
  assert.equal(firstWrong.hintLevel, 1);
  assert.equal(firstWrong.revealAnswer, false);
  assert.equal(firstWrong.reputationDelta, 0);

  const secondWrong = evaluateSocraticAnswer(2, 0, 1);
  assert.equal(secondWrong.isCorrect, false);
  assert.equal(secondWrong.hintLevel, 2);
  assert.equal(secondWrong.revealAnswer, false);

  const correct = evaluateSocraticAnswer(0, 0, 1);
  assert.equal(correct.isCorrect, true);
  assert.equal(correct.mood, 'praise');
  assert.equal(correct.reputationDelta, 20);
});

test('gradeChapterQuiz grades midterm and final exam quizzes accurately', () => {
  const passMid = gradeChapterQuiz({ m1: 1, m2: 1, m3: 0 }, MIDTERM_EXAM_QUIZ);
  assert.equal(passMid.score, 2);
  assert.equal(passMid.passed, true);

  const passFinal = gradeChapterQuiz({ f1: 0, f2: 1, f3: 1 }, FINAL_EXAM_QUIZ);
  assert.equal(passFinal.score, 3);
  assert.equal(passFinal.passed, true);
});

test('formatTeaTimer and getNextVNIndex stay within safe bounds', () => {
  assert.equal(formatTeaTimer(1200), '20:00');
  assert.equal(formatTeaTimer(65), '01:05');
  assert.equal(getNextVNIndex(0, 'prev', 3), 0);
  assert.equal(getNextVNIndex(0, 'next', 3), 1);
  assert.equal(getNextVNIndex(2, 'next', 3), 2);
});

test('getHanziOriginByText and getNextOriginStage work reliably', () => {
  assert.equal(getHanziOriginByText('喝茶').char, '茶');
  assert.equal(getHanziOriginByText('请问').char, '问');
  assert.equal(getNextOriginStage(0, 'next'), 1);
  assert.equal(getNextOriginStage(2, 'next'), 2);
});

test('buildMarkdownSummary formats Lý Triêu Tu, 12 episodes, 2 exams, and Tâm Ý heroines', () => {
  const md = buildMarkdownSummary({
    reputation: 120,
    activeEpisodeId: 12,
    unlockedEpisode: 12,
    completedEpisodeIds: [1, 2, 3],
    masteredPhrases: ['你好 (nǐ hǎo) — Xin chào', '升官 (shēngguān) — Thăng quan tiến chức'],
    teaMinutesElapsed: 18,
    activeHeroineId: 'pei_zhaoli',
    heroineBonds: { ...DEFAULT_HEROINE_BONDS, pei_zhaoli: 35 },
    midtermPassed: true,
    finalPassed: false,
  });
  assert.ok(md.includes('Lý Triêu Tu'));
  assert.ok(md.includes('Thất phẩm Phán quan'));
  assert.ok(md.includes('3/12 hồi'));
  assert.ok(md.includes('Lục Sự Thạo Việc'));
  assert.ok(md.includes('Bùi Chiêu Ly'));
  assert.ok(md.includes('Hồi 12: Đêm Giao Thừa Thăng Phẩm & Mật Chiếu HSK 2'));
});

test('all 12 HSK 1 episodes have Socratic challenges and all 5 heroines have bespoke artworks & dialogues', async () => {
  const { EPISODE_CHALLENGES } = await import('../data/episodeChallenges');
  const { HEROINES, PROTAGONIST } = await import('../data/heroinesData');

  assert.equal(Object.keys(EPISODE_CHALLENGES).length, 12);
  for (let i = 1; i <= 12; i += 1) {
    const ch = EPISODE_CHALLENGES[i];
    assert.ok(ch && ch.options.length === 3);
    assert.ok(ch.hintStep1.length > 5 && ch.hintStep2.length > 5);
  }

  assert.ok(PROTAGONIST.portraitUrl.startsWith('/assets/aistudio/'));
  assert.equal(HEROINES.length, 5);
  for (const h of HEROINES) {
    assert.ok(h.portraitUrl.startsWith('/assets/aistudio/'));
    assert.equal(h.unlockedInHsk1, true);
    assert.ok(h.dialogueSteps.length >= 3);
  }
});

test('7 cute comics, 4 Tang scenes, 3 relics, and 6 HSK 2 Phủ Doãn Kỳ Án episodes are fully wired', async () => {
  const {
    TANG_COMIC_PAGES,
    TANG_SCENES,
    TANG_RELICS,
    getComicPageForEpisode,
    getSceneForEpisode,
    getRelicForEpisode,
  } = await import('../data/worldAssets');
  const { HSK2_EPISODES, HSK2_CHALLENGES, HSK2_EXAM_QUIZ, HSK2_VN_STEPS } = await import(
    '../data/hsk2Data'
  );
  const { getEpisodeChallenge } = await import('../data/episodeChallenges');
  await (await import('../data/hskLevelBundles')).loadHskLevel(2);

  assert.equal(TANG_COMIC_PAGES.length, 7);
  assert.equal(TANG_SCENES.length, 4);
  assert.equal(TANG_RELICS.length, 3);
  for (const comic of TANG_COMIC_PAGES) {
    assert.ok(comic.imageUrl.startsWith('/assets/changan/'));
    assert.ok(comic.openingSpeech.length > 0 && comic.openingThought.length > 0);
  }
  for (const s of TANG_SCENES) {
    assert.ok(s.imageUrl.startsWith('/assets/changan/'));
    assert.ok(s.secondaryImageUrl.startsWith('/assets/changan/'));
  }
  for (const r of TANG_RELICS) {
    assert.ok(r.imageUrl.startsWith('/assets/changan/'));
  }

  assert.equal(HSK2_EPISODES.length, 12);
  assert.equal(HSK2_EXAM_QUIZ.length, 3);
  assert.equal(HSK2_VN_STEPS.length, 3);
  assert.equal(getMilestoneExamReward('hsk2').bonusReputation, 120);

  for (let epId = 1; epId <= 24; epId += 1) {
    assert.ok(getComicPageForEpisode(epId).imageUrl.startsWith('/assets/changan/'));
    assert.ok(getSceneForEpisode(epId).imageUrl.startsWith('/assets/changan/'));
    assert.ok(getRelicForEpisode(epId).imageUrl.startsWith('/assets/changan/'));
    const ch = getEpisodeChallenge(epId);
    assert.equal(ch.episodeId, epId);
    assert.equal(ch.dialogue.length, 3);
  }
  assert.equal(Object.keys(HSK2_CHALLENGES).length, 12);
});

test('studioEngine tokenizes sentences, provides 2-step hints, has 6 complete roleplay profiles, and tracks mistakes', async () => {
  const {
    ROLEPLAY_PROFILES,
    tokenizeChineseSentence,
    buildShuffledTiles,
    evaluateSentenceOrder,
    addMistakeRecord,
    removeMistakeRecord,
  } = await import('./studioEngine');

  assert.equal(ROLEPLAY_PROFILES.length, 6);
  for (const profile of ROLEPLAY_PROFILES) {
    assert.ok(profile.name.length > 0);
    assert.ok(profile.tone.length > 0);
    assert.ok(profile.starterHanzi.length > 0);
    assert.ok(profile.starterPinyin.length > 0);
    assert.ok(profile.starterVi.length > 0);
  }

  const tokens = tokenizeChineseSentence('你好！你是新来的录事吗？');
  assert.ok(tokens.length >= 3);
  const tiles = buildShuffledTiles(tokens, () => 0.25);
  assert.equal(tiles.length, tokens.length);

  const wrong1 = evaluateSentenceOrder([{ id: 'x', text: '错' }], tokens, 0);
  assert.equal(wrong1.isCorrect, false);
  assert.equal(wrong1.hintLevel, 1);
  assert.ok(wrong1.hintText.includes(tokens[0]));

  const wrong2 = evaluateSentenceOrder([{ id: 'x', text: '错' }], tokens, 1);
  assert.equal(wrong2.isCorrect, false);
  assert.equal(wrong2.hintLevel, 2);
  assert.ok(wrong2.hintText.includes(tokens[1]));

  const right = evaluateSentenceOrder(
    tokens.map((text, idx) => ({ id: `${idx}`, text })),
    tokens,
    2
  );
  assert.equal(right.isCorrect, true);
  assert.equal(right.hintLevel, 0);

  let mistakes = addMistakeRecord([], {
    course: 'HSK 1',
    chapterId: 2,
    chapterTitle: 'Hồi 2',
    prompt: 'Đây là sách của ai?',
    wrongOption: '这是什么谁的？',
    correctOption: '这是谁的书？',
    hints: ['Gợi ý 1'],
  });
  assert.equal(mistakes.length, 1);
  assert.equal(mistakes[0].wrongCount, 1);

  mistakes = addMistakeRecord(mistakes, {
    course: 'HSK 1',
    chapterId: 2,
    chapterTitle: 'Hồi 2',
    prompt: 'Đây là sách của ai?',
    wrongOption: '谁这是的书？',
    correctOption: '这是谁的书？',
    hints: ['Gợi ý 1'],
  });
  assert.equal(mistakes.length, 1);
  assert.equal(mistakes[0].wrongCount, 2);

  mistakes = removeMistakeRecord(mistakes, mistakes[0].id);
  assert.equal(mistakes.length, 0);
});

test('interactiveComicPages defines all 5 multi-layout comic pages, 17 hotspot panels, ambient moods, vocab cards, and episode mapping', async () => {
  const { INTERACTIVE_COMIC_PAGES, wrapComicPanelIndex, getComicStoryPageForEpisode } =
    await import('../data/interactiveComicPages');

  assert.equal(INTERACTIVE_COMIC_PAGES.length, 5);
  assert.deepEqual(
    INTERACTIVE_COMIC_PAGES.map((p) => p.panels.length),
    [4, 3, 3, 4, 3]
  );

  for (const page of INTERACTIVE_COMIC_PAGES) {
    assert.ok(page.image.startsWith('/assets/aistudio/comic-page-'));
    for (const panel of page.panels) {
      assert.ok(panel.label.length > 0);
      assert.ok(panel.speaker.length > 0);
      assert.ok(panel.hanzi.length > 0);
      assert.ok(panel.pinyin.length > 0);
      assert.ok(panel.vi.length > 0);
      assert.ok(['lantern', 'leaf', 'snow'].includes(panel.ambientType));
      assert.ok(panel.box.left.endsWith('%') && panel.box.width.endsWith('%'));
      assert.equal(panel.vocab.length, 2);
      assert.ok(panel.beginner.hanzi.length > 0);
      assert.ok(panel.beginner.pinyin.length > 0);
      assert.ok(panel.beginner.vi.length > 0);
      assert.notEqual(panel.beginner.hanzi, panel.hanzi);
      assert.equal(panel.beginner.vocab.length, 2);
    }
  }

  // Page 5 Panel 2 is the circular golden jade medallion
  assert.equal(INTERACTIVE_COMIC_PAGES[4].panels[1].box.isCircle, true);

  assert.equal(wrapComicPanelIndex(0, -1, 4), 3);
  assert.equal(wrapComicPanelIndex(3, 1, 4), 0);
  assert.equal(getComicStoryPageForEpisode(1), 0);
  assert.equal(getComicStoryPageForEpisode(5), 1);
  assert.equal(getComicStoryPageForEpisode(8), 2);
  assert.equal(getComicStoryPageForEpisode(11), 3);
  assert.equal(getComicStoryPageForEpisode(14), 4);
});

test('ancientSfx exposes rustle & 3-stage slow bamboo scroll timings safely', async () => {
  const { ancientSfx, BAMBOO_SCROLL_TIMINGS } = await import('./ancientSound');

  assert.ok(BAMBOO_SCROLL_TIMINGS.rollInMs >= 550);
  assert.ok(BAMBOO_SCROLL_TIMINGS.coiledPauseMs >= 120);
  assert.ok(BAMBOO_SCROLL_TIMINGS.unrollOutMs >= 700);
  assert.equal(
    BAMBOO_SCROLL_TIMINGS.unrollStartMs,
    BAMBOO_SCROLL_TIMINGS.rollInMs + BAMBOO_SCROLL_TIMINGS.coiledPauseMs
  );
  assert.equal(
    BAMBOO_SCROLL_TIMINGS.totalMs,
    BAMBOO_SCROLL_TIMINGS.rollInMs +
      BAMBOO_SCROLL_TIMINGS.coiledPauseMs +
      BAMBOO_SCROLL_TIMINGS.unrollOutMs
  );

  // Must not throw in headless/Node environments without window.AudioContext
  assert.doesNotThrow(() => {
    ancientSfx.playPanelRustle();
    ancientSfx.playBambooRollIn();
    ancientSfx.playBambooUnrollOut();
    ancientSfx.playBambooFlip();
    ancientSfx.playChime(true);
  });
});

test('tangBgm provides 4 authentic Tang Dynasty pentatonic tracks and handles volume/ducking safely', async () => {
  const { TANG_BGM_TRACKS, getTangBgmTrackById, tangBgm } = await import('./tangBgm');

  assert.equal(TANG_BGM_TRACKS.length, 4);
  for (const track of TANG_BGM_TRACKS) {
    assert.ok(track.name.length > 0);
    assert.ok(track.hanzi.length > 0);
    assert.ok(track.instruments.length > 0);
    assert.ok(track.mood.length > 0);
    assert.ok(track.audioUrl.startsWith('/assets/audio/') && track.audioUrl.endsWith('.mp3'));
    assert.ok(track.attribution.length > 0);
    assert.ok(track.bpm >= 50 && track.bpm <= 85);
    assert.equal(getTangBgmTrackById(track.id).id, track.id);
  }

  assert.doesNotThrow(() => {
    tangBgm.setVolume(0.45);
    assert.equal(tangBgm.getState().volume, 0.45);
    tangBgm.selectTrack('tra_dinh_thu_nguyet', false);
    assert.equal(tangBgm.getState().trackId, 'tra_dinh_thu_nguyet');
    tangBgm.duckForSpeech(true);
    tangBgm.duckForSpeech(false);
    tangBgm.stop();
  });
});

test('HSK1_HOI1_EXTENDED defines 6 logical story comic scenes, mouth-anchored bubbles, 12 core vocab, 13 masterWords, 2 grammar formulas, and 4-skill pack', async () => {
  const {
    HSK1_HOI1_EXTENDED,
    getHoi1DialogueList,
    getHoi1VocabByHanzi,
    getHoi1SpeakerPortrait,
    getPrimaryStrokeChar,
  } = await import('../data/hoi1ExtendedData');

  assert.equal(HSK1_HOI1_EXTENDED.number, 1);
  assert.equal(HSK1_HOI1_EXTENDED.hskLevel, 1);
  assert.equal(HSK1_HOI1_EXTENDED.vocab12.length, 12);
  assert.equal(HSK1_HOI1_EXTENDED.masterWords?.length, 13);
  assert.equal(HSK1_HOI1_EXTENDED.grammar.length, 2);
  assert.equal(HSK1_HOI1_EXTENDED.storyPages.length, 6);
  assert.ok(HSK1_HOI1_EXTENDED.fourSkillPack);
  assert.equal(HSK1_HOI1_EXTENDED.fourSkillPack.hoi, 1);

  for (let i = 0; i < 6; i += 1) {
    const page = HSK1_HOI1_EXTENDED.storyPages[i];
    assert.equal(page.page, i + 1);
    assert.ok(page.image.startsWith('/assets/hoi1/'));
    assert.ok(page.panels.length >= 2 && page.panels.length <= 4);
    assert.ok(page.vocabFocus.length >= 3);
    for (const panel of page.panels) {
      assert.ok(panel.hanzi.length > 0 && panel.pinyin.length > 0 && panel.vi.length > 0);
      assert.ok(panel.bubbleAnchor, `Panel ${panel.panelId} must have mouth-anchored bubbleAnchor`);
      assert.ok(panel.bubbleAnchor.left >= 0 && panel.bubbleAnchor.left <= 85);
      assert.ok(panel.bubbleAnchor.top >= 0 && panel.bubbleAnchor.top <= 85);
      assert.ok(getHoi1SpeakerPortrait(panel.speaker).startsWith('/assets/aistudio/'));
    }
  }

  // Scene 2 logically introduces Shen Qingluan via bumping & picking up scrolls (对不起 / 没关系)
  assert.ok(HSK1_HOI1_EXTENDED.storyPages[1].panels[0].hanzi.includes('对不起'));
  assert.ok(HSK1_HOI1_EXTENDED.storyPages[1].panels[1].hanzi.includes('没关系'));

  assert.ok(getHoi1DialogueList().length >= 16);
  assert.equal(getHoi1VocabByHanzi('对不起').pinyin, 'duìbuqǐ');
  assert.equal(getHoi1VocabByHanzi('哪里').pinyin, 'nǎlǐ');
  assert.equal(getPrimaryStrokeChar('对不起'), '对');
  assert.ok(getHoi1SpeakerPortrait('Trương Phương Hà').includes('Tr__ng_Ph__ng_H_'));
  assert.ok(getHoi1SpeakerPortrait('Lâm Tú Anh').includes('L_m_T__Anh'));

  assert.equal(HSK1_HOI1_EXTENDED.challenge.options.length, 3);
  assert.equal(HSK1_HOI1_EXTENDED.challenge.correctIndex, 0);
  assert.equal(HSK1_HOI1_EXTENDED.challenge.hints.length, 2);
});

test('HSK1_HOI2_EXTENDED defines 6 logical story comic scenes (Hồi 2/12), mouth-anchored bubbles, 12 core vocab, 13 masterWords, 2 grammar formulas, and 4-skill pack', async () => {
  const { HSK1_HOI2_EXTENDED, getHoi2DialogueList } = await import('../data/hoi2ExtendedData');
  const { getHoi1SpeakerPortrait } = await import('../data/hoi1ExtendedData');

  assert.equal(HSK1_HOI2_EXTENDED.number, 2);
  assert.equal(HSK1_HOI2_EXTENDED.hskLevel, 1);
  assert.equal(HSK1_HOI2_EXTENDED.vocab12.length, 12);
  assert.equal(HSK1_HOI2_EXTENDED.masterWords?.length, 13);
  assert.equal(HSK1_HOI2_EXTENDED.grammar.length, 2);
  assert.equal(HSK1_HOI2_EXTENDED.storyPages.length, 6);
  assert.ok(HSK1_HOI2_EXTENDED.fourSkillPack);
  assert.equal(HSK1_HOI2_EXTENDED.fourSkillPack.hoi, 2);

  for (let i = 0; i < 6; i += 1) {
    const page = HSK1_HOI2_EXTENDED.storyPages[i];
    assert.equal(page.page, i + 1);
    assert.ok(page.image.startsWith('/assets/hoi1/'));
    assert.ok(page.panels.length >= 2 && page.panels.length <= 4);
    assert.ok(page.vocabFocus.length >= 3);
    for (const panel of page.panels) {
      assert.ok(panel.hanzi.length > 0 && panel.pinyin.length > 0 && panel.vi.length > 0);
      assert.ok(panel.bubbleAnchor, `Panel ${panel.panelId} must have mouth-anchored bubbleAnchor`);
      assert.ok(panel.bubbleAnchor.left >= 0 && panel.bubbleAnchor.left <= 85);
      assert.ok(panel.bubbleAnchor.top >= 0 && panel.bubbleAnchor.top <= 85);
      assert.ok(getHoi1SpeakerPortrait(panel.speaker).startsWith('/assets/aistudio/'));
    }
  }

  assert.ok(getHoi2DialogueList().length >= 16);
  assert.equal(HSK1_HOI2_EXTENDED.challenge.options.length, 3);
  assert.equal(HSK1_HOI2_EXTENDED.challenge.correctIndex, 0);
  assert.equal(HSK1_HOI2_EXTENDED.challenge.hints.length, 2);
});

test('HSK1_HOI3_EXTENDED defines 6 logical story comic scenes (Hồi 3/12), mouth-anchored bubbles, 12 core vocab, 13 masterWords, 2 grammar formulas, and 4-skill pack', async () => {
  const { HSK1_HOI3_EXTENDED, getHoi3DialogueList } = await import('../data/hoi3ExtendedData');
  const { getHoi1VocabByHanzi, getHoi1SpeakerPortrait } = await import('../data/hoi1ExtendedData');

  assert.equal(HSK1_HOI3_EXTENDED.number, 3);
  assert.equal(HSK1_HOI3_EXTENDED.hskLevel, 1);
  assert.equal(HSK1_HOI3_EXTENDED.vocab12.length, 12);
  assert.equal(HSK1_HOI3_EXTENDED.masterWords?.length, 13);
  assert.equal(HSK1_HOI3_EXTENDED.grammar.length, 2);
  assert.equal(HSK1_HOI3_EXTENDED.grammarScenePage, 3);
  assert.equal(HSK1_HOI3_EXTENDED.storyPages.length, 6);
  assert.ok(HSK1_HOI3_EXTENDED.fourSkillPack);
  assert.equal(HSK1_HOI3_EXTENDED.fourSkillPack.hoi, 3);

  for (let i = 0; i < 6; i += 1) {
    const page = HSK1_HOI3_EXTENDED.storyPages[i];
    assert.equal(page.page, i + 1);
    assert.ok(page.image.startsWith('/assets/hoi2/'));
    assert.ok(page.panels.length >= 2 && page.panels.length <= 4);
    assert.ok(page.vocabFocus.length >= 3);
    for (const panel of page.panels) {
      assert.ok(panel.hanzi.length > 0 && panel.pinyin.length > 0 && panel.vi.length > 0);
      assert.ok(panel.bubbleAnchor, `Panel ${panel.panelId} must have mouth-anchored bubbleAnchor`);
      assert.ok(panel.bubbleAnchor.left >= 0 && panel.bubbleAnchor.left <= 85);
      assert.ok(panel.bubbleAnchor.top >= 0 && panel.bubbleAnchor.top <= 85);
      assert.ok(getHoi1SpeakerPortrait(panel.speaker).startsWith('/assets/aistudio/'));
    }
  }

  assert.equal(HSK1_HOI3_EXTENDED.storyPages[0].panels[0].speaker, 'Lâm Tú Anh');
  assert.equal(HSK1_HOI3_EXTENDED.storyPages[4].panels[0].speaker, 'Bùi Chiêu Ly');
  assert.ok(getHoi3DialogueList().length >= 16);
  assert.equal(getHoi1VocabByHanzi('没有', HSK1_HOI3_EXTENDED.vocab12).pinyin, 'méiyǒu');
  assert.equal(HSK1_HOI3_EXTENDED.challenge.options.length, 3);
  assert.equal(HSK1_HOI3_EXTENDED.challenge.correctIndex, 0);
  assert.equal(HSK1_HOI3_EXTENDED.challenge.hints.length, 2);
});

test('HSK1_HOI4_EXTENDED defines 6 logical story comic scenes (Hồi 4/12), mouth-anchored bubbles, 12 core vocab, 13 masterWords, 2 grammar formulas, and 4-skill pack', async () => {
  const { HSK1_HOI4_EXTENDED, getHoi4DialogueList } = await import('../data/hoi4ExtendedData');
  const { getHoi1SpeakerPortrait } = await import('../data/hoi1ExtendedData');

  assert.equal(HSK1_HOI4_EXTENDED.number, 4);
  assert.equal(HSK1_HOI4_EXTENDED.hskLevel, 1);
  assert.equal(HSK1_HOI4_EXTENDED.vocab12.length, 12);
  assert.equal(HSK1_HOI4_EXTENDED.masterWords?.length, 13);
  assert.equal(HSK1_HOI4_EXTENDED.grammar.length, 2);
  assert.equal(HSK1_HOI4_EXTENDED.grammarScenePage, 5);
  assert.equal(HSK1_HOI4_EXTENDED.storyPages.length, 6);
  assert.ok(HSK1_HOI4_EXTENDED.fourSkillPack);
  assert.equal(HSK1_HOI4_EXTENDED.fourSkillPack.hoi, 4);

  for (let i = 0; i < 6; i += 1) {
    const page = HSK1_HOI4_EXTENDED.storyPages[i];
    assert.equal(page.page, i + 1);
    assert.ok(
      (page.image.startsWith('/assets/hoi2/') || page.image.startsWith('/assets/hoi4/')) &&
        !page.composedLayout,
      `Hồi 4 Scene ${i + 1} must use bespoke comic art without composedLayout`
    );
    assert.ok(page.panels.length >= 2 && page.panels.length <= 4);
    assert.ok(page.vocabFocus.length >= 3);
    for (const panel of page.panels) {
      assert.ok(panel.hanzi.length > 0 && panel.pinyin.length > 0 && panel.vi.length > 0);
      assert.ok(panel.bubbleAnchor, `Panel ${panel.panelId} must have mouth-anchored bubbleAnchor`);
      assert.ok(panel.bubbleAnchor.left >= 0 && panel.bubbleAnchor.left <= 85);
      assert.ok(panel.bubbleAnchor.top >= 0 && panel.bubbleAnchor.top <= 85);
      assert.ok(getHoi1SpeakerPortrait(panel.speaker).startsWith('/assets/aistudio/'));
    }
  }

  assert.equal(HSK1_HOI4_EXTENDED.storyPages[0].panels[0].speaker, 'Lâm Tuấn Minh');
  assert.equal(HSK1_HOI4_EXTENDED.storyPages[4].panels.length, 4);
  assert.ok(getHoi4DialogueList().length >= 16);
  assert.equal(HSK1_HOI4_EXTENDED.challenge.options.length, 3);
  assert.equal(HSK1_HOI4_EXTENDED.challenge.correctIndex, 0);
  assert.equal(HSK1_HOI4_EXTENDED.challenge.hints.length, 2);
});

test('HSK1_HOI5_EXTENDED defines 6 logical West Market comic scenes (Hồi 5/12), mouth-anchored bubbles, 12 core vocab, 13 masterWords, 2 grammar formulas, and 4-skill pack', async () => {
  const { HSK1_HOI5_EXTENDED, getHoi5DialogueList } = await import('../data/hoi5ExtendedData');
  const { getHoi1VocabByHanzi, getHoi1SpeakerPortrait } = await import('../data/hoi1ExtendedData');

  assert.equal(HSK1_HOI5_EXTENDED.number, 5);
  assert.equal(HSK1_HOI5_EXTENDED.hskLevel, 1);
  assert.equal(HSK1_HOI5_EXTENDED.vocab12.length, 12);
  assert.equal(HSK1_HOI5_EXTENDED.masterWords?.length, 13);
  assert.equal(HSK1_HOI5_EXTENDED.grammar.length, 2);
  assert.equal(HSK1_HOI5_EXTENDED.grammarScenePage, 3);
  assert.equal(HSK1_HOI5_EXTENDED.storyPages.length, 6);
  assert.ok(HSK1_HOI5_EXTENDED.fourSkillPack);
  assert.equal(HSK1_HOI5_EXTENDED.fourSkillPack.hoi, 5);

  for (let i = 0; i < 6; i += 1) {
    const page = HSK1_HOI5_EXTENDED.storyPages[i];
    assert.equal(page.page, i + 1);
    assert.ok(page.image.startsWith('/assets/hoi5/') && !page.composedLayout);
    assert.ok(page.panels.length >= 3 && page.panels.length <= 4);
    assert.ok(page.vocabFocus.length >= 3);
    for (const panel of page.panels) {
      assert.ok(panel.hanzi.length > 0 && panel.pinyin.length > 0 && panel.vi.length > 0);
      assert.ok(panel.bubbleAnchor, `Panel ${panel.panelId} must have mouth-anchored bubbleAnchor`);
      assert.ok(panel.bubbleAnchor.left >= 0 && panel.bubbleAnchor.left <= 85);
      assert.ok(panel.bubbleAnchor.top >= 0 && panel.bubbleAnchor.top <= 85);
      assert.ok(getHoi1SpeakerPortrait(panel.speaker).startsWith('/assets/aistudio/'));
    }
  }

  assert.ok(getHoi5DialogueList().length >= 18);
  assert.equal(getHoi1VocabByHanzi('多少钱', HSK1_HOI5_EXTENDED.vocab12).pinyin, 'duōshao qián');
  assert.equal(getHoi1VocabByHanzi('苹果', HSK1_HOI5_EXTENDED.vocab12).pinyin, 'píngguǒ');
  assert.equal(HSK1_HOI5_EXTENDED.challenge.options.length, 3);
  assert.equal(HSK1_HOI5_EXTENDED.challenge.correctIndex, 0);
  assert.equal(HSK1_HOI5_EXTENDED.challenge.hints.length, 2);
});

test('HSK1_HOI6_EXTENDED defines 6 logical Archive Office comic scenes (Hồi 6/12), mouth-anchored bubbles, 12 core vocab, 13 masterWords, 2 grammar formulas, and 4-skill pack', async () => {
  const { HSK1_HOI6_EXTENDED, getHoi6DialogueList } = await import('../data/hoi6ExtendedData');
  const { getHoi1VocabByHanzi, getHoi1SpeakerPortrait } = await import('../data/hoi1ExtendedData');

  assert.equal(HSK1_HOI6_EXTENDED.number, 6);
  assert.equal(HSK1_HOI6_EXTENDED.hskLevel, 1);
  assert.equal(HSK1_HOI6_EXTENDED.vocab12.length, 12);
  assert.equal(HSK1_HOI6_EXTENDED.masterWords?.length, 13);
  assert.equal(HSK1_HOI6_EXTENDED.grammar.length, 2);
  assert.equal(HSK1_HOI6_EXTENDED.grammarScenePage, 3);
  assert.equal(HSK1_HOI6_EXTENDED.storyPages.length, 6);
  assert.ok(HSK1_HOI6_EXTENDED.fourSkillPack);
  assert.equal(HSK1_HOI6_EXTENDED.fourSkillPack.hoi, 6);

  for (let i = 0; i < 6; i += 1) {
    const page = HSK1_HOI6_EXTENDED.storyPages[i];
    assert.equal(page.page, i + 1);
    assert.ok(page.image.startsWith('/assets/hoi6/') && !page.composedLayout);
    assert.ok(page.panels.length >= 3 && page.panels.length <= 4);
    assert.ok(page.vocabFocus.length >= 3);
    for (const panel of page.panels) {
      assert.ok(panel.hanzi.length > 0 && panel.pinyin.length > 0 && panel.vi.length > 0);
      assert.ok(panel.bubbleAnchor, `Panel ${panel.panelId} must have mouth-anchored bubbleAnchor`);
      assert.ok(panel.bubbleAnchor.left >= 0 && panel.bubbleAnchor.left <= 85);
      assert.ok(panel.bubbleAnchor.top >= 0 && panel.bubbleAnchor.top <= 85);
      assert.ok(getHoi1SpeakerPortrait(panel.speaker).startsWith('/assets/aistudio/'));
    }
  }

  assert.ok(getHoi6DialogueList().length >= 18);
  assert.equal(getHoi1VocabByHanzi('工作', HSK1_HOI6_EXTENDED.vocab12).pinyin, 'gōngzuò');
  assert.equal(getHoi1VocabByHanzi('前面', HSK1_HOI6_EXTENDED.vocab12).pinyin, 'qiánmiàn');
  assert.equal(getHoi1VocabByHanzi('后面', HSK1_HOI6_EXTENDED.vocab12).pinyin, 'hòumiàn');
  assert.equal(getHoi1VocabByHanzi('都', HSK1_HOI6_EXTENDED.vocab12).pinyin, 'dōu');
  assert.equal(HSK1_HOI6_EXTENDED.challenge.options.length, 3);
  assert.equal(HSK1_HOI6_EXTENDED.challenge.correctIndex, 0);
  assert.equal(HSK1_HOI6_EXTENDED.challenge.hints.length, 2);
});

test('HSK1_HOI7_EXTENDED defines 6 logical Quyển Hạ opening scenes (Hồi 7/12), mouth-anchored bubbles, 12 core vocab, 12 masterWords, 2 grammar formulas, and 4-skill pack', async () => {
  const { HSK1_HOI7_EXTENDED, getHoi7DialogueList } = await import('../data/hoi7ExtendedData');
  const { getHoi1VocabByHanzi, getHoi1SpeakerPortrait } = await import('../data/hoi1ExtendedData');

  assert.equal(HSK1_HOI7_EXTENDED.number, 7);
  assert.equal(HSK1_HOI7_EXTENDED.hskLevel, 1);
  assert.equal(HSK1_HOI7_EXTENDED.examRole, 'final');
  assert.equal(HSK1_HOI7_EXTENDED.vocab12.length, 12);
  assert.equal(HSK1_HOI7_EXTENDED.masterWords?.length, 12);
  assert.equal(HSK1_HOI7_EXTENDED.grammar.length, 2);
  assert.equal(HSK1_HOI7_EXTENDED.grammarScenePage, 3);
  assert.equal(HSK1_HOI7_EXTENDED.storyPages.length, 6);
  assert.ok(HSK1_HOI7_EXTENDED.fourSkillPack);
  assert.equal(HSK1_HOI7_EXTENDED.fourSkillPack.hoi, 7);

  for (let i = 0; i < 6; i += 1) {
    const page = HSK1_HOI7_EXTENDED.storyPages[i];
    assert.equal(page.page, i + 1);
    assert.ok(
      page.image.startsWith('/assets/hoi7/') && !page.composedLayout,
      `Hồi 7 Scene ${i + 1} must use bespoke comic art without composedLayout`
    );
    assert.ok(page.panels.length >= 3 && page.panels.length <= 4);
    assert.ok(page.vocabFocus.length >= 3);
    for (const panel of page.panels) {
      assert.ok(panel.hanzi.length > 0 && panel.pinyin.length > 0 && panel.vi.length > 0);
      assert.ok(panel.bubbleAnchor, `Panel ${panel.panelId} must have mouth-anchored bubbleAnchor`);
      assert.ok(panel.bubbleAnchor.left >= 0 && panel.bubbleAnchor.left <= 85);
      assert.ok(panel.bubbleAnchor.top >= 0 && panel.bubbleAnchor.top <= 85);
      assert.ok(getHoi1SpeakerPortrait(panel.speaker).startsWith('/assets/aistudio/'));
    }
  }

  assert.ok(getHoi7DialogueList().length >= 18);
  assert.equal(getHoi1VocabByHanzi('米饭', HSK1_HOI7_EXTENDED.vocab12).pinyin, 'mǐfàn');
  assert.equal(getHoi1VocabByHanzi('睡觉', HSK1_HOI7_EXTENDED.vocab12).pinyin, 'shuìjiào');
  assert.equal(HSK1_HOI7_EXTENDED.challenge.options.length, 3);
  assert.equal(HSK1_HOI7_EXTENDED.challenge.correctIndex, 0);
  assert.equal(HSK1_HOI7_EXTENDED.challenge.hints.length, 2);
});

test('HSK1_HOI8_EXTENDED defines 6 logical Tea Garden Banquet scenes (Hồi 8/12), mouth-anchored bubbles, 12 core vocab, 12 masterWords, 2 grammar formulas, and 4-skill pack', async () => {
  const { HSK1_HOI8_EXTENDED, getHoi8DialogueList } = await import('../data/hoi8ExtendedData');
  const { getHoi1VocabByHanzi, getHoi1SpeakerPortrait } = await import('../data/hoi1ExtendedData');

  assert.equal(HSK1_HOI8_EXTENDED.number, 8);
  assert.equal(HSK1_HOI8_EXTENDED.hskLevel, 1);
  assert.equal(HSK1_HOI8_EXTENDED.examRole, 'final');
  assert.equal(HSK1_HOI8_EXTENDED.vocab12.length, 12);
  assert.equal(HSK1_HOI8_EXTENDED.masterWords?.length, 12);
  assert.equal(HSK1_HOI8_EXTENDED.grammar.length, 2);
  assert.equal(HSK1_HOI8_EXTENDED.grammarScenePage, 4);
  assert.equal(HSK1_HOI8_EXTENDED.storyPages.length, 6);
  assert.ok(HSK1_HOI8_EXTENDED.fourSkillPack);
  assert.equal(HSK1_HOI8_EXTENDED.fourSkillPack.hoi, 8);

  for (let i = 0; i < 6; i += 1) {
    const page = HSK1_HOI8_EXTENDED.storyPages[i];
    assert.equal(page.page, i + 1);
    assert.ok(
      page.image.startsWith('/assets/hoi8/') && !page.composedLayout,
      `Hồi 8 Scene ${i + 1} must use bespoke comic art without composedLayout`
    );
    assert.ok(page.panels.length >= 3 && page.panels.length <= 4);
    assert.ok(page.vocabFocus.length >= 3);
    for (const panel of page.panels) {
      assert.ok(panel.hanzi.length > 0 && panel.pinyin.length > 0 && panel.vi.length > 0);
      assert.ok(panel.bubbleAnchor, `Panel ${panel.panelId} must have mouth-anchored bubbleAnchor`);
      assert.ok(panel.bubbleAnchor.left >= 0 && panel.bubbleAnchor.left <= 85);
      assert.ok(panel.bubbleAnchor.top >= 0 && panel.bubbleAnchor.top <= 85);
      assert.ok(getHoi1SpeakerPortrait(panel.speaker).startsWith('/assets/aistudio/'));
    }
  }

  assert.ok(getHoi8DialogueList().length >= 18);
  assert.equal(getHoi1VocabByHanzi('漂亮', HSK1_HOI8_EXTENDED.vocab12).pinyin, 'piàoliang');
  assert.equal(getHoi1VocabByHanzi('高兴', HSK1_HOI8_EXTENDED.vocab12).pinyin, 'gāoxìng');
  assert.equal(HSK1_HOI8_EXTENDED.challenge.options.length, 3);
  assert.equal(HSK1_HOI8_EXTENDED.challenge.correctIndex, 0);
  assert.equal(HSK1_HOI8_EXTENDED.challenge.hints.length, 2);
});

test('HSK1_HOI9_EXTENDED defines 6 bespoke Autumn Rain Apothecary scenes (Hồi 9/12), mouth-anchored bubbles, 12 core vocab, 12 masterWords, 2 grammar formulas, and 4-skill pack', async () => {
  const { HSK1_HOI9_EXTENDED, getHoi9DialogueList } = await import('../data/hoi9ExtendedData');
  const { getHoi1VocabByHanzi, getHoi1SpeakerPortrait } = await import('../data/hoi1ExtendedData');

  assert.equal(HSK1_HOI9_EXTENDED.number, 9);
  assert.equal(HSK1_HOI9_EXTENDED.hskLevel, 1);
  assert.equal(HSK1_HOI9_EXTENDED.examRole, 'final');
  assert.equal(HSK1_HOI9_EXTENDED.vocab12.length, 12);
  assert.equal(HSK1_HOI9_EXTENDED.masterWords?.length, 12);
  assert.equal(HSK1_HOI9_EXTENDED.grammar.length, 2);
  assert.equal(HSK1_HOI9_EXTENDED.grammarScenePage, 4);
  assert.equal(HSK1_HOI9_EXTENDED.storyPages.length, 6);
  assert.ok(HSK1_HOI9_EXTENDED.fourSkillPack);
  assert.equal(HSK1_HOI9_EXTENDED.fourSkillPack.hoi, 9);

  for (let i = 0; i < 6; i += 1) {
    const page = HSK1_HOI9_EXTENDED.storyPages[i];
    assert.equal(page.page, i + 1);
    assert.ok(
      page.image.startsWith('/assets/hoi9/') && !page.composedLayout,
      `Hồi 9 Scene ${i + 1} must use bespoke comic art without composedLayout`
    );
    assert.ok(page.panels.length >= 3 && page.panels.length <= 4);
    assert.ok(page.vocabFocus.length >= 3);
    for (const panel of page.panels) {
      assert.ok(panel.hanzi.length > 0 && panel.pinyin.length > 0 && panel.vi.length > 0);
      assert.ok(panel.bubbleAnchor, `Panel ${panel.panelId} must have mouth-anchored bubbleAnchor`);
      assert.ok(panel.bubbleAnchor.left >= 0 && panel.bubbleAnchor.left <= 85);
      assert.ok(panel.bubbleAnchor.top >= 0 && panel.bubbleAnchor.top <= 85);
      assert.ok(getHoi1SpeakerPortrait(panel.speaker).startsWith('/assets/aistudio/'));
    }
  }

  assert.ok(getHoi9DialogueList().length >= 18);
  assert.equal(getHoi1VocabByHanzi('天气', HSK1_HOI9_EXTENDED.vocab12).pinyin, 'tiānqì');
  assert.equal(getHoi1VocabByHanzi('医生', HSK1_HOI9_EXTENDED.vocab12).pinyin, 'yīshēng');
  assert.equal(HSK1_HOI9_EXTENDED.challenge.options.length, 3);
  assert.equal(HSK1_HOI9_EXTENDED.challenge.correctIndex, 0);
  assert.equal(HSK1_HOI9_EXTENDED.challenge.hints.length, 2);
});

test('HSK1_HOI10_EXTENDED defines 6 bespoke Calendar & Relay Station scenes (Hồi 10/12), mouth-anchored bubbles, 12 core vocab, 12 masterWords, 2 grammar formulas, and 4-skill pack', async () => {
  const { HSK1_HOI10_EXTENDED, getHoi10DialogueList } = await import('../data/hoi10ExtendedData');
  const { getHoi1VocabByHanzi, getHoi1SpeakerPortrait } = await import('../data/hoi1ExtendedData');

  assert.equal(HSK1_HOI10_EXTENDED.number, 10);
  assert.equal(HSK1_HOI10_EXTENDED.hskLevel, 1);
  assert.equal(HSK1_HOI10_EXTENDED.examRole, 'final');
  assert.equal(HSK1_HOI10_EXTENDED.vocab12.length, 12);
  assert.equal(HSK1_HOI10_EXTENDED.masterWords?.length, 12);
  assert.equal(HSK1_HOI10_EXTENDED.grammar.length, 2);
  assert.equal(HSK1_HOI10_EXTENDED.grammarScenePage, 3);
  assert.equal(HSK1_HOI10_EXTENDED.storyPages.length, 6);
  assert.ok(HSK1_HOI10_EXTENDED.fourSkillPack);
  assert.equal(HSK1_HOI10_EXTENDED.fourSkillPack.hoi, 10);

  for (let i = 0; i < 6; i += 1) {
    const page = HSK1_HOI10_EXTENDED.storyPages[i];
    assert.equal(page.page, i + 1);
    assert.ok(
      page.image.startsWith('/assets/hoi10/') && !page.composedLayout,
      `Hồi 10 Scene ${i + 1} must use bespoke comic art without composedLayout`
    );
    assert.ok(page.panels.length >= 3 && page.panels.length <= 4);
    assert.ok(page.vocabFocus.length >= 3);
    for (const panel of page.panels) {
      assert.ok(panel.hanzi.length > 0 && panel.pinyin.length > 0 && panel.vi.length > 0);
      assert.ok(panel.bubbleAnchor, `Panel ${panel.panelId} must have mouth-anchored bubbleAnchor`);
      assert.ok(panel.bubbleAnchor.left >= 0 && panel.bubbleAnchor.left <= 85);
      assert.ok(panel.bubbleAnchor.top >= 0 && panel.bubbleAnchor.top <= 85);
      assert.ok(getHoi1SpeakerPortrait(panel.speaker).startsWith('/assets/aistudio/'));
    }
  }

  assert.ok(getHoi10DialogueList().length >= 18);
  assert.equal(getHoi1VocabByHanzi('星期', HSK1_HOI10_EXTENDED.vocab12).pinyin, 'xīngqī');
  assert.equal(getHoi1VocabByHanzi('飞机', HSK1_HOI10_EXTENDED.vocab12).pinyin, 'fēijī');
  assert.equal(HSK1_HOI10_EXTENDED.challenge.options.length, 3);
  assert.equal(HSK1_HOI10_EXTENDED.challenge.correctIndex, 0);
  assert.equal(HSK1_HOI10_EXTENDED.challenge.hints.length, 2);
});

test('HSK1_HOI11_EXTENDED defines 6 bespoke Lantern Night Mystery scenes (Hồi 11/12), Mộ Dung Sương debut, mouth-anchored bubbles, 12 core vocab, 12 masterWords, 2 grammar formulas, and 4-skill pack', async () => {
  const { HSK1_HOI11_EXTENDED, getHoi11DialogueList } = await import('../data/hoi11ExtendedData');
  const { getHoi1VocabByHanzi, getHoi1SpeakerPortrait } = await import('../data/hoi1ExtendedData');

  assert.equal(HSK1_HOI11_EXTENDED.number, 11);
  assert.equal(HSK1_HOI11_EXTENDED.hskLevel, 1);
  assert.equal(HSK1_HOI11_EXTENDED.examRole, 'final');
  assert.equal(HSK1_HOI11_EXTENDED.vocab12.length, 12);
  assert.equal(HSK1_HOI11_EXTENDED.masterWords?.length, 12);
  assert.equal(HSK1_HOI11_EXTENDED.grammar.length, 2);
  assert.equal(HSK1_HOI11_EXTENDED.grammarScenePage, 3);
  assert.equal(HSK1_HOI11_EXTENDED.storyPages.length, 6);
  assert.ok(HSK1_HOI11_EXTENDED.fourSkillPack);
  assert.equal(HSK1_HOI11_EXTENDED.fourSkillPack.hoi, 11);

  for (let i = 0; i < 6; i += 1) {
    const page = HSK1_HOI11_EXTENDED.storyPages[i];
    assert.equal(page.page, i + 1);
    assert.ok(
      page.image.startsWith('/assets/hoi11/') && !page.composedLayout,
      `Hồi 11 Scene ${i + 1} must use bespoke comic art without composedLayout`
    );
    assert.ok(page.panels.length >= 3 && page.panels.length <= 4);
    assert.ok(page.vocabFocus.length >= 3);
    for (const panel of page.panels) {
      assert.ok(panel.hanzi.length > 0 && panel.pinyin.length > 0 && panel.vi.length > 0);
      assert.ok(panel.bubbleAnchor, `Panel ${panel.panelId} must have mouth-anchored bubbleAnchor`);
      assert.ok(panel.bubbleAnchor.left >= 0 && panel.bubbleAnchor.left <= 85);
      assert.ok(panel.bubbleAnchor.top >= 0 && panel.bubbleAnchor.top <= 85);
      assert.ok(getHoi1SpeakerPortrait(panel.speaker).startsWith('/assets/aistudio/'));
    }
  }

  assert.ok(getHoi11DialogueList().length >= 18);
  assert.equal(getHoi1VocabByHanzi('喂', HSK1_HOI11_EXTENDED.vocab12).pinyin, 'wèi');
  assert.equal(getHoi1VocabByHanzi('桌子', HSK1_HOI11_EXTENDED.vocab12).pinyin, 'zhuōzi');
  assert.equal(HSK1_HOI11_EXTENDED.challenge.options.length, 3);
  assert.equal(HSK1_HOI11_EXTENDED.challenge.correctIndex, 0);
  assert.equal(HSK1_HOI11_EXTENDED.challenge.hints.length, 2);
});

test('HSK1_HOI12_EXTENDED defines 6 bespoke Grand Finale New Year Promotion scenes (Hồi 12/12), mouth-anchored bubbles, 12 core vocab, 12 masterWords, 2 grammar formulas, and 4-skill pack', async () => {
  const { HSK1_HOI12_EXTENDED, getHoi12DialogueList } = await import('../data/hoi12ExtendedData');
  const { getHoi1VocabByHanzi, getHoi1SpeakerPortrait } = await import('../data/hoi1ExtendedData');

  assert.equal(HSK1_HOI12_EXTENDED.number, 12);
  assert.equal(HSK1_HOI12_EXTENDED.hskLevel, 1);
  assert.equal(HSK1_HOI12_EXTENDED.examRole, 'final');
  assert.equal(HSK1_HOI12_EXTENDED.vocab12.length, 12);
  assert.equal(HSK1_HOI12_EXTENDED.masterWords?.length, 12);
  assert.equal(HSK1_HOI12_EXTENDED.grammar.length, 2);
  assert.equal(HSK1_HOI12_EXTENDED.grammarScenePage, 4);
  assert.equal(HSK1_HOI12_EXTENDED.storyPages.length, 6);
  assert.ok(HSK1_HOI12_EXTENDED.fourSkillPack);
  assert.equal(HSK1_HOI12_EXTENDED.fourSkillPack.hoi, 12);

  for (let i = 0; i < 6; i += 1) {
    const page = HSK1_HOI12_EXTENDED.storyPages[i];
    assert.equal(page.page, i + 1);
    assert.ok(
      page.image.startsWith('/assets/hoi12/') && !page.composedLayout,
      `Hồi 12 Scene ${i + 1} must use bespoke comic art without composedLayout`
    );
    assert.ok(page.panels.length >= 3 && page.panels.length <= 4);
    assert.ok(page.vocabFocus.length >= 3);
    for (const panel of page.panels) {
      assert.ok(panel.hanzi.length > 0 && panel.pinyin.length > 0 && panel.vi.length > 0);
      assert.ok(panel.bubbleAnchor, `Panel ${panel.panelId} must have mouth-anchored bubbleAnchor`);
      assert.ok(panel.bubbleAnchor.left >= 0 && panel.bubbleAnchor.left <= 85);
      assert.ok(panel.bubbleAnchor.top >= 0 && panel.bubbleAnchor.top <= 85);
      assert.ok(getHoi1SpeakerPortrait(panel.speaker).startsWith('/assets/aistudio/'));
    }
  }

  assert.ok(getHoi12DialogueList().length >= 18);
  assert.equal(getHoi1VocabByHanzi('电影', HSK1_HOI12_EXTENDED.vocab12).pinyin, 'diànyǐng');
  assert.equal(getHoi1VocabByHanzi('汉语', HSK1_HOI12_EXTENDED.vocab12).pinyin, 'Hànyǔ');
  assert.equal(HSK1_HOI12_EXTENDED.challenge.options.length, 3);
  assert.equal(HSK1_HOI12_EXTENDED.challenge.correctIndex, 0);
  assert.equal(HSK1_HOI12_EXTENDED.challenge.hints.length, 2);
});

test('supportingCastData provides all 12 fixed Tang supporting characters across 4 groups with local portraits and episode filters', async () => {
  const {
    SUPPORTING_CHARACTERS,
    SUPPORTING_GROUPS,
    filterSupportingCharacters,
    getCharactersForEpisode,
  } = await import('../data/supportingCastData');
  const { getHoi1SpeakerPortrait } = await import('../data/hoi1ExtendedData');

  assert.equal(SUPPORTING_GROUPS.length, 4);
  assert.equal(SUPPORTING_CHARACTERS.length, 12);

  const names = SUPPORTING_CHARACTERS.map((c) => c.name);
  for (const requiredName of [
    'Lâm An Nhược',
    'Lâm Tú Anh',
    'Lâm Tuấn Minh',
    'Lâm Văn Tuân',
    'Trình Minh Hà',
    'Ngụy Đồng Trọng',
    'Trình Vân Lăng',
    'Trình Nhật Linh',
    'Trương Phương Hà',
    'Ngụy Hồng Linh',
    'Hồ Hồng Nhung',
    'Tào Mạnh Linh',
  ]) {
    assert.ok(names.includes(requiredName), `Missing supporting character: ${requiredName}`);
  }

  for (const ch of SUPPORTING_CHARACTERS) {
    assert.ok(
      ch.portraitUrl.startsWith('/assets/aistudio/') && /\.(webp|png|jpg)$/.test(ch.portraitUrl)
    );
    assert.ok(ch.sampleLine.hanzi.length > 0 && ch.sampleLine.pinyin.length > 0);
    assert.ok(ch.hsk12Role.length > 0 && ch.hsk36Role.length > 0);
  }

  // Highlighted appearances: Hồi 6 (Trình Nhật Linh), Hồi 7 (Trương Phương Hà + Lâm Tú Anh), HSK 2 Hồi 2 (id 14 -> Tào Mạnh Linh)
  assert.ok(getCharactersForEpisode(6).some((c) => c.name === 'Trình Nhật Linh'));
  assert.ok(getCharactersForEpisode(7).some((c) => c.name === 'Trương Phương Hà'));
  assert.ok(getCharactersForEpisode(7).some((c) => c.name === 'Lâm Tú Anh'));
  assert.ok(getCharactersForEpisode(14).some((c) => c.name === 'Tào Mạnh Linh'));
  assert.equal(
    getHoi1SpeakerPortrait('Tào Thư Lại'),
    '/assets/aistudio/b74914fa-176c-4aea-9d6d-d8b7b84853b2_85331e15.webp'
  );
  assert.equal(
    getHoi1SpeakerPortrait('Tào Thư Lại (Tào Mạnh Linh)'),
    '/assets/aistudio/b74914fa-176c-4aea-9d6d-d8b7b84853b2_85331e15.webp'
  );

  const onlySpecialists = filterSupportingCharacters({
    groupId: 'specialists',
    onlyCurrentEpisode: false,
    activeEpisodeId: 1,
  });
  assert.equal(onlySpecialists.length, 5);

  const ep6Specialists = filterSupportingCharacters({
    groupId: 'specialists',
    onlyCurrentEpisode: true,
    activeEpisodeId: 6,
  });
  assert.deepEqual(
    ep6Specialists.map((c) => c.name),
    ['Trình Nhật Linh']
  );
});

test('coreBundleHsk16 builds 12 HSK 1-6 chapters, evaluates midterm/final 4-skill gates, and grades 12 six-section exams', async () => {
  const {
    TA_CAST_ROSTER,
    TRUONG_AN_FULL_12_CHAPTERS,
    TRUONG_AN_12_FULL_EXAMS,
    evaluateChapterExamGate,
    getCoreExamByHoi,
    gradeSixSectionExam,
    markAllChapterSkillsDone,
  } = await import('../data/coreBundleHsk16');

  assert.equal(TA_CAST_ROSTER.protagonist.nameVi, 'Lý Triêu Tu');
  assert.equal(TA_CAST_ROSTER.heroines.length, 5);
  assert.equal(TRUONG_AN_FULL_12_CHAPTERS.length, 12);
  assert.equal(TRUONG_AN_12_FULL_EXAMS.midterm.length, 6);
  assert.equal(TRUONG_AN_12_FULL_EXAMS.final.length, 6);
  assert.equal(TRUONG_AN_12_FULL_EXAMS.all.length, 12);

  // Every midterm (odd Hồi) has 6 questions across all 6 sections; every final (even Hồi) has 12 questions across all 6 sections
  for (const exam of TRUONG_AN_12_FULL_EXAMS.midterm) {
    assert.equal(exam.questions.length, 6);
    const sections = new Set(exam.questions.map((q) => q.section));
    assert.equal(sections.size, 6);
  }
  for (const exam of TRUONG_AN_12_FULL_EXAMS.final) {
    assert.equal(exam.questions.length, 12);
    const sections = new Set(exam.questions.map((q) => q.section));
    assert.equal(sections.size, 6);
  }

  // Gate starts locked at 0% for Hồi 1 (midterm checks [1]) and Hồi 2 (final checks [1, 2])
  const gate1Empty = evaluateChapterExamGate(1, {});
  assert.deepEqual(gate1Empty.checkedHois, [1]);
  assert.equal(gate1Empty.unlocked, false);
  assert.equal(gate1Empty.coveragePercent, 0);
  assert.ok(gate1Empty.quickReviewTargets.length >= 4);

  const gate2Empty = evaluateChapterExamGate(2, {});
  assert.deepEqual(gate2Empty.checkedHois, [1, 2]);
  assert.equal(gate2Empty.unlocked, false);

  // Completing all 4 skills for Hồi 1 unlocks Midterm 1, while Final 2 stays partial until Hồi 2 is also done
  const afterHoi1 = markAllChapterSkillsDone(1, {});
  const gate1Unlocked = evaluateChapterExamGate(1, afterHoi1);
  assert.equal(gate1Unlocked.unlocked, true);
  assert.equal(gate1Unlocked.coveragePercent, 100);
  assert.equal(gate1Unlocked.quickReviewTargets.length, 0);

  const gate2Partial = evaluateChapterExamGate(2, afterHoi1);
  assert.equal(gate2Partial.unlocked, false);
  assert.ok(gate2Partial.coveragePercent > 0 && gate2Partial.coveragePercent < 100);

  const afterHoi2 = markAllChapterSkillsDone(2, afterHoi1);
  const gate2Unlocked = evaluateChapterExamGate(2, afterHoi2);
  assert.equal(gate2Unlocked.unlocked, true);
  assert.equal(gate2Unlocked.coveragePercent, 100);

  // Grading Midterm 1 with 5 MCQ + 1 typed Hanzi write answer passes at 100%
  const exam1 = getCoreExamByHoi(1);
  const answersPass: Record<string, number | string> = {};
  for (const q of exam1.questions) {
    answersPass[q.id] = q.section === 'write' && q.acceptedAnswers ? q.acceptedAnswers[0] : q.answerIndex;
  }
  const gradedPass = gradeSixSectionExam(exam1, answersPass);
  assert.equal(gradedPass.passed, true);
  assert.equal(gradedPass.scorePercent, 100);
  assert.equal(gradedPass.sectionBreakdown.length, 6);

  // Grading with all wrong options fails (< 70%)
  const answersFail: Record<string, number> = {};
  for (const q of exam1.questions) {
    answersFail[q.id] = 3;
  }
  const gradedFail = gradeSixSectionExam(exam1, answersFail);
  assert.equal(gradedFail.passed, false);
  assert.equal(gradedFail.scorePercent, 0);
});

test('hsk1Complete150Data covers exactly 150 unique HSK 1 words across 12 Hồi (0 duplicates) and complete 4-skill packs for Hồi 1–6', async () => {
  const {
    HSK1_HOI1_WORDS_75,
    HSK1_HOI2_WORDS_75,
    HSK1_ALL_150_WORDS,
    HSK1_FOUR_SKILL_PACKS,
    HSK1_12HOI_FOUR_SKILL_PACKS,
    getHsk1CoverageStats,
    getHsk1WordsForHoi12,
  } = await import('../data/hsk1Complete150Data');

  const stats = getHsk1CoverageStats();
  assert.equal(HSK1_HOI1_WORDS_75.length, 75);
  assert.equal(HSK1_HOI2_WORDS_75.length, 75);
  assert.equal(HSK1_ALL_150_WORDS.length, 150);
  assert.equal(stats.totalUniqueWords, 150);
  assert.equal(stats.hoi1Count, 75);
  assert.equal(stats.hoi2Count, 75);
  assert.equal(stats.duplicateCount, 0);

  // Verify 12-Hồi partition (Hồi 1–6 = 13 words each, Hồi 7–12 = 12 words each => 150 unique words, 0 duplicates)
  const seen12 = new Set<string>();
  for (let hoi = 1; hoi <= 12; hoi += 1) {
    const slice = getHsk1WordsForHoi12(hoi);
    assert.equal(slice.length, hoi <= 6 ? 13 : 12);
    for (const w of slice) {
      assert.equal(seen12.has(w.hanzi), false, `Duplicate word ${w.hanzi} in Hồi ${hoi}`);
      seen12.add(w.hanzi);
    }
  }
  assert.equal(seen12.size, 150);

  for (const hoi of [1, 2] as const) {
    const pack = HSK1_FOUR_SKILL_PACKS[hoi];
    assert.equal(pack.hoi, hoi);
    assert.equal(pack.listening.length, 3);
    assert.equal(pack.speaking.length, 3);
    assert.ok(pack.reading.hanziPassage.length > 20);
    assert.equal(pack.reading.questions.length, 2);
    assert.equal(pack.writing.length, 2);
  }

  for (const hoi of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const) {
    const pack = HSK1_12HOI_FOUR_SKILL_PACKS[hoi];
    assert.equal(pack.hoi, hoi);
    assert.equal(pack.listening.length, 3);
    assert.equal(pack.speaking.length, 3);
    assert.ok(pack.reading.hanziPassage.length > 20);
    assert.equal(pack.reading.questions.length, 2);
    assert.equal(pack.writing.length, 2);
    for (const w of pack.writing) {
      assert.ok(w.tokens.length >= 3);
      assert.ok(w.focusChars.length >= 2);
    }
  }
});

test('hsk2Complete150Data covers 150 unique HSK 2 words with 0 internal duplicates, 0 overlap with HSK 1, 12-Hồi partition, and complete 4-skill packs for Hồi 1–2', async () => {
  const { HSK1_ALL_150_WORDS } = await import('../data/hsk1Complete150Data');
  const {
    HSK2_ALL_150_WORDS,
    HSK2_12HOI_FOUR_SKILL_PACKS,
    getHsk2WordsForHoi12,
    getHsk2CoverageStats,
  } = await import('../data/hsk2Complete150Data');

  const stats = getHsk2CoverageStats();
  assert.equal(HSK2_ALL_150_WORDS.length, 150);
  assert.equal(stats.totalWords, 150);
  assert.equal(stats.uniqueWords, 150);
  assert.equal(stats.half1Words, 78);
  assert.equal(stats.half2Words, 72);

  // Verify ZERO overlap with the 150 HSK 1 words
  const hsk1Set = new Set(HSK1_ALL_150_WORDS.map((w) => w.hanzi));
  const overlap = HSK2_ALL_150_WORDS.filter((w) => hsk1Set.has(w.hanzi)).map((w) => w.hanzi);
  assert.deepEqual(overlap, [], `HSK 2 must not overlap HSK 1 words: ${overlap.join(', ')}`);

  // Verify 12-Hồi partition (Hồi 1–6 = 13 words each, Hồi 7–12 = 12 words each => 150 unique words)
  const seenHsk2 = new Set<string>();
  for (let hoi = 1; hoi <= 12; hoi += 1) {
    const slice = getHsk2WordsForHoi12(hoi);
    assert.equal(slice.length, hoi <= 6 ? 13 : 12);
    for (const w of slice) {
      assert.equal(seenHsk2.has(w.hanzi), false, `Duplicate HSK 2 word ${w.hanzi} in Hồi ${hoi}`);
      seenHsk2.add(w.hanzi);
    }
  }
  assert.equal(seenHsk2.size, 150);

  for (const hoi of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] as const) {
    const pack = HSK2_12HOI_FOUR_SKILL_PACKS[hoi];
    assert.equal(pack.hoi, hoi);
    assert.equal(pack.listening.length, 3);
    assert.equal(pack.speaking.length, 3);
    assert.ok(pack.reading.hanziPassage.length > 30);
    assert.equal(pack.reading.questions.length, 2);
    assert.equal(pack.writing.length, 2);
    for (const w of pack.writing) {
      assert.ok(w.tokens.length >= 3);
      assert.ok(w.focusChars.length >= 2);
    }
  }
});

test('HSK2_HOI1–12_EXTENDED (trọn bộ 12 Hồi Quyển Thượng + Quyển Hạ) define 72 unique bespoke comic pages with mouth-anchored bubbles, 12 vocab, 2 grammar rules, and 4-skill packs', async () => {
  const { HSK2_HOI1_EXTENDED } = await import('../data/hsk2Hoi1ExtendedData');
  const { HSK2_HOI2_EXTENDED } = await import('../data/hsk2Hoi2ExtendedData');
  const { HSK2_HOI3_EXTENDED } = await import('../data/hsk2Hoi3ExtendedData');
  const { HSK2_HOI4_EXTENDED } = await import('../data/hsk2Hoi4ExtendedData');
  const { HSK2_HOI5_EXTENDED } = await import('../data/hsk2Hoi5ExtendedData');
  const { HSK2_HOI6_EXTENDED } = await import('../data/hsk2Hoi6ExtendedData');
  const { HSK2_HOI7_EXTENDED } = await import('../data/hsk2Hoi7ExtendedData');
  const { HSK2_HOI8_EXTENDED } = await import('../data/hsk2Hoi8ExtendedData');
  const { HSK2_HOI9_EXTENDED } = await import('../data/hsk2Hoi9ExtendedData');
  const { HSK2_HOI10_EXTENDED } = await import('../data/hsk2Hoi10ExtendedData');
  const { HSK2_HOI11_EXTENDED } = await import('../data/hsk2Hoi11ExtendedData');
  const { HSK2_HOI12_EXTENDED } = await import('../data/hsk2Hoi12ExtendedData');
  const { getHoi1SpeakerPortrait } = await import('../data/hoi1ExtendedData');

  const hsk2Hois = [
    { data: HSK2_HOI1_EXTENDED, num: 1, prefix: '/assets/hsk2-hoi1/' },
    { data: HSK2_HOI2_EXTENDED, num: 2, prefix: '/assets/hsk2-hoi2/' },
    { data: HSK2_HOI3_EXTENDED, num: 3, prefix: '/assets/aistudio/H_i_3_C_nh_' },
    { data: HSK2_HOI4_EXTENDED, num: 4, prefix: '/assets/aistudio/H_i_4_C_nh_' },
    { data: HSK2_HOI5_EXTENDED, num: 5, prefix: '/assets/aistudio/H_i_5_c_nh_' },
    { data: HSK2_HOI6_EXTENDED, num: 6, prefix: '/assets/aistudio/H_i_6_c_nh_' },
    { data: HSK2_HOI7_EXTENDED, num: 7, prefix: '/assets/aistudio/H_i_7_c_nh_' },
    { data: HSK2_HOI8_EXTENDED, num: 8, prefix: '/assets/aistudio/H_i_8_c_nh_' },
    { data: HSK2_HOI9_EXTENDED, num: 9, prefix: '/assets/aistudio/H_i_9_c_nh_' },
    { data: HSK2_HOI10_EXTENDED, num: 10, prefix: '/assets/aistudio/H_i_10_c_nh_' },
    { data: HSK2_HOI11_EXTENDED, num: 11, prefix: '/assets/aistudio/H_i_11_c_nh_' },
    { data: HSK2_HOI12_EXTENDED, num: 12, prefix: '/assets/aistudio/H_i_12_c_nh_' },
  ];

  const allHsk2Images = new Set<string>();

  for (const { data, num, prefix } of hsk2Hois) {
    assert.equal(data.number, num);
    assert.equal(data.hskLevel, 2);
    assert.equal(data.vocab12.length, 12);
    assert.equal(data.masterWords?.length, num <= 6 ? 13 : 12);
    assert.equal(data.grammar.length, 2);
    assert.equal(data.storyPages.length, 6);
    assert.ok(data.fourSkillPack);
    assert.equal(data.fourSkillPack.hoi, num);

    for (let i = 0; i < 6; i += 1) {
      const page = data.storyPages[i];
      assert.equal(page.page, i + 1);
      assert.ok(page.image.startsWith(prefix) && !page.composedLayout);
      assert.equal(allHsk2Images.has(page.image), false, `Duplicate HSK 2 image ${page.image}`);
      allHsk2Images.add(page.image);
      assert.ok(page.panels.length >= 3 && page.panels.length <= 4);
      assert.ok(page.vocabFocus.length >= 3);
      for (const panel of page.panels) {
        assert.ok(panel.hanzi.length > 0 && panel.pinyin.length > 0 && panel.vi.length > 0);
        assert.ok(panel.bubbleAnchor, `HSK 2 panel ${panel.panelId} must have bubbleAnchor`);
        assert.ok(panel.bubbleAnchor.left >= 0 && panel.bubbleAnchor.left <= 85);
        assert.ok(panel.bubbleAnchor.top >= 0 && panel.bubbleAnchor.top <= 85);
        assert.ok(
          getHoi1SpeakerPortrait(panel.speaker).startsWith('/assets/aistudio/'),
          `Speaker portrait must resolve for ${panel.speaker}`
        );
      }
    }

    assert.equal(data.challenge.options.length, 3);
    assert.equal(data.challenge.correctIndex, 0);
    assert.equal(data.challenge.hints.length, 2);
  }

  assert.equal(allHsk2Images.size, 72);
});

test('HSK 2–6 script bibles provide 60 unique Hồi × 6 Cảnh (360 scenes), canonical portraits, Tào Mạnh Linh continuity, and Markdown export', async () => {
  const { HSK2_SCRIPT_BIBLE } = await import('../data/hsk2ScriptBible');
  const { HSK3_SCRIPT_BIBLE } = await import('../data/hsk3ScriptBible');
  const { HSK4_SCRIPT_BIBLE } = await import('../data/hsk4ScriptBible');
  const { HSK5_SCRIPT_BIBLE } = await import('../data/hsk5ScriptBible');
  const { HSK6_SCRIPT_BIBLE } = await import('../data/hsk6ScriptBible');
  const { SCRIPT_ARC_META, formatScriptLevelToMarkdown } = await import('../data/scriptBibleTypes');
  const { getHoi1SpeakerPortrait } = await import('../data/hoi1ExtendedData');

  const bundles = [
    { level: 2 as const, episodes: HSK2_SCRIPT_BIBLE },
    { level: 3 as const, episodes: HSK3_SCRIPT_BIBLE },
    { level: 4 as const, episodes: HSK4_SCRIPT_BIBLE },
    { level: 5 as const, episodes: HSK5_SCRIPT_BIBLE },
    { level: 6 as const, episodes: HSK6_SCRIPT_BIBLE },
  ];

  const seenIds = new Set<string>();
  const seenTitles = new Set<string>();
  let totalScenes = 0;

  for (const { level, episodes } of bundles) {
    assert.ok(SCRIPT_ARC_META[level].arcTitle.length > 0);
    assert.equal(episodes.length, 12, `HSK ${level} must have 12 Hồi`);

    const upperCount = episodes.filter((e) => e.volume === 'upper').length;
    const lowerCount = episodes.filter((e) => e.volume === 'lower').length;
    assert.equal(upperCount, 6, `HSK ${level} must have 6 Quyển Thượng episodes`);
    assert.equal(lowerCount, 6, `HSK ${level} must have 6 Quyển Hạ episodes`);

    let hasTaoManhLinh = false;

    episodes.forEach((ep, idx) => {
      assert.equal(ep.hskLevel, level);
      assert.equal(ep.hoiNumber, idx + 1);
      assert.equal(seenIds.has(ep.id), false, `Duplicate script episode id: ${ep.id}`);
      assert.equal(seenTitles.has(ep.title), false, `Duplicate script title: ${ep.title}`);
      seenIds.add(ep.id);
      seenTitles.add(ep.title);

      assert.ok(ep.chineseTitle.length > 0);
      assert.ok(ep.setting.length > 0);
      assert.ok(ep.grammarFocus.length > 0 && ep.grammarFormula.length > 0);
      assert.ok(ep.keyVocab.length >= 10, `${ep.id} should have >= 10 key vocab`);
      assert.ok(ep.featuredCast.length >= 3, `${ep.id} should have >= 3 cast members`);
      assert.ok(ep.synopsis.length > 20 && ep.cliffhanger.length > 15);
      assert.equal(ep.scenes.length, 6, `${ep.id} must have 6 scenes`);

      if (ep.featuredCast.some((c) => c.includes('Tào Mạnh Linh') || c.includes('Tào Thư Lại'))) {
        hasTaoManhLinh = true;
      }

      ep.scenes.forEach((sc, sIdx) => {
        totalScenes += 1;
        assert.equal(sc.sceneNumber, sIdx + 1);
        assert.ok(sc.title.length > 0);
        assert.ok(sc.cast.length >= 2, `${ep.id} scene ${sc.sceneNumber} needs >= 2 cast`);
        assert.ok(sc.artDirection.length > 15);
        assert.ok(sc.beat.length > 20);
        assert.ok(sc.dialogue.speaker.length > 0);
        assert.ok(sc.dialogue.hanzi.length > 0);
        assert.ok(sc.dialogue.pinyin.length > 0);
        assert.ok(sc.dialogue.vi.length > 0);
        assert.ok(
          getHoi1SpeakerPortrait(sc.dialogue.speaker).startsWith('/assets/aistudio/'),
          `Portrait must resolve for speaker ${sc.dialogue.speaker}`
        );
      });
    });

    assert.equal(hasTaoManhLinh, true, `Tào Mạnh Linh must appear in HSK ${level} screenplay arc`);

    const md = formatScriptLevelToMarkdown(level, episodes);
    assert.ok(md.includes(`HSK ${level}`));
    assert.equal((md.match(/^## Hồi /gm) ?? []).length, 12);
    assert.equal((md.match(/^### Cảnh /gm) ?? []).length, 72);
  }

  assert.equal(seenIds.size, 60);
  assert.equal(totalScenes, 360);
});

test('server geminiRoleplay validateRoleplayPayload enforces heroine allowlist, non-empty message, and history caps', async () => {
  const { validateRoleplayPayload } = await import('../../server/geminiRoleplay');

  const valid = validateRoleplayPayload({
    heroineId: 'pei_zhaoli',
    hskLevel: 2,
    episodeTitle: 'Hồi 9: Truy Tung Bến Kênh Tây Thị',
    episodeVocab: '船, 从, 到, 往',
    episodeGrammar: '从 A 到 B',
    sceneName: 'Trà Đình',
    userMessage: '你好，裴小姐！从西市到码头远吗？',
    history: Array.from({ length: 20 }, (_, i) => ({
      role: i % 2 === 0 ? 'user' : 'model',
      text: `turn ${i}`,
    })),
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.data.heroineId, 'pei_zhaoli');
    assert.equal(valid.data.hskLevel, 2);
    assert.equal(valid.data.history.length, 12);
  }

  const badHeroine = validateRoleplayPayload({
    heroineId: 'unknown_npc',
    hskLevel: 1,
    userMessage: '你好',
  });
  assert.equal(badHeroine.ok, false);

  const emptyMsg = validateRoleplayPayload({
    heroineId: 'su_mingyue',
    hskLevel: 1,
    userMessage: '   ',
  });
  assert.equal(emptyMsg.ok, false);
});

test('server geminiLearningAi validates pronunciation audio/text payloads and grammar/writing tutor payloads', async () => {
  const { validatePronunciationPayload, validateTutorPayload } = await import(
    '../../server/geminiLearningAi'
  );

  const validSpoken = validatePronunciationPayload({
    targetHanzi: '这是哪里？',
    targetPinyin: 'Zhè shì nǎlǐ?',
    targetVi: 'Đây là đâu?',
    spokenText: 'Zhe shi na li',
    hskLevel: 1,
  });
  assert.equal(validSpoken.ok, true);

  const validAudio = validatePronunciationPayload({
    targetHanzi: '你好',
    audioBase64: 'UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=',
    audioMimeType: 'audio/webm;codecs=opus',
  });
  assert.equal(validAudio.ok, true);
  if (validAudio.ok) {
    assert.equal(validAudio.data.audioMimeType, 'audio/webm');
  }

  const badMime = validatePronunciationPayload({
    targetHanzi: '你好',
    audioBase64: 'AAAA',
    audioMimeType: 'application/x-sh',
  });
  assert.equal(badMime.ok, false);

  const missingInput = validatePronunciationPayload({
    targetHanzi: '你好',
  });
  assert.equal(missingInput.ok, false);

  const validTutor = validateTutorPayload({
    mode: 'grammar',
    hskLevel: 1,
    topicTitle: 'A 是 B',
    question: 'Khi nào không dùng 是 trong tiếng Trung?',
    history: Array.from({ length: 14 }, (_, i) => ({
      role: i % 2 === 0 ? 'user' : 'model',
      text: `msg ${i}`,
    })),
  });
  assert.equal(validTutor.ok, true);
  if (validTutor.ok) {
    assert.equal(validTutor.data.history.length, 8);
  }

  const badMode = validateTutorPayload({
    mode: 'admin',
    question: 'test',
  });
  assert.equal(badMode.ok, false);
});

test('HSK 3 dataset covers 300 unique words disjoint from HSK 1 & 2 and 12 complete 4-skill packs', async () => {
  const { HSK1_ALL_150_WORDS } = await import('../data/hsk1Complete150Data');
  const { HSK2_ALL_150_WORDS } = await import('../data/hsk2Complete150Data');
  const {
    HSK3_ALL_300_WORDS,
    HSK3_12HOI_FOUR_SKILL_PACKS,
    getHsk3WordsForHoi12,
  } = await import('../data/hsk3Complete300Data');

  assert.equal(HSK3_ALL_300_WORDS.length, 300, 'HSK 3 must contain exactly 300 words');

  const hsk1Set = new Set(HSK1_ALL_150_WORDS.map((w) => w.hanzi));
  const hsk2Set = new Set(HSK2_ALL_150_WORDS.map((w) => w.hanzi));
  const hsk3Set = new Set(HSK3_ALL_300_WORDS.map((w) => w.hanzi));

  assert.equal(hsk3Set.size, 300, 'All 300 HSK 3 words must be unique');

  for (const w of HSK3_ALL_300_WORDS) {
    assert.equal(hsk1Set.has(w.hanzi), false, `HSK 3 word "${w.hanzi}" must not overlap HSK 1`);
    assert.equal(hsk2Set.has(w.hanzi), false, `HSK 3 word "${w.hanzi}" must not overlap HSK 2`);
    assert.ok(w.pinyin.length > 0 && w.meaning.length > 0 && w.hanzi.length > 0);
  }

  const cumulative = new Set([...hsk1Set, ...hsk2Set, ...hsk3Set]);
  assert.equal(cumulative.size, 600, 'HSK 1 + 2 + 3 must yield 600 unique cumulative words');

  for (let hoi = 1; hoi <= 12; hoi += 1) {
    const words = getHsk3WordsForHoi12(hoi);
    assert.equal(words.length, 25, `HSK 3 Hồi ${hoi} must have exactly 25 words`);
    const pack = HSK3_12HOI_FOUR_SKILL_PACKS[hoi];
    assert.ok(pack, `HSK 3 Hồi ${hoi} must have a 4-skill pack`);
    assert.equal(pack.listening.length, 3, `HSK 3 Hồi ${hoi} listening needs 3 items`);
    assert.equal(pack.speaking.length, 3, `HSK 3 Hồi ${hoi} speaking needs 3 items`);
    assert.equal(pack.reading.questions.length, 2, `HSK 3 Hồi ${hoi} reading needs 2 questions`);
    assert.equal(pack.writing.length, 2, `HSK 3 Hồi ${hoi} writing needs 2 drills`);
  }
});

test('HSK 3 interactive episodes (IDs 25-36) have 6 scenes, valid composed panels, anchors, grammar, and Socratic challenges', async () => {
  const {
    HSK3_EPISODES,
    HSK3_EXTENDED_LESSONS,
    getHsk3ExtendedForEpisodeId,
  } = await import('../data/hsk3EpisodesData');

  assert.equal(HSK3_EPISODES.length, 12, 'HSK3_EPISODES must have 12 episodes');
  assert.equal(Object.keys(HSK3_EXTENDED_LESSONS).length, 12);

  const fs = await import('node:fs');
  const path = await import('node:path');

  HSK3_EPISODES.forEach((ep, idx) => {
    const expectedId = 25 + idx;
    assert.equal(ep.id, expectedId);
    assert.equal(ep.phase, idx < 6 ? 'half1' : 'half2');

    const ext = getHsk3ExtendedForEpisodeId(ep.id);
    assert.ok(ext, `Extended lesson must exist for episode ${ep.id}`);
    assert.equal(ext.vocab12.length, 12, `HSK 3 Hồi ${idx + 1} needs 12 story vocab items`);
    assert.equal(ext.masterWords?.length, 25, `HSK 3 Hồi ${idx + 1} needs 25 masterWords`);
    assert.ok(ext.fourSkillPack, `HSK 3 Hồi ${idx + 1} must wire fourSkillPack`);
    assert.equal(ext.grammar.length, 2, `HSK 3 Hồi ${idx + 1} needs 2 grammar rules`);
    assert.equal(ext.grammarSamples?.length, 3, `HSK 3 Hồi ${idx + 1} needs 3 grammar samples`);
    assert.equal(ext.challenge.options.length, 3, `HSK 3 Hồi ${idx + 1} challenge needs 3 options`);
    assert.equal(ext.challenge.correctIndex, 0);
    assert.equal(ext.storyPages.length, 6, `HSK 3 Hồi ${idx + 1} must have 6 scenes`);

    ext.storyPages.forEach((sc) => {
      if (sc.composedLayout) {
        assert.equal(sc.composedLayout.cells.length, 4, `Scene ${sc.sceneKey} must have 4 comic cells`);
        sc.composedLayout.cells.forEach((cell) => {
          assert.ok(cell.imageUrl.startsWith('/assets/'), `Cell imageUrl must be local asset: ${cell.imageUrl}`);
          const diskPath = path.join(process.cwd(), 'public', cell.imageUrl.replace(/^\//, ''));
          assert.equal(fs.existsSync(diskPath), true, `Missing local asset on disk: ${diskPath}`);
        });
      } else {
        assert.ok(sc.image.startsWith('/assets/'), `Bespoke scene ${sc.sceneKey} must use local /assets/ image`);
        const diskPath = path.join(process.cwd(), 'public', sc.image.replace(/^\//, ''));
        assert.equal(fs.existsSync(diskPath), true, `Missing bespoke asset on disk: ${diskPath}`);
      }
      assert.equal(sc.panels.length, 3, `Scene ${sc.sceneKey} must have 3 dialogue panels`);
      sc.panels.forEach((p) => {
        assert.ok(p.hanzi.length > 0 && p.pinyin.length > 0 && p.vi.length > 0);
        assert.ok(p.bubbleAnchor, `Panel ${p.panelId} must have bubbleAnchor`);
        assert.ok(p.bubbleAnchor.left >= 0 && p.bubbleAnchor.left <= 85);
        assert.ok(p.bubbleAnchor.top >= 0 && p.bubbleAnchor.top <= 85);
      });
    });

    const uniqueBespoke = new Set(ext.storyPages.map((sc) => sc.image));
    assert.equal(uniqueBespoke.size, 6, `HSK 3 Hồi ${idx + 1} must use 6 unique bespoke comic pages`);
    ext.storyPages.forEach((sc) => {
      assert.equal(
        sc.composedLayout,
        undefined,
        `HSK 3 Hồi ${idx + 1} scene ${sc.sceneKey} should render bespoke full-page art`
      );
    });
  });

  assert.equal(getHsk3ExtendedForEpisodeId(24), null);
  assert.equal(getHsk3ExtendedForEpisodeId(37), null);
});

test('server AI validators and markdown summary support hskLevel 3', async () => {
  const { validateRoleplayPayload } = await import('../../server/geminiRoleplay');
  const { validatePronunciationPayload, validateTutorPayload } = await import(
    '../../server/geminiLearningAi'
  );

  const roleplay3 = validateRoleplayPayload({
    heroineId: 'pei_zhaoli',
    hskLevel: 3,
    userMessage: '我把公文准备好了，越早出发越好。',
  });
  assert.equal(roleplay3.ok, true);
  if (roleplay3.ok) {
    assert.equal(roleplay3.data.hskLevel, 3);
  }

  const pron3 = validatePronunciationPayload({
    targetHanzi: '他把证据交给了钦差。',
    spokenText: 'Ta ba zhengju jiaogeile qinchai',
    hskLevel: 3,
  });
  assert.equal(pron3.ok, true);
  if (pron3.ok) {
    assert.equal(pron3.data.hskLevel, 3);
  }

  const tutor3 = validateTutorPayload({
    mode: 'grammar',
    hskLevel: 3,
    topicTitle: 'Câu chữ 把',
    question: 'Khi nào bắt buộc dùng câu chữ 把 trong HSK 3?',
  });
  assert.equal(tutor3.ok, true);
  if (tutor3.ok) {
    assert.equal(tutor3.data.hskLevel, 3);
  }

  const summary = buildMarkdownSummary({
    reputation: 420,
    completedEpisodeIds: [1, 2],
    completedHsk2EpisodeIds: [13, 14],
    completedHsk3EpisodeIds: [25, 26],
    activeArc: 'hsk3',
    unlockedEpisode: 12,
    hsk2Passed: true,
    hsk3Passed: false,
    activeEpisodeId: 25,
    masteredPhrases: ['我把密件放好了'],
    teaMinutesElapsed: 15,
    heroineBonds: DEFAULT_HEROINE_BONDS,
    midtermPassed: true,
    finalPassed: true,
  });
  assert.ok(summary.includes('HSK 3'), 'Markdown summary must include HSK 3 progress');
  assert.ok(summary.includes('2/12'));
});

test('HSK 4 dataset covers 600 unique words disjoint from HSK 1-3 (cumulative 1,200) and 12 complete 4-skill packs', async () => {
  const { HSK1_ALL_150_WORDS } = await import('../data/hsk1Complete150Data');
  const { HSK2_ALL_150_WORDS } = await import('../data/hsk2Complete150Data');
  const { HSK3_ALL_300_WORDS } = await import('../data/hsk3Complete300Data');
  const {
    HSK4_ALL_600_WORDS,
    HSK4_12HOI_FOUR_SKILL_PACKS,
    getHsk4WordsForHoi12,
  } = await import('../data/hsk4Complete600Data');

  assert.equal(HSK4_ALL_600_WORDS.length, 600, 'HSK 4 must contain exactly 600 words');

  const hsk1Set = new Set(HSK1_ALL_150_WORDS.map((w) => w.hanzi));
  const hsk2Set = new Set(HSK2_ALL_150_WORDS.map((w) => w.hanzi));
  const hsk3Set = new Set(HSK3_ALL_300_WORDS.map((w) => w.hanzi));
  const hsk4Set = new Set(HSK4_ALL_600_WORDS.map((w) => w.hanzi));

  assert.equal(hsk4Set.size, 600, 'All 600 HSK 4 words must be unique');

  for (const w of HSK4_ALL_600_WORDS) {
    assert.equal(hsk1Set.has(w.hanzi), false, `HSK 4 word "${w.hanzi}" must not overlap HSK 1`);
    assert.equal(hsk2Set.has(w.hanzi), false, `HSK 4 word "${w.hanzi}" must not overlap HSK 2`);
    assert.equal(hsk3Set.has(w.hanzi), false, `HSK 4 word "${w.hanzi}" must not overlap HSK 3`);
    assert.ok(w.pinyin.length > 0 && w.meaning.length > 0 && w.hanzi.length > 0);
  }

  const cumulative = new Set([...hsk1Set, ...hsk2Set, ...hsk3Set, ...hsk4Set]);
  assert.equal(cumulative.size, 1200, 'HSK 1 + 2 + 3 + 4 must yield 1,200 unique cumulative words');

  for (let hoi = 1; hoi <= 12; hoi += 1) {
    const words = getHsk4WordsForHoi12(hoi);
    assert.equal(words.length, 50, `HSK 4 Hồi ${hoi} must have exactly 50 words`);
    const pack = HSK4_12HOI_FOUR_SKILL_PACKS[hoi];
    assert.ok(pack, `HSK 4 Hồi ${hoi} must have a 4-skill pack`);
    assert.equal(pack.listening.length, 3, `HSK 4 Hồi ${hoi} listening needs 3 items`);
    assert.equal(pack.speaking.length, 3, `HSK 4 Hồi ${hoi} speaking needs 3 items`);
    assert.equal(pack.reading.questions.length, 2, `HSK 4 Hồi ${hoi} reading needs 2 questions`);
    assert.equal(pack.writing.length, 2, `HSK 4 Hồi ${hoi} writing needs 2 drills`);
  }
});

test('HSK 4 interactive episodes (IDs 37-48) have 6 scenes, valid composed panels, anchors, grammar, and Socratic challenges', async () => {
  const {
    HSK4_EPISODES,
    HSK4_EXTENDED_LESSONS,
    getHsk4ExtendedForEpisodeId,
  } = await import('../data/hsk4EpisodesData');

  assert.equal(HSK4_EPISODES.length, 12, 'HSK4_EPISODES must have 12 episodes');
  assert.equal(Object.keys(HSK4_EXTENDED_LESSONS).length, 12);

  const fs = await import('node:fs');
  const path = await import('node:path');

  HSK4_EPISODES.forEach((ep, idx) => {
    const expectedId = 37 + idx;
    assert.equal(ep.id, expectedId);
    assert.equal(ep.phase, idx < 6 ? 'half1' : 'half2');

    const ext = getHsk4ExtendedForEpisodeId(ep.id);
    assert.ok(ext, `Extended lesson must exist for HSK 4 episode ${ep.id}`);
    assert.equal(ext.hskLevel, 4);
    assert.equal(ext.vocab12.length, 12, `HSK 4 Hồi ${idx + 1} needs 12 story vocab items`);
    assert.equal(ext.masterWords?.length, 50, `HSK 4 Hồi ${idx + 1} needs 50 masterWords`);
    assert.ok(ext.fourSkillPack, `HSK 4 Hồi ${idx + 1} must wire fourSkillPack`);
    assert.equal(ext.grammar.length, 2, `HSK 4 Hồi ${idx + 1} needs 2 grammar rules`);
    assert.equal(ext.grammarSamples?.length, 3, `HSK 4 Hồi ${idx + 1} needs 3 grammar samples`);
    assert.equal(ext.challenge.options.length, 3, `HSK 4 Hồi ${idx + 1} challenge needs 3 options`);
    assert.equal(ext.challenge.correctIndex, 0);
    assert.equal(ext.storyPages.length, 6, `HSK 4 Hồi ${idx + 1} must have 6 scenes`);

    ext.storyPages.forEach((sc) => {
      if (sc.composedLayout) {
        assert.equal(sc.composedLayout.cells.length, 4, `Scene ${sc.sceneKey} must have 4 comic cells`);
        sc.composedLayout.cells.forEach((cell) => {
          assert.ok(cell.imageUrl.startsWith('/assets/'), `Cell imageUrl must be local asset: ${cell.imageUrl}`);
          const diskPath = path.join(process.cwd(), 'public', cell.imageUrl.replace(/^\//, ''));
          assert.equal(fs.existsSync(diskPath), true, `Missing local asset on disk: ${diskPath}`);
        });
      } else {
        assert.ok(sc.image.startsWith('/assets/'), `Bespoke scene ${sc.sceneKey} must use local /assets/ image`);
        const diskPath = path.join(process.cwd(), 'public', sc.image.replace(/^\//, ''));
        assert.equal(fs.existsSync(diskPath), true, `Missing bespoke asset on disk: ${diskPath}`);
      }
      assert.equal(sc.panels.length, 3, `Scene ${sc.sceneKey} must have 3 dialogue panels`);
      sc.panels.forEach((p) => {
        assert.ok(p.hanzi.length > 0 && p.pinyin.length > 0 && p.vi.length > 0);
        assert.ok(p.bubbleAnchor, `Panel ${p.panelId} must have bubbleAnchor`);
        assert.ok(p.bubbleAnchor.left >= 0 && p.bubbleAnchor.left <= 85);
        assert.ok(p.bubbleAnchor.top >= 0 && p.bubbleAnchor.top <= 85);
      });
    });

    if (
      ep.id === 37 ||
      ep.id === 39 ||
      ep.id === 40 ||
      ep.id === 41 ||
      ep.id === 42 ||
      ep.id === 43 ||
      ep.id === 44 ||
      ep.id === 45 ||
      ep.id === 46 ||
      ep.id === 47 ||
      ep.id === 48
    ) {
      const hoiLabel = ep.id - 36;
      const uniqueBespoke = new Set(ext.storyPages.map((sc) => sc.image));
      assert.equal(uniqueBespoke.size, 6, `HSK 4 Hồi ${hoiLabel} must use 6 unique bespoke comic pages`);
      ext.storyPages.forEach((sc) => {
        assert.equal(
          sc.composedLayout,
          undefined,
          `HSK 4 Hồi ${hoiLabel} scene ${sc.sceneKey} should render bespoke full-page art`
        );
      });
    }
    if (ep.id === 38) {
      assert.equal(
        ext.storyPages.filter((sc) => !sc.composedLayout).length,
        6,
        'HSK 4 Hồi 2 must use 6 bespoke comic pages'
      );
    }
  });

  assert.equal(getHsk4ExtendedForEpisodeId(36), null);
  assert.equal(getHsk4ExtendedForEpisodeId(49), null);
});

test('server AI validators, high court ranks, and markdown summary support hskLevel 4', async () => {
  const { validateRoleplayPayload } = await import('../../server/geminiRoleplay');
  const { validatePronunciationPayload, validateTutorPayload } = await import(
    '../../server/geminiLearningAi'
  );

  assert.equal(getRankByReputation(260).title, 'Tam phẩm Thượng thư');
  assert.equal(getRankByReputation(420).title, 'Nhất phẩm Nhiếp chính');

  const roleplay4 = validateRoleplayPayload({
    heroineId: 'pei_zhaoli',
    hskLevel: 4,
    userMessage: '既然证据确凿，我们就不必再拖延了。',
  });
  assert.equal(roleplay4.ok, true);
  if (roleplay4.ok) {
    assert.equal(roleplay4.data.hskLevel, 4);
  }

  const pron4 = validatePronunciationPayload({
    targetHanzi: '不管遇到什么困难，都要坚持原则。',
    spokenText: 'Buguan yudao shenme kunnan, dou yao jianchi yuanze',
    hskLevel: 4,
  });
  assert.equal(pron4.ok, true);
  if (pron4.ok) {
    assert.equal(pron4.data.hskLevel, 4);
  }

  const tutor4 = validateTutorPayload({
    mode: 'grammar',
    hskLevel: 4,
    topicTitle: '既然……就……',
    question: 'Phân biệt 既然……就…… và 因为……所以…… trong HSK 4?',
  });
  assert.equal(tutor4.ok, true);
  if (tutor4.ok) {
    assert.equal(tutor4.data.hskLevel, 4);
  }

  const summary = buildMarkdownSummary({
    reputation: 460,
    completedEpisodeIds: [1, 2],
    completedHsk2EpisodeIds: [13, 14],
    completedHsk3EpisodeIds: [25, 26],
    completedHsk4EpisodeIds: [37, 38, 39],
    activeArc: 'hsk4',
    unlockedEpisode: 12,
    hsk2Passed: true,
    hsk3Passed: true,
    hsk4Passed: false,
    activeEpisodeId: 37,
    masteredPhrases: ['既然证据确凿，就不必再拖延'],
    teaMinutesElapsed: 22,
    heroineBonds: DEFAULT_HEROINE_BONDS,
    midtermPassed: true,
    finalPassed: true,
  });
  assert.ok(summary.includes('HSK 4'), 'Markdown summary must include HSK 4 progress');
  assert.ok(summary.includes('3/12'));
  assert.ok(summary.includes('Nhất phẩm Nhiếp chính'));
  assert.ok(summary.includes('Khảo hạch Khâm Sai Tây Hành (HSK 3)'));
  assert.ok(summary.includes('Đại khảo Triều Đường Phong Vân (HSK 4)'));
});

test('HSK_MASTER_1200_DECK aggregates exactly 1,200 unique HSK 1-4 words (150+150+300+600) with accurate filters', async () => {
  const {
    HSK_MASTER_1200_DECK,
    HSK_MASTER_LEVEL_COUNTS,
    getMasterDeckByFilter,
  } = await import('../data/hskMasterDeck');

  assert.equal(HSK_MASTER_LEVEL_COUNTS[1], 150);
  assert.equal(HSK_MASTER_LEVEL_COUNTS[2], 150);
  assert.equal(HSK_MASTER_LEVEL_COUNTS[3], 300);
  assert.equal(HSK_MASTER_LEVEL_COUNTS[4], 600);
  assert.equal(HSK_MASTER_1200_DECK.length, 1200);

  const uniqueIds = new Set(HSK_MASTER_1200_DECK.map((c) => c.id));
  assert.equal(uniqueIds.size, 1200, 'Every card in the 1,200-word deck must have a unique ID');

  for (const card of HSK_MASTER_1200_DECK) {
    assert.ok(card.hanzi.length > 0 && card.pinyin.length > 0 && card.meaning.length > 0);
    assert.ok(card.hoiNumber >= 1 && card.hoiNumber <= 12);
  }

  const hsk4Hoi12 = getMasterDeckByFilter({ hskLevel: 4, hoiNumber: 12 });
  assert.equal(hsk4Hoi12.length, 50);
  assert.ok(hsk4Hoi12.every((c) => c.hskLevel === 4 && c.hoiNumber === 12));

  const searchTea = getMasterDeckByFilter({ hskLevel: 1, hoiNumber: 'all', query: '茶' });
  assert.ok(searchTea.some((c) => c.hanzi === '茶'));
});

test('srsEngine computes SM-2 transitions, enforces easeFactor >= 1.3, builds prioritized queues, and computes stats', async () => {
  const {
    buildSrsStudyQueue,
    formatNextIntervalLabel,
    getSrsStats,
    isSrsCardMastered,
    reviewSrsCard,
  } = await import('./srsEngine');

  const t0 = 1_700_000_000_000;
  const DAY = 24 * 60 * 60 * 1000;

  // Fresh card rated 'good' -> 1 day, then second 'good' -> 6 days (mastered!)
  const r1 = reviewSrsCard(undefined, 'hsk1-茶', 'good', t0);
  assert.equal(r1.intervalDays, 1);
  assert.equal(r1.repetitions, 1);
  assert.equal(isSrsCardMastered(r1), false);

  const r2 = reviewSrsCard(r1, 'hsk1-茶', 'good', t0 + DAY);
  assert.equal(r2.intervalDays, 6);
  assert.equal(r2.repetitions, 2);
  assert.equal(isSrsCardMastered(r2), true);

  // Third 'easy' expands interval further and raises easeFactor
  const r3 = reviewSrsCard(r2, 'hsk1-茶', 'easy', t0 + 7 * DAY);
  assert.ok(r3.intervalDays > 6);
  assert.ok(r3.easeFactor > r2.easeFactor);

  // Repeated 'again' resets repetitions, increments lapses, and never drops easeFactor below 1.3
  let lapsed = r3;
  for (let i = 0; i < 12; i += 1) {
    lapsed = reviewSrsCard(lapsed, 'hsk1-茶', 'again', t0 + 8 * DAY + i * 1000);
  }
  assert.equal(lapsed.repetitions, 0);
  assert.equal(lapsed.lapses, 12);
  assert.equal(lapsed.easeFactor, 1.3);
  assert.equal(formatNextIntervalLabel(undefined, 'hsk1-茶', 'again', t0), '10 phút');
  assert.equal(formatNextIntervalLabel(undefined, 'hsk1-茶', 'hard', t0), '12 giờ');
  assert.equal(formatNextIntervalLabel(undefined, 'hsk1-茶', 'good', t0), '1 ngày');
  assert.equal(formatNextIntervalLabel(undefined, 'hsk1-茶', 'easy', t0), '4 ngày');

  // Queue prioritization: due card first, then unseen card, excluding future card in 'due' mode
  const cards = [{ id: 'future' }, { id: 'unseen' }, { id: 'overdue' }];
  const state = {
    future: reviewSrsCard(undefined, 'future', 'easy', t0),
    overdue: { ...reviewSrsCard(undefined, 'overdue', 'good', t0 - 3 * DAY), dueAt: t0 - DAY },
  };
  const dueQueue = buildSrsStudyQueue(cards, state, 'due', t0);
  assert.deepEqual(
    dueQueue.map((c) => c.id),
    ['overdue', 'unseen']
  );

  const stats = getSrsStats(['future', 'unseen', 'overdue'], state, t0);
  assert.equal(stats.total, 3);
  assert.equal(stats.due, 1);
  assert.equal(stats.unseen, 1);
  assert.equal(stats.learning, 2);
});

test('HSK 3 and HSK 4 official milestone Socratic exams have 6 valid questions each and grant +150 / +200 rewards', async () => {
  const { HSK3_EXAM_QUIZ, HSK4_EXAM_QUIZ } = await import('../data/hsk34MilestoneExams');

  assert.equal(HSK3_EXAM_QUIZ.length, 6);
  assert.equal(HSK4_EXAM_QUIZ.length, 6);

  for (const q of [...HSK3_EXAM_QUIZ, ...HSK4_EXAM_QUIZ]) {
    assert.ok(q.id.length > 0 && q.prompt.length > 10);
    assert.equal(q.options.length, 3);
    assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
    assert.ok(q.hintStep1.length > 10 && q.hintStep2.length > 10 && q.explanation.length > 10);
  }

  const r3 = getMilestoneExamReward('hsk3');
  assert.equal(r3.bonusReputation, 150);
  assert.ok(r3.badgeTitle.includes('Tam phẩm Thượng thư'));

  const r4 = getMilestoneExamReward('hsk4');
  assert.equal(r4.bonusReputation, 200);
  assert.ok(r4.badgeTitle.includes('Nhất phẩm Nhiếp chính'));
});

test('AI validators cover handwriting, SRS sentence, mistake coach, Gemini TTS, and HSK 5-6', async () => {
  const {
    validateHandwritingPayload,
    validateSrsSentencePayload,
    validateMistakeCoachPayload,
    validateTutorPayload,
  } = await import('../../server/geminiLearningAi');
  const { validateRoleplayPayload } = await import('../../server/geminiRoleplay');
  const { validateTtsPayload, ALLOWED_TTS_VOICES } = await import('../../server/geminiTts');

  const samplePngBase64 =
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';

  const hwOk = validateHandwritingPayload({
    targetChar: '茶',
    targetPinyin: 'chá',
    meaningVi: 'Trà',
    expectedRadicals: '艹 (Thảo đầu), 人 (Người), 木 (Cây)',
    expectedStrokesCount: 9,
    drawnStrokeCount: 9,
    imageBase64: samplePngBase64,
    imageMimeType: 'image/png',
  });
  assert.equal(hwOk.ok, true);
  if (hwOk.ok) {
    assert.equal(hwOk.data.targetChar, '茶');
    assert.equal(hwOk.data.imageMimeType, 'image/png');
    assert.ok(!hwOk.data.imageBase64.startsWith('data:'));
  }

  const hwBad = validateHandwritingPayload({ targetChar: '茶', imageBase64: 'not*base64!' });
  assert.equal(hwBad.ok, false);

  const srsOk = validateSrsSentencePayload({
    targetHanzi: '原则',
    targetPinyin: 'yuánzé',
    targetMeaningVi: 'Nguyên tắc',
    hskLevel: 4,
    userSentence: '不管遇到什么困难，我们都要坚持原则。',
  });
  assert.equal(srsOk.ok, true);
  if (srsOk.ok) {
    assert.equal(srsOk.data.hskLevel, 4);
  }
  assert.equal(validateSrsSentencePayload({ targetHanzi: '茶', userSentence: '   ' }).ok, false);

  const mistakeOk = validateMistakeCoachPayload({
    mistakes: [
      {
        course: 'HSK 3',
        chapterTitle: 'Hồi 2',
        prompt: 'Chọn câu chữ 把 đúng',
        wrongOption: '我把书看。',
        correctOption: '我把书看完了。',
        wrongCount: 2,
      },
    ],
  });
  assert.equal(mistakeOk.ok, true);
  assert.equal(validateMistakeCoachPayload({ mistakes: [] }).ok, false);

  assert.ok(ALLOWED_TTS_VOICES.includes('Kore'));
  const ttsOk = validateTtsPayload({ text: '你好，请喝茶！', voiceName: 'Zephyr' });
  assert.equal(ttsOk.ok, true);
  if (ttsOk.ok) {
    assert.equal(ttsOk.data.voiceName, 'Zephyr');
  }
  const ttsFallbackVoice = validateTtsPayload({ text: '谢谢', voiceName: 'UnknownVoice' });
  assert.equal(ttsFallbackVoice.ok, true);
  if (ttsFallbackVoice.ok) {
    assert.equal(ttsFallbackVoice.data.voiceName, 'Kore');
  }
  assert.equal(validateTtsPayload({ text: '' }).ok, false);

  const roleplay6 = validateRoleplayPayload({
    heroineId: 'pei_zhaoli',
    hskLevel: 6,
    userMessage: '眼下局势错综复杂，我们务必审时度势。',
  });
  assert.equal(roleplay6.ok, true);
  if (roleplay6.ok) {
    assert.equal(roleplay6.data.hskLevel, 6);
  }

  const tutor5 = validateTutorPayload({
    mode: 'grammar',
    hskLevel: 5,
    topicTitle: 'HSK 5',
    question: 'Cách dùng 从而 trong văn viết?',
  });
  assert.equal(tutor5.ok, true);
  if (tutor5.ok) {
    assert.equal(tutor5.data.hskLevel, 5);
  }
});

test('HSK 5 complete 600 words, 12 4-skill packs, 12 episodes (49..60), milestone exam, and 72 art prompts are consistent and valid', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const { HSK_MASTER_1200_DECK } = await import('../data/hskMasterDeck');
  const { HSK5_ALL_600_WORDS, HSK5_WORDS_BY_HOI } = await import('../data/hsk5Complete600Data');
  const { HSK5_12HOI_FOUR_SKILL_PACKS } = await import('../data/hsk5FourSkillsData');
  const { HSK5_EPISODES, HSK5_EXTENDED_LESSONS, getHsk5ExtendedForEpisodeId } = await import(
    '../data/hsk5EpisodesData'
  );
  const { HSK5_EXAM_QUIZ } = await import('../data/hsk34MilestoneExams');
  const { HSK5_ART_PROMPTS, formatHsk5ArtPromptsMarkdown, getHsk5ArtPrompt } = await import(
    '../data/hsk5ArtPrompts'
  );

  // 1. Vocabulary integrity: 600 unique words, 12 x 50, zero overlap with HSK 1-4 (1,200 words)
  assert.equal(HSK_MASTER_1200_DECK.length, 1200);
  assert.equal(HSK5_ALL_600_WORDS.length, 600);
  const hsk5Unique = new Set(HSK5_ALL_600_WORDS.map((w) => w.hanzi));
  assert.equal(hsk5Unique.size, 600, 'HSK 5 must contain 600 unique hanzi');
  const hsk14Set = new Set(HSK_MASTER_1200_DECK.map((c) => c.hanzi));
  for (const w of HSK5_ALL_600_WORDS) {
    assert.equal(hsk14Set.has(w.hanzi), false, `HSK 5 word ${w.hanzi} must not overlap HSK 1-4`);
    assert.ok(w.hanzi.length > 0 && w.pinyin.length > 0 && w.meaning.length > 0);
  }
  for (let h = 1; h <= 12; h += 1) {
    assert.equal(HSK5_WORDS_BY_HOI[h].length, 50, `HSK 5 Hồi ${h} must have 50 words`);
  }

  // 2. 12 four-skill packs
  const hsk5Packs = Object.values(HSK5_12HOI_FOUR_SKILL_PACKS);
  assert.equal(hsk5Packs.length, 12);
  hsk5Packs.forEach((pack, idx) => {
    assert.equal(pack.hoi, idx + 1);
    assert.ok(pack.listening.length >= 2);
    assert.ok(pack.speaking.length >= 2);
    assert.ok(pack.reading.questions.length >= 2);
    assert.ok(pack.writing.length >= 2);
  });

  // 3. 12 interactive episodes (IDs 49..60) & 72 scenes on disk
  assert.equal(HSK5_EPISODES.length, 12);
  assert.equal(Object.keys(HSK5_EXTENDED_LESSONS).length, 12);
  HSK5_EPISODES.forEach((ep, idx) => {
    assert.equal(ep.id, 49 + idx);
    const ext = getHsk5ExtendedForEpisodeId(ep.id);
    assert.ok(ext, `Missing extended lesson for HSK 5 episode ${ep.id}`);
    assert.equal(ext.hskLevel, 5);
    assert.equal(ext.number, idx + 1);
    assert.equal(ext.masterWords?.length, 50);
    assert.equal(ext.storyPages.length, 6);
    assert.equal(ext.challenge.options.length, 3);
    assert.equal(ext.challenge.correctIndex, 0);

    ext.storyPages.forEach((sc) => {
      assert.equal(sc.panels.length, 3, `Scene ${sc.sceneKey} must have 3 panels`);
      if (sc.composedLayout) {
        assert.equal(sc.composedLayout.cells.length, 4);
        sc.composedLayout.cells.forEach((cell) => {
          const diskPath = path.join(process.cwd(), 'public', cell.imageUrl.replace(/^\//, ''));
          assert.equal(fs.existsSync(diskPath), true, `Missing local asset on disk: ${diskPath}`);
        });
      } else {
        assert.ok(sc.image.startsWith('/assets/'), `Bespoke scene ${sc.sceneKey} must use local /assets/ image`);
        const diskPath = path.join(process.cwd(), 'public', sc.image.replace(/^\//, ''));
        assert.equal(fs.existsSync(diskPath), true, `Missing bespoke asset on disk: ${diskPath}`);
      }
      sc.panels.forEach((p) => {
        assert.ok(p.hanzi.length > 0 && p.pinyin.length > 0 && p.vi.length > 0);
        assert.ok(p.bubbleAnchor, `Panel ${p.panelId} missing bubbleAnchor`);
        assert.ok(p.bubbleAnchor.left >= 0 && p.bubbleAnchor.left <= 85);
        assert.ok(p.bubbleAnchor.top >= 0 && p.bubbleAnchor.top <= 85);
      });
    });

    if (ep.id >= 49 && ep.id <= 60) {
      assert.equal(
        ext.storyPages.filter((sc) => !sc.composedLayout).length,
        6,
        `HSK 5 Hồi ${ep.id - 48} must have 6 bespoke pages`
      );
    }
  });
  assert.equal(getHsk5ExtendedForEpisodeId(48), null);
  assert.equal(getHsk5ExtendedForEpisodeId(61), null);

  // 4. Exam, rank, & markdown summary
  assert.equal(HSK5_EXAM_QUIZ.length, 6);
  const r5 = getMilestoneExamReward('hsk5');
  assert.equal(r5.bonusReputation, 250);
  assert.ok(r5.badgeTitle.includes('Cửu Ngũ Chí Tôn'));
  assert.equal(getRankByReputation(650).title, 'Cửu Ngũ Chí Tôn');

  const md5 = buildMarkdownSummary({
    reputation: 700,
    completedEpisodeIds: [1],
    completedHsk2EpisodeIds: [13],
    completedHsk3EpisodeIds: [25],
    completedHsk4EpisodeIds: [37],
    completedHsk5EpisodeIds: [49, 50],
    activeArc: 'hsk5',
    unlockedEpisode: 12,
    hsk2Passed: true,
    hsk3Passed: true,
    hsk4Passed: true,
    hsk5Passed: true,
    activeEpisodeId: 49,
    masteredPhrases: ['从长计议'],
    teaMinutesElapsed: 30,
    heroineBonds: DEFAULT_HEROINE_BONDS,
    midtermPassed: true,
    finalPassed: true,
  });
  assert.ok(md5.includes('HSK 5'));
  assert.ok(md5.includes('2/12'));
  assert.ok(md5.includes('Cửu Ngũ Chí Tôn'));

  // 5. 72-scene Art Prompt Pack (standardized HSK 1-4 visual continuity & costume-lock integrity)
  const { HSK5_CHARACTER_VISUAL_LOCKS, resolveHsk5CharacterVisualLock } = await import(
    '../data/hsk5ArtPrompts'
  );
  const { HSK5_SCRIPT_BIBLE } = await import('../data/hsk5ScriptBible');
  assert.equal(HSK5_ART_PROMPTS.length, 72);
  for (let h = 1; h <= 12; h += 1) {
    for (let s = 1; s <= 6; s += 1) {
      const prompt = getHsk5ArtPrompt(h, s);
      assert.ok(prompt, `Missing HSK 5 art prompt for Hồi ${h} Cảnh ${s}`);
      assert.equal(prompt.aspectRatio, '4:3');
      assert.ok(prompt.fullPrompt.length > 200);
      assert.ok(
        prompt.fullPrompt.includes('NO speech bubbles') && prompt.fullPrompt.includes('NO text'),
        `H${h}C${s} must enforce bubble-free/text-free manhua art for app overlays`
      );
      assert.equal(prompt.speechBubbles.length, 1, `H${h}C${s} must keep only its canonical reference line`);

      // Costume-lock timeline discipline
      if (h <= 6) {
        assert.equal(
          prompt.fullPrompt.includes('Dragon Emperor Robe'),
          false,
          `H${h}C${s} must not mention Dragon Emperor Robe before Hồi 7`
        );
      }
      if (h <= 7) {
        assert.equal(
          prompt.fullPrompt.includes('Phoenix Empress Gown'),
          false,
          `H${h}C${s} must not mention Phoenix Empress Gown before Hồi 8`
        );
      }
      if (h >= 7) {
        assert.equal(
          /First-Rank.*Regent/i.test(prompt.fullPrompt),
          false,
          `H${h}C${s} must not mention First-Rank Regent robe after Hồi 6`
        );
      }

      // Every cast member from the script bible must have a visual lock in the prompt
      const bibleScene = HSK5_SCRIPT_BIBLE[h - 1]?.scenes[s - 1];
      assert.ok(bibleScene, `Missing HSK 5 script bible scene H${h}C${s}`);
      for (const castMember of bibleScene.cast) {
        assert.ok(
          prompt.characterStyling.includes(castMember),
          `H${h}C${s} missing visual lock for ${castMember}`
        );
      }
    }
  }
  // Exact dynamic costume locks (Regent -> Incognito -> Split -> Emperor -> Incognito; Noblewoman -> Empress)
  assert.ok(resolveHsk5CharacterVisualLock('Lý Triêu Tu', 1, 1).includes('First-Rank Regent'));
  assert.ok(resolveHsk5CharacterVisualLock('Lý Triêu Tu', 5, 4).includes('incognito'));
  assert.ok(resolveHsk5CharacterVisualLock('Lý Triêu Tu', 11, 1).includes('NO Dragon Robe'));
  assert.ok(getHsk5ArtPrompt(7, 1)?.characterStyling.includes('Dragon Emperor Robe'));
  assert.ok(getHsk5ArtPrompt(7, 6)?.characterStyling.includes('NOT wearing Empress Phoenix Crown yet'));
  assert.ok(getHsk5ArtPrompt(8, 1)?.characterStyling.includes('Phoenix Empress Gown'));
  // Canonical supporting character locks
  assert.ok(HSK5_CHARACTER_VISUAL_LOCKS['Trình Vân Lăng'].includes('female'));
  assert.ok(HSK5_CHARACTER_VISUAL_LOCKS['Trình Nhật Linh'].includes('NO glasses'));
  assert.ok(HSK5_CHARACTER_VISUAL_LOCKS['Ngụy Hồng Linh'].includes('NO glasses'));
  assert.ok(HSK5_CHARACTER_VISUAL_LOCKS['Tào Mạnh Linh'].includes('NO glasses'));

  const mdPrompts = formatHsk5ArtPromptsMarkdown();
  assert.ok(mdPrompts.includes('## Hồi 1:'));
  assert.ok(mdPrompts.includes('## Hồi 12:'));
  assert.ok(mdPrompts.includes('### Hồi 12 · Cảnh 6:'));
  assert.ok(mdPrompts.includes('KHÔNG vẽ chữ'));
});

test('HSK 6 complete 600 words, 12 4-skill packs, 12 episodes (61..72), milestone exam, and 72 art prompts are consistent and valid', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const { HSK_MASTER_1200_DECK } = await import('../data/hskMasterDeck');
  const { HSK5_ALL_600_WORDS } = await import('../data/hsk5Complete600Data');
  const { HSK6_ALL_600_WORDS, HSK6_WORDS_BY_HOI } = await import('../data/hsk6Complete600Data');
  const { HSK6_12HOI_FOUR_SKILL_PACKS } = await import('../data/hsk6FourSkillsData');
  const { HSK6_EPISODES, HSK6_EXTENDED_LESSONS, getHsk6ExtendedForEpisodeId } = await import(
    '../data/hsk6EpisodesData'
  );
  const { HSK6_EXAM_QUIZ } = await import('../data/hsk34MilestoneExams');
  const { HSK6_ART_PROMPTS, formatHsk6ArtPromptsMarkdown, getHsk6ArtPrompt } = await import(
    '../data/hsk6ArtPrompts'
  );
  const { getEpisodeChallenge } = await import('../data/episodeChallenges');
  await (await import('../data/hskLevelBundles')).loadHskLevel(6);

  // 1. Vocabulary integrity: 600 unique words, 12 x 50, zero overlap with HSK 1-5 (1,800 words -> 2,400 unique)
  assert.equal(HSK_MASTER_1200_DECK.length, 1200);
  assert.equal(HSK5_ALL_600_WORDS.length, 600);
  assert.equal(HSK6_ALL_600_WORDS.length, 600);
  const hsk6Unique = new Set(HSK6_ALL_600_WORDS.map((w) => w.hanzi));
  assert.equal(hsk6Unique.size, 600, 'HSK 6 must contain 600 unique hanzi');
  const hsk15Set = new Set([
    ...HSK_MASTER_1200_DECK.map((c) => c.hanzi),
    ...HSK5_ALL_600_WORDS.map((w) => w.hanzi),
  ]);
  for (const w of HSK6_ALL_600_WORDS) {
    assert.equal(hsk15Set.has(w.hanzi), false, `HSK 6 word ${w.hanzi} must not overlap HSK 1-5`);
    assert.ok(w.hanzi.length > 0 && w.pinyin.length > 0 && w.meaning.length > 0);
  }
  for (let h = 1; h <= 12; h += 1) {
    assert.equal(HSK6_WORDS_BY_HOI[h].length, 50, `HSK 6 Hồi ${h} must have 50 words`);
  }

  // 2. 12 four-skill packs
  const hsk6Packs = Object.values(HSK6_12HOI_FOUR_SKILL_PACKS);
  assert.equal(hsk6Packs.length, 12);
  hsk6Packs.forEach((pack, idx) => {
    assert.equal(pack.hoi, idx + 1);
    assert.ok(pack.listening.length >= 2);
    assert.ok(pack.speaking.length >= 2);
    assert.ok(pack.reading.questions.length >= 2);
    assert.ok(pack.writing.length >= 2);
  });

  // 3. 12 interactive episodes (IDs 61..72) & 72 scenes on disk
  assert.equal(HSK6_EPISODES.length, 12);
  assert.equal(Object.keys(HSK6_EXTENDED_LESSONS).length, 12);
  HSK6_EPISODES.forEach((ep, idx) => {
    assert.equal(ep.id, 61 + idx);
    const ch6 = getEpisodeChallenge(ep.id);
    assert.equal(ch6.episodeId, ep.id, `Missing HSK 6 challenge for episode ${ep.id}`);
    const ext = getHsk6ExtendedForEpisodeId(ep.id);
    assert.ok(ext, `Missing extended lesson for HSK 6 episode ${ep.id}`);
    assert.equal(ext.hskLevel, 6);
    assert.equal(ext.number, idx + 1);
    assert.equal(ext.masterWords?.length, 50);
    assert.equal(ext.storyPages.length, 6);
    assert.equal(ext.challenge.options.length, 3);
    assert.equal(ext.challenge.correctIndex, 0);

    ext.storyPages.forEach((sc) => {
      assert.equal(sc.panels.length, 3, `Scene ${sc.sceneKey} must have 3 panels`);
      if (sc.composedLayout) {
        assert.equal(sc.composedLayout.cells.length, 4);
        sc.composedLayout.cells.forEach((cell) => {
          const diskPath = path.join(process.cwd(), 'public', cell.imageUrl.replace(/^\//, ''));
          assert.equal(fs.existsSync(diskPath), true, `Missing local asset on disk: ${diskPath}`);
        });
      } else {
        assert.ok(sc.image.startsWith('/assets/'), `Bespoke scene ${sc.sceneKey} must use local /assets/ image`);
        const diskPath = path.join(process.cwd(), 'public', sc.image.replace(/^\//, ''));
        assert.equal(fs.existsSync(diskPath), true, `Missing bespoke asset on disk: ${diskPath}`);
      }
      sc.panels.forEach((p) => {
        assert.ok(p.hanzi.length > 0 && p.pinyin.length > 0 && p.vi.length > 0);
        assert.ok(p.bubbleAnchor, `Panel ${p.panelId} missing bubbleAnchor`);
        assert.ok(p.bubbleAnchor.left >= 0 && p.bubbleAnchor.left <= 85);
        assert.ok(p.bubbleAnchor.top >= 0 && p.bubbleAnchor.top <= 85);
      });
    });

    if (ep.id >= 61 && ep.id <= 72) {
      assert.equal(
        ext.storyPages.filter((sc) => !sc.composedLayout).length,
        6,
        `HSK 6 Hồi ${ep.id - 60} must have 6 bespoke pages`
      );
    }
  });
  assert.equal(getHsk6ExtendedForEpisodeId(60), null);
  assert.equal(getHsk6ExtendedForEpisodeId(73), null);

  // 4. Exam, rank, & markdown summary
  assert.equal(HSK6_EXAM_QUIZ.length, 6);
  const r6 = getMilestoneExamReward('hsk6');
  assert.equal(r6.bonusReputation, 300);
  assert.ok(r6.badgeTitle.includes('Thiên tử Đại Đường'));
  assert.equal(getRankByReputation(950).title, 'Thiên tử Đại Đường');

  const md6 = buildMarkdownSummary({
    reputation: 1000,
    completedEpisodeIds: [1],
    completedHsk2EpisodeIds: [13],
    completedHsk3EpisodeIds: [25],
    completedHsk4EpisodeIds: [37],
    completedHsk5EpisodeIds: [49],
    completedHsk6EpisodeIds: [61, 62, 63],
    activeArc: 'hsk6',
    unlockedEpisode: 12,
    hsk2Passed: true,
    hsk3Passed: true,
    hsk4Passed: true,
    hsk5Passed: true,
    hsk6Passed: true,
    activeEpisodeId: 61,
    masteredPhrases: ['未雨绸缪'],
    teaMinutesElapsed: 35,
    heroineBonds: DEFAULT_HEROINE_BONDS,
    midtermPassed: true,
    finalPassed: true,
  });
  assert.ok(md6.includes('HSK 6'));
  assert.ok(md6.includes('3/12'));
  assert.ok(md6.includes('Thiên tử Đại Đường'));

  // 5. 72-scene Art Prompt Pack (standardized HSK 1-5 visual continuity & dynamic costume-lock integrity)
  const { HSK6_CHARACTER_VISUAL_LOCKS, resolveHsk6CharacterVisualLock } = await import(
    '../data/hsk6ArtPrompts'
  );
  const { HSK6_SCRIPT_BIBLE } = await import('../data/hsk6ScriptBible');
  assert.equal(HSK6_ART_PROMPTS.length, 72);
  for (let h = 1; h <= 12; h += 1) {
    for (let s = 1; s <= 6; s += 1) {
      const prompt = getHsk6ArtPrompt(h, s);
      assert.ok(prompt, `Missing HSK 6 art prompt for Hồi ${h} Cảnh ${s}`);
      assert.equal(prompt.aspectRatio, '4:3');
      assert.ok(prompt.fullPrompt.length > 200);
      assert.ok(
        prompt.fullPrompt.includes('NO speech bubbles') && prompt.fullPrompt.includes('NO text'),
        `HSK 6 H${h}C${s} must enforce bubble-free/text-free manhua art for app overlays`
      );
      assert.equal(prompt.speechBubbles.length, 1, `HSK 6 H${h}C${s} must keep only its canonical reference line`);

      const isDrought = h === 3 && s <= 5;
      const isIncognito = (h === 10 && s >= 5) || h === 11;
      if (isDrought) {
        assert.equal(
          prompt.fullPrompt.includes('majestic black-and-gold Dragon Emperor Robe'),
          false,
          `HSK 6 H${h}C${s} drought scene must not wear Dragon Emperor Robe`
        );
      }
      if (isIncognito) {
        assert.equal(
          prompt.fullPrompt.includes('majestic black-and-gold Dragon Emperor Robe'),
          false,
          `HSK 6 H${h}C${s} incognito scene must not wear Dragon Emperor Robe`
        );
        assert.equal(
          prompt.fullPrompt.includes('Phoenix Empress Gown'),
          false,
          `HSK 6 H${h}C${s} incognito scene must not wear Phoenix Empress Gown`
        );
      }

      const bibleScene = HSK6_SCRIPT_BIBLE[h - 1]?.scenes[s - 1];
      assert.ok(bibleScene, `Missing HSK 6 script bible scene H${h}C${s}`);
      for (const castMember of bibleScene.cast) {
        assert.ok(
          prompt.characterStyling.includes(castMember),
          `HSK 6 H${h}C${s} missing visual lock for ${castMember}`
        );
      }
    }
  }
  // Exact dynamic costume locks (Imperial -> Drought Field -> Incognito -> Grand Festival)
  assert.ok(resolveHsk6CharacterVisualLock('Lý Triêu Tu', 1, 1).includes('Dragon Emperor Robe'));
  assert.ok(resolveHsk6CharacterVisualLock('Lý Triêu Tu', 3, 1).includes('NO Dragon Robe'));
  assert.ok(resolveHsk6CharacterVisualLock('Lý Triêu Tu', 11, 1).includes('incognito'));
  assert.ok(resolveHsk6CharacterVisualLock('Bùi Chiêu Ly', 11, 5).includes('NOT wearing Empress Phoenix Crown'));
  assert.ok(resolveHsk6CharacterVisualLock('Mộ Dung Sương', 12, 2).includes('banquet silk gown'));
  assert.ok(getHsk6ArtPrompt(8, 2)?.characterStyling.includes('NO old black pipe'));
  assert.ok(getHsk6ArtPrompt(10, 5)?.characterStyling.includes('Thẩm Thanh Loan'));
  assert.ok(getHsk6ArtPrompt(12, 6)?.characterStyling.includes('Trình Nhật Linh'));
  // Canonical supporting character locks
  assert.ok(HSK6_CHARACTER_VISUAL_LOCKS['Trình Vân Lăng'].includes('female'));
  assert.ok(HSK6_CHARACTER_VISUAL_LOCKS['Trình Nhật Linh'].includes('NO glasses'));
  assert.ok(HSK6_CHARACTER_VISUAL_LOCKS['Ngụy Hồng Linh'].includes('NO glasses'));
  assert.ok(HSK6_CHARACTER_VISUAL_LOCKS['Tào Mạnh Linh'].includes('NO glasses'));
  assert.ok(HSK6_CHARACTER_VISUAL_LOCKS['Lâm Tú Anh'].includes('age 18'));
  assert.ok(HSK6_CHARACTER_VISUAL_LOCKS['Lâm Tuấn Minh'].includes('age 16'));

  const mdPrompts6 = formatHsk6ArtPromptsMarkdown();
  assert.ok(mdPrompts6.includes('## Hồi 1:'));
  assert.ok(mdPrompts6.includes('## Hồi 12:'));
  assert.ok(mdPrompts6.includes('### Hồi 12 · Cảnh 6:'));
  assert.ok(mdPrompts6.includes('KHÔNG vẽ chữ'));
});

test('HSK_MASTER_2400_DECK covers 2,400 unique HSK 1-6 cards, cloud sync helpers sanitize/merge cleanly, and 6 bespoke manhua assets exist on disk', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const {
    HSK_MASTER_1200_DECK,
    HSK_MASTER_2400_DECK,
    HSK_MASTER_2400_LEVEL_COUNTS,
    getMaster2400DeckByFilter,
  } = await import('../data/hskMasterDeck');
  const {
    toSafeFirestoreDocId,
    mergeProgressSnapshots,
    mergeSrsDecks,
    mergeMistakeLists,
  } = await import('./cloudSync');
  const { getDefaultProgress } = await import('./storage');

  // 1. 2,400-word SRS deck integrity
  assert.equal(HSK_MASTER_1200_DECK.length, 1200);
  assert.equal(HSK_MASTER_2400_DECK.length, 2400);
  assert.equal(HSK_MASTER_2400_LEVEL_COUNTS[1], 150);
  assert.equal(HSK_MASTER_2400_LEVEL_COUNTS[2], 150);
  assert.equal(HSK_MASTER_2400_LEVEL_COUNTS[3], 300);
  assert.equal(HSK_MASTER_2400_LEVEL_COUNTS[4], 600);
  assert.equal(HSK_MASTER_2400_LEVEL_COUNTS[5], 600);
  assert.equal(HSK_MASTER_2400_LEVEL_COUNTS[6], 600);
  assert.equal(getMaster2400DeckByFilter({ hskLevel: 5, hoiNumber: 'all' }).length, 600);
  assert.equal(getMaster2400DeckByFilter({ hskLevel: 6, hoiNumber: 12 }).length, 50);
  assert.equal(new Set(HSK_MASTER_2400_DECK.map((c) => c.id)).size, 2400);

  // 2. Cloud sync ID encoding & deterministic merges
  const safe1 = toSafeFirestoreDocId('hsk6-一举两得');
  const safe2 = toSafeFirestoreDocId('hsk1-你好');
  assert.match(safe1, /^[a-zA-Z0-9_\-]+$/);
  assert.match(safe2, /^[a-zA-Z0-9_\-]+$/);
  assert.ok(safe1.length <= 128 && safe2.length <= 128);
  assert.notEqual(safe1, safe2);

  const localProg = { ...getDefaultProgress(), reputation: 120, completedEpisodeIds: [1, 2], hsk5Passed: true };
  const cloudProg = { ...getDefaultProgress(), reputation: 340, completedEpisodeIds: [2, 3], completedHsk6EpisodeIds: [61], hsk6Passed: true };
  const mergedProg = mergeProgressSnapshots(localProg, cloudProg);
  assert.equal(mergedProg.reputation, 340);
  assert.deepEqual(mergedProg.completedEpisodeIds, [1, 2, 3]);
  assert.deepEqual(mergedProg.completedHsk6EpisodeIds, [61]);
  assert.equal(mergedProg.hsk5Passed, true);
  assert.equal(mergedProg.hsk6Passed, true);

  const mergedSrs = mergeSrsDecks(
    { 'hsk1-你好': { cardId: 'hsk1-你好', easeFactor: 2.5, intervalDays: 1, repetitions: 1, lapses: 0, dueAt: 1000, lastReviewedAt: 100 } },
    { 'hsk1-你好': { cardId: 'hsk1-你好', easeFactor: 2.6, intervalDays: 6, repetitions: 2, lapses: 0, dueAt: 2000, lastReviewedAt: 500 } }
  );
  assert.equal(mergedSrs['hsk1-你好'].repetitions, 2);

  const mergedMistakes = mergeMistakeLists(
    [{ id: 'm1', course: 'HSK 5', chapterId: 49, chapterTitle: 'H1', prompt: 'p1', wrongOption: 'w', correctOption: 'c', hints: [], wrongCount: 1 }],
    [{ id: 'm1', course: 'HSK 5', chapterId: 49, chapterTitle: 'H1', prompt: 'p1', wrongOption: 'w', correctOption: 'c', hints: [], wrongCount: 3 }]
  );
  assert.equal(mergedMistakes[0].wrongCount, 3);

  // 3. Bespoke Tang Manhua assets exist on disk
  const manhuaFiles = [
    'hsk2_court_case_manhua.jpg',
    'hsk2_west_market_manhua.jpg',
    'hsk3_western_envoy_manhua.jpg',
    'hsk4_palace_banquet_manhua.jpg',
    'hsk5_imperial_cabinet_manhua.jpg',
    'hsk6_prosperous_changan_manhua.jpg',
  ];
  for (const fname of manhuaFiles) {
    assert.equal(fs.existsSync(path.join(process.cwd(), 'public/assets/manhua', fname)), true);
  }
});

test('new AI feature validators (live-token, mistake-quest, daily-plan, audio-drama, nuance-bridge, vision-lens) and customSrsStorage work cleanly', async () => {
  const {
    validateLiveTokenPayload,
    validateMistakeQuestPayload,
    validateDailyPlanPayload,
    validateAudioDramaPayload,
    validateNuanceBridgePayload,
    validateVisionLensPayload,
  } = await import('../../server/geminiAdvancedAi');
  const { loadCustomSrsCards, addCustomSrsCards } = await import('./customSrsStorage');

  // 1. Live Token
  assert.equal(validateLiveTokenPayload({}).ok, false);
  assert.equal(validateLiveTokenPayload({ heroineId: 'unknown' }).ok, false);
  const liveOk = validateLiveTokenPayload({ heroineId: 'pei_zhaoli', hskLevel: 4, episodeTitle: 'Hồi 1' });
  assert.equal(liveOk.ok, true);
  if (liveOk.ok) assert.equal(liveOk.data.hskLevel, 4);

  // 2. Mistake Quest
  assert.equal(validateMistakeQuestPayload({}).ok, false);
  const mqOk = validateMistakeQuestPayload({
    hskLevel: 5,
    mistakes: [{ prompt: 'Chọn câu đúng', wrongOption: '虽然…就', correctOption: '之所以…是因为' }],
  });
  assert.equal(mqOk.ok, true);

  // 3. Daily Plan
  assert.equal(validateDailyPlanPayload({}).ok, false);
  const dpOk = validateDailyPlanPayload({
    activeArc: 'hsk5',
    activeEpisodeTitle: 'Hồi 1',
    dueSrsCount: 12,
    remainingMinutes: 20,
  });
  assert.equal(dpOk.ok, true);

  // 4. Audio Drama
  assert.equal(validateAudioDramaPayload({}).ok, false);
  const adOk = validateAudioDramaPayload({
    heroineId: 'su_mingyue',
    hskLevel: 2,
    topicTitle: 'Thương hội Tây Thị',
  });
  assert.equal(adOk.ok, true);

  // 5. Nuance Bridge
  assert.equal(validateNuanceBridgePayload({ hanzi: '' }).ok, false);
  const nbOk = validateNuanceBridgePayload({ hanzi: '臣妾谨遵圣谕。', hskLevel: 5 });
  assert.equal(nbOk.ok, true);

  // 6. Vision Lens
  assert.equal(validateVisionLensPayload({ mimeType: 'image/gif', imageBase64: 'abc' }).ok, false);
  const vlOk = validateVisionLensPayload({
    mimeType: 'image/jpeg',
    imageBase64: 'data:image/jpeg;base64,' + 'A'.repeat(64),
    hskLevel: 3,
  });
  assert.equal(vlOk.ok, true);
  if (vlOk.ok) {
    assert.equal(vlOk.data.imageBase64.startsWith('data:'), false);
  }

  // 7. customSrsStorage SSR-safe fallback
  assert.deepEqual(loadCustomSrsCards(), []);
  const addRes = addCustomSrsCards([
    {
      id: 'vision-test-1',
      hanzi: '茶壶',
      pinyin: 'cháhú',
      meaning: 'Ấm trà',
      tip: 'Đồ pha trà',
      topic: 'Quán trà',
      tier: 'story',
      hskLevel: 2,
      hoiNumber: 1,
      arcName: 'Vật Tín Ảnh Thực Tế',
    },
  ]);
  assert.equal(addRes.addedCount, 1);
});






test('sentence-builder tiles never split a word (录事, 准备…) and honour lesson vocabulary', async () => {
  const { tokenizeChineseSentence } = await import('./studioEngine');
  const tiles = tokenizeChineseSentence('你好！你是新来的录事吗？');
  assert.ok(tiles.includes('录事'));
  assert.ok(!tiles.includes('的录') && !tiles.includes('事吗'));
  assert.equal(tiles.join(''), '你好你是新来的录事吗');

  const long = tokenizeChineseSentence('大人，账本和档案我都已经准备好了，您随时可以看。');
  assert.ok(long.includes('准备') && long.includes('档案'));
  assert.ok(long.length <= 12);

  const withVocab = tokenizeChineseSentence('我叫裴昭璃，请多关照。', ['多关照']);
  assert.ok(withVocab.includes('裴昭璃'));
  assert.ok(withVocab.includes('多关照'));
});

test('explain-text and lesson-quiz validators reject bad input and clamp sizes', async () => {
  const { validateExplainTextPayload, validateLessonQuizPayload } = await import(
    '../../server/geminiStudyHelpers.ts'
  );
  assert.equal(validateExplainTextPayload({ text: 'hello' }).ok, false);
  assert.equal(validateExplainTextPayload(null).ok, false);
  const ok = validateExplainTextPayload({ text: ' 这是哪里？ ', context: 'x'.repeat(900), hskLevel: 9 });
  assert.equal(ok.ok, true);
  if (ok.ok) {
    assert.equal(ok.data.text, '这是哪里？');
    assert.equal(ok.data.context.length, 300);
    assert.equal(ok.data.hskLevel, 1);
  }

  assert.equal(validateLessonQuizPayload({ vocab: [], sentences: [] }).ok, false);
  const quiz = validateLessonQuizPayload({
    hskLevel: 2,
    episodeTitle: 'Hồi 13',
    vocab: Array.from({ length: 40 }, (_, i) => `词${i}`),
    sentences: ['你好'],
  });
  assert.equal(quiz.ok, true);
  if (quiz.ok) {
    assert.equal(quiz.data.vocab.length, 24);
    assert.equal(quiz.data.hskLevel, 2);
  }
});

test('wrong-choice and journal AI payload validators reject bad input and never pass the answer index as chosen', async () => {
  const { validateWrongChoicePayload, validateJournalPayload } = await import('../../server/geminiPracticeAi.ts');

  const base = { hskLevel: 2, prompt: 'Chọn câu đúng', options: ['我去商店', '我商店去', '去我商店'], correctIndex: 0, chosenIndex: 1 };
  const ok = validateWrongChoicePayload({ ...base, attempt: 3, grammarFocus: 'S + 去 + nơi chốn' });
  assert.equal(ok.ok, true);
  if (ok.ok) {
    assert.equal(ok.data.hskLevel, 2);
    assert.equal(ok.data.attempt, 3);
  }
  assert.equal(validateWrongChoicePayload({ ...base, chosenIndex: 0 }).ok, false, 'chosen must differ from correct');
  assert.equal(validateWrongChoicePayload({ ...base, chosenIndex: 7 }).ok, false);
  assert.equal(validateWrongChoicePayload({ ...base, options: ['一'] }).ok, false);
  assert.equal(validateWrongChoicePayload(null).ok, false);

  assert.equal(validateJournalPayload({ text: 'hello only latin' }).ok, false, 'needs Chinese characters');
  assert.equal(validateJournalPayload({ text: '' }).ok, false);
  const journal = validateJournalPayload({ hskLevel: 9, text: '今天我喝茶。'.repeat(200), focusWords: ['喝', '茶'] });
  assert.equal(journal.ok, true);
  if (journal.ok) {
    assert.equal(journal.data.hskLevel, 1, 'unknown level falls back to HSK 1');
    assert.ok(journal.data.text.length <= 600);
    assert.deepEqual(journal.data.focusWords, ['喝', '茶']);
  }
});

test('episode backdrops: every drawn HSK 3–6 Hồi has its own picture on disk, other levels fall back', () => {
  for (let id = 25; id <= 72; id++) {
    if (id === 66) continue; // HSK 6 Hồi 6 is waiting for a redraw
    const backdrop = getEpisodeBackdrop(id);
    assert.ok(backdrop, `episode ${id} has no backdrop`);
    assert.equal(backdrop.imageUrl, `/assets/backdrops/hsk${Math.ceil(id / 12)}-hoi${((id - 1) % 12) + 1}.webp`);
    assert.ok(existsSync(`public${backdrop.imageUrl}`), `${backdrop.imageUrl} is missing`);
  }
  for (const id of [0, 1, 24, 66, 73]) assert.equal(getEpisodeBackdrop(id), null);
});
