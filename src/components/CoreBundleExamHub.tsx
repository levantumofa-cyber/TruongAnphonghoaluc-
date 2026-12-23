import { useEffect, useMemo, useState } from 'react';
import { shuffleChoicesDeep } from '../utils/shuffleChoices';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Gamepad2,
  Lock,
  PlayCircle,
  RotateCcw,
  Sparkles,
  Unlock,
  Volume2,
} from 'lucide-react';
import type { SpeechSpeed } from '../data/changanData';
import {
  CORE_SKILL_META,
  CORE_SKILLS,
  evaluateChapterExamGate,
  EXAM_SECTION_META,
  getCoreChapterByHoi,
  getCoreExamByHoi,
  gradeSixSectionExam,
  markAllChapterSkillsDone,
  TRUONG_AN_12_FULL_EXAMS,
  TRUONG_AN_FULL_12_CHAPTERS,
  type CompletedSkillMap,
  type CoreSkill,
  type GradedExamResult,
} from '../data/coreBundleHsk16';
import { speakChinese } from '../utils/speech';

const CORE_SKILLS_STORAGE_KEY = 'truongan_core_bundle_skills_v1';
const CORE_PASSED_EXAMS_KEY = 'truongan_core_bundle_passed_v1';

function loadSkillMap(): CompletedSkillMap {
  try {
    const raw = window.localStorage.getItem(CORE_SKILLS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as CompletedSkillMap) : {};
  } catch {
    return {};
  }
}

function loadPassedExams(): string[] {
  try {
    const raw = window.localStorage.getItem(CORE_PASSED_EXAMS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

interface CoreBundleExamHubProps {
  initialHoi?: number;
  speed: SpeechSpeed;
  onEarnReputation: (delta: number) => void;
}

type HubSubTab = 'story' | 'review' | 'exam';

export default function CoreBundleExamHub({
  initialHoi = 1,
  speed,
  onEarnReputation,
}: CoreBundleExamHubProps) {
  const safeInitialHoi = Math.min(12, Math.max(1, initialHoi));
  const [selectedHoi, setSelectedHoi] = useState<number>(safeInitialHoi);
  const [subTab, setSubTab] = useState<HubSubTab>('review');
  const [completedSkillMap, setCompletedSkillMap] = useState<CompletedSkillMap>(() =>
    loadSkillMap()
  );
  const [passedExamIds, setPassedExamIds] = useState<string[]>(() => loadPassedExams());
  const [speakingKey, setSpeakingKey] = useState<string | null>(null);
  const [previewUnlockedMap, setPreviewUnlockedMap] = useState<Record<number, boolean>>({});
  const [examAnswers, setExamAnswers] = useState<Record<string, number | string>>({});
  const [gradedResult, setGradedResult] = useState<GradedExamResult | null>(null);
  const [submitWarning, setSubmitWarning] = useState<string>('');

  // Sync if user opens the drawer specifically targeting a different HSK tier
  useEffect(() => {
    const clamped = Math.min(12, Math.max(1, initialHoi));
    setSelectedHoi(clamped);
    setGradedResult(null);
    setExamAnswers({});
    setSubmitWarning('');
  }, [initialHoi]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CORE_SKILLS_STORAGE_KEY, JSON.stringify(completedSkillMap));
    } catch {
      // ignore storage quota errors
    }
  }, [completedSkillMap]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CORE_PASSED_EXAMS_KEY, JSON.stringify(passedExamIds));
    } catch {
      // ignore storage quota errors
    }
  }, [passedExamIds]);

  const chapter = useMemo(() => getCoreChapterByHoi(selectedHoi), [selectedHoi]);
  const exam = useMemo(() => shuffleChoicesDeep(getCoreExamByHoi(selectedHoi)), [selectedHoi]);
  const gate = useMemo(
    () => evaluateChapterExamGate(selectedHoi, completedSkillMap),
    [selectedHoi, completedSkillMap]
  );

  const isExamPassed = passedExamIds.includes(exam.examId);
  const canTakeExam = gate.unlocked || Boolean(previewUnlockedMap[selectedHoi]);

  const handleSelectHoi = (hoi: number) => {
    setSelectedHoi(hoi);
    setGradedResult(null);
    setExamAnswers({});
    setSubmitWarning('');
  };

  const handleSpeak = (key: string, hanzi: string) => {
    setSpeakingKey(key);
    speakChinese(hanzi, speed, () => setSpeakingKey(null));
    window.setTimeout(() => setSpeakingKey(null), 2800);
  };

  const handleToggleSkill = (itemId: string, skill: CoreSkill, forceValue?: boolean) => {
    setCompletedSkillMap((prev) => {
      const current = prev[itemId] ?? {};
      const nextVal = forceValue !== undefined ? forceValue : !current[skill];
      return {
        ...prev,
        [itemId]: {
          ...current,
          [skill]: nextVal,
        },
      };
    });
  };

  const handleCompleteItemAllSkills = (itemId: string) => {
    setCompletedSkillMap((prev) => ({
      ...prev,
      [itemId]: { listen: true, speak: true, read: true, write: true },
    }));
  };

  const handleCompleteCurrentGateAll = () => {
    setCompletedSkillMap((prev) => markAllChapterSkillsDone(selectedHoi, prev));
  };

  const handleSubmitExam = () => {
    const answeredCount = exam.questions.filter((q) => {
      const val = examAnswers[q.id];
      return typeof val === 'number' || (typeof val === 'string' && val.trim().length > 0);
    }).length;

    if (answeredCount < exam.questions.length) {
      setSubmitWarning(
        `Bạn mới trả lời ${answeredCount}/${exam.questions.length} câu. Hãy hoàn thành đủ 6 hợp phần trước khi nộp bài nhé.`
      );
      return;
    }

    setSubmitWarning('');
    const result = gradeSixSectionExam(exam, examAnswers);
    setGradedResult(result);

    if (result.passed && !passedExamIds.includes(exam.examId)) {
      setPassedExamIds((prev) => [...prev, exam.examId]);
      onEarnReputation(exam.rewardReputation);
    }
  };

  const handleResetExam = () => {
    setExamAnswers({});
    setGradedResult(null);
    setSubmitWarning('');
  };

  const totalPassedCount = passedExamIds.length;

  return (
    <div data-testid="core-bundle-exam-hub" className="space-y-4">
      {/* Compact Header Summary */}
      <section className="rounded-xl bg-gradient-to-br from-[#2B1912] to-[#4A221B] text-[#FFF8EB] border border-[#C88A2E] p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#F5CF76]">
              Trọn Bộ HSK 1 – HSK 6 · 12 Hồi Xuyên Không · 6 Giữa Kỳ & 6 Cuối Kỳ
            </p>
            <h4 className="font-display text-xl sm:text-2xl font-bold mt-0.5 leading-snug">
              Khảo Hạch 6 Hợp Phần & Mini-game Ôn Bù Nhanh 4 Kỹ Năng
            </h4>
            <p className="text-xs text-[#F3E5CE] mt-1 max-w-3xl leading-relaxed">
              Mỗi Hồi lẻ mở Đề Giữa Kỳ (6 câu đủ 6 hợp phần), mỗi Hồi chẵn mở Đề Cuối Kỳ cấp HSK (12 câu tổng hợp 2 Hồi). Hoàn thành 4 kỹ năng Nghe · Nói · Đọc · Viết cho từ vựng & ngữ pháp mở rộng để mở khóa Cổng Kiểm Tra 100%.
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="font-mono-tabular text-lg font-bold text-[#F5CF76]">
              {totalPassedCount}/{TRUONG_AN_12_FULL_EXAMS.all.length} Đề Đạt
            </p>
            <p className="text-[11px] text-[#E6D1B0]">
              6 Giữa kỳ · 6 Cuối kỳ (≥ 70%)
            </p>
          </div>
        </div>
      </section>

      {/* 12-Chapter HSK 1-6 Compact Selector Grid */}
      <div
        role="group"
        aria-label="Chọn 12 Hồi HSK 1 đến HSK 6"
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2"
      >
        {TRUONG_AN_FULL_12_CHAPTERS.map((ch) => {
          const chGate = evaluateChapterExamGate(ch.hoi, completedSkillMap);
          const chExam = getCoreExamByHoi(ch.hoi);
          const chPassed = passedExamIds.includes(chExam.examId);
          const isActive = ch.hoi === selectedHoi;

          return (
            <button
              key={ch.hoi}
              type="button"
              data-testid={`core-hoi-btn-${ch.hoi}`}
              aria-pressed={isActive}
              onClick={() => handleSelectHoi(ch.hoi)}
              className={`text-left p-2.5 rounded-xl border transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#3B2416] text-[#FFFDF8] border-[#C88A2E] shadow-sm'
                  : 'bg-[#FFFDF8] hover:bg-[#F3E5CA] text-[#1F120A] border-[#C88A2E]/45'
              }`}
            >
              <div className="flex items-center justify-between gap-1 text-[11px] font-mono-tabular font-bold">
                <span className={isActive ? 'text-[#F5CF76]' : 'text-[#992425]'}>
                  Hồi {ch.hoi} · HSK {ch.hskLevel}
                </span>
                {chPassed ? (
                  <CheckCircle2
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isActive ? 'text-[#95D5B2]' : 'text-[#28664B]'
                    }`}
                  />
                ) : chGate.unlocked ? (
                  <Unlock
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isActive ? 'text-[#F5CF76]' : 'text-[#28664B]'
                    }`}
                  />
                ) : (
                  <span className={isActive ? 'text-[#E8D5B5]' : 'text-[#6B4C35]'}>
                    {chGate.coveragePercent}%
                  </span>
                )}
              </div>
              <p
                className={`text-[11px] font-semibold mt-1 truncate ${
                  isActive ? 'text-[#FFFDF8]' : 'text-[#3B2416]'
                }`}
              >
                {ch.examType === 'giua_ky' ? 'Giữa kỳ (6 câu)' : 'Cuối kỳ (12 câu)'}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Chapter Bar + 3 Mode Switcher */}
      <div className="rounded-2xl bg-[#FFFDF8] border border-[#C88A2E]/65 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#C88A2E]/30">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-[#992425]">
              HSK {chapter.hskLevel} ·{' '}
              {chapter.examType === 'giua_ky'
                ? `Mốc Giữa Kỳ (Hồi ${chapter.hoi})`
                : `Mốc Cuối Kỳ HSK ${chapter.hskLevel} (Hồi ${chapter.hoi - 1}–${chapter.hoi})`}{' '}
              · {chapter.setting}
            </p>
            <h4 className="font-display text-xl sm:text-2xl font-bold text-[#1F120A] mt-0.5">
              {chapter.title}
            </h4>
            <p className="text-xs text-[#4A301F] mt-1">{chapter.themeTopic}</p>
          </div>

          {/* 3 Focused Sub-tabs */}
          <div
            role="tablist"
            aria-label="Chức năng Hồi HSK 1-6"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#F3E5CA] border border-[#C88A2E]/45 shrink-0"
          >
            <button
              type="button"
              role="tab"
              data-testid="core-subtab-story"
              aria-selected={subTab === 'story'}
              onClick={() => setSubTab('story')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer ${
                subTab === 'story'
                  ? 'bg-[#3B2416] text-[#FFFDF8]'
                  : 'text-[#4A301F] hover:text-[#1F120A]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Cốt truyện & Chuyên đề</span>
            </button>
            <button
              type="button"
              role="tab"
              data-testid="core-subtab-review"
              aria-selected={subTab === 'review'}
              onClick={() => setSubTab('review')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer ${
                subTab === 'review'
                  ? 'bg-[#28664B] text-[#FFFDF8]'
                  : 'text-[#4A301F] hover:text-[#1F120A]'
              }`}
            >
              <Gamepad2 className="w-3.5 h-3.5" />
              <span>Ôn Bù 4 Kỹ Năng ({gate.coveragePercent}%)</span>
            </button>
            <button
              type="button"
              role="tab"
              data-testid="core-subtab-exam"
              aria-selected={subTab === 'exam'}
              onClick={() => setSubTab('exam')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer ${
                subTab === 'exam'
                  ? 'bg-[#992425] text-[#FFFDF8]'
                  : 'text-[#4A301F] hover:text-[#1F120A]'
              }`}
            >
              {gate.unlocked ? (
                <Unlock className="w-3.5 h-3.5" />
              ) : (
                <Lock className="w-3.5 h-3.5" />
              )}
              <span>
                Đề Thi ({exam.questions.length} câu){isExamPassed ? ' ✓' : ''}
              </span>
            </button>
          </div>
        </div>

        {/* SUBTAB 1: Story Arc, Side Stories & Extra Expansion */}
        {subTab === 'story' && (
          <div data-testid="core-story-panel" className="space-y-4">
            <div className="rounded-xl bg-[#FAF3E3] border border-[#C88A2E]/45 p-4 space-y-2">
              <p className="text-xs font-bold text-[#734610]">
                Mạch Hoàng Tử Xuyên Không (Lý Triêu Tu · 李朝修)
              </p>
              <p className="text-sm text-[#1F120A] leading-relaxed">{chapter.princeArc}</p>
            </div>

            {chapter.sideStories.map((story) => (
              <div
                key={story.id}
                className="rounded-xl bg-[#FDF9F0] border border-[#3B2416]/15 p-4 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-[#28664B]">
                      Ngoại truyện đồng hành · {story.companions.join(' · ')}
                    </p>
                    <h5 className="font-display text-lg font-bold text-[#1F120A]">{story.title}</h5>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSpeak(story.id, story.keyLineHanzi)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                      speakingKey === story.id
                        ? 'bg-[#28664B] text-[#FFFDF8]'
                        : 'bg-[#992425] hover:bg-[#7A1B1C] text-[#FFFDF8]'
                    }`}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Nghe câu đinh</span>
                  </button>
                </div>
                <p className="text-xs sm:text-sm text-[#3B2416] leading-relaxed">{story.summary}</p>
                <div className="p-3 rounded-lg bg-[#241612] text-[#FFFDF8] space-y-0.5">
                  <p className="font-hanzi text-base font-bold">{story.keyLineHanzi}</p>
                  <p className="text-xs text-[#95D5B2]">{story.keyLinePinyin}</p>
                  <p className="text-xs text-[#F3E5CE]">{story.keyLineVi}</p>
                </div>
              </div>
            ))}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2.5">
                <h5 className="font-display text-lg font-bold text-[#1F120A]">
                  Từ Vựng Mở Rộng Hồi {chapter.hoi} ({chapter.extraVocab.length})
                </h5>
                {chapter.extraVocab.map((v) => (
                  <div
                    key={v.id}
                    className="p-3.5 rounded-xl bg-[#FAF3E3]/75 border border-[#C88A2E]/40 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="font-hanzi text-xl font-bold text-[#1F120A]">
                          {v.hanzi}
                        </span>
                        <span className="text-xs font-semibold text-[#992425]">{v.pinyin}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSpeak(v.id, v.example)}
                        aria-label={`Nghe ví dụ từ ${v.hanzi}`}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#FFFDF8] hover:bg-[#EFE0C2] border border-[#C88A2E]/50 text-[11px] font-bold text-[#1F120A] cursor-pointer"
                      >
                        <Volume2 className="w-3 h-3" />
                        <span>Nghe</span>
                      </button>
                    </div>
                    <p className="text-xs font-semibold text-[#3B2416]">{v.meaning}</p>
                    <p className="text-xs text-[#4A301F]">
                      <span className="font-hanzi font-semibold text-[#1F120A]">{v.example}</span> —{' '}
                      {v.exampleVi}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5">
                <h5 className="font-display text-lg font-bold text-[#1F120A]">
                  Ngữ Pháp Chuyên Đề Hồi {chapter.hoi} ({chapter.extraGrammar.length})
                </h5>
                {chapter.extraGrammar.map((g) => (
                  <div
                    key={g.id}
                    className="p-3.5 rounded-xl bg-[#FAF3E3]/75 border border-[#992425]/35 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-hanzi text-base font-bold text-[#992425]">
                        {g.pattern}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleSpeak(g.id, g.example)}
                        aria-label={`Nghe ví dụ mẫu câu ${g.pattern}`}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#FFFDF8] hover:bg-[#EFE0C2] border border-[#C88A2E]/50 text-[11px] font-bold text-[#1F120A] cursor-pointer"
                      >
                        <Volume2 className="w-3 h-3" />
                        <span>Nghe</span>
                      </button>
                    </div>
                    <p className="text-xs font-semibold text-[#734610]">{g.pinyin}</p>
                    <p className="text-xs font-semibold text-[#3B2416]">{g.meaning}</p>
                    <p className="text-xs text-[#4A301F]">
                      <span className="font-hanzi font-semibold text-[#1F120A]">{g.example}</span> —{' '}
                      {g.exampleVi}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => setSubTab('review')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#28664B] hover:bg-[#1F513B] text-[#FFFDF8] text-xs font-bold cursor-pointer"
              >
                <Gamepad2 className="w-4 h-4" />
                <span>Sang Mini-game Ôn Bù 4 Kỹ Năng →</span>
              </button>
            </div>
          </div>
        )}

        {/* SUBTAB 2: Exam Gate & Mini-game "Ôn Bù Nhanh" 4 Kỹ Năng */}
        {subTab === 'review' && (
          <div data-testid="core-review-panel" className="space-y-4">
            {/* Live Gate Progress Banner */}
            <div
              data-testid="core-gate-banner"
              className={`rounded-xl border p-4 space-y-2.5 ${
                gate.unlocked
                  ? 'bg-[#28664B]/12 border-[#28664B]/60'
                  : 'bg-[#FAF3E3] border-[#C88A2E]/65'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold text-[#1F120A]">
                    Cổng Kiểm Tra · {exam.title}
                  </p>
                  <p className="text-xs text-[#4A301F] mt-0.5">
                    Phạm vi kiểm tra: Hồi {gate.checkedHois.join(' & Hồi ')} · Hoàn thành{' '}
                    <strong className="font-mono-tabular text-[#992425]">
                      {gate.completedCount}/{gate.totalCount}
                    </strong>{' '}
                    kỹ năng ({gate.coveragePercent}%)
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {!gate.unlocked && (
                    <button
                      type="button"
                      data-testid="core-complete-all-skills-btn"
                      onClick={handleCompleteCurrentGateAll}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#3B2416] hover:bg-[#1F120A] text-[#FFFDF8] text-xs font-bold cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#F5CF76]" />
                      <span>Đánh dấu xong toàn bộ 4 kỹ năng</span>
                    </button>
                  )}
                  <button
                    type="button"
                    data-testid="core-enter-exam-btn"
                    onClick={() => setSubTab('exam')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                      gate.unlocked
                        ? 'bg-[#28664B] hover:bg-[#1E4F3A] text-[#FFFDF8]'
                        : 'bg-[#992425] hover:bg-[#7A1B1C] text-[#FFFDF8]'
                    }`}
                  >
                    {gate.unlocked ? (
                      <>
                        <Unlock className="w-3.5 h-3.5" />
                        <span>Đã Mở Khóa · Vào Thi Ngay →</span>
                      </>
                    ) : (
                      <>
                        <PlayCircle className="w-3.5 h-3.5" />
                        <span>Xem Cổng Đề Thi</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="w-full h-2.5 rounded-full bg-[#E6D2AE] overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    gate.unlocked ? 'bg-[#28664B]' : 'bg-gradient-to-r from-[#C88A2E] to-[#992425]'
                  }`}
                  style={{ width: `${gate.coveragePercent}%` }}
                />
              </div>
            </div>

            {/* 4-Skill Quick Review Interactive Cards */}
            {gate.checkedHois.map((targetHoi) => {
              const ch = getCoreChapterByHoi(targetHoi);
              const allItems = [
                ...ch.extraVocab.map((v) => ({
                  id: v.id,
                  type: 'Từ vựng' as const,
                  label: v.hanzi,
                  pinyin: v.pinyin,
                  meaning: v.meaning,
                  example: v.example,
                  examplePinyin: v.examplePinyin,
                  exampleVi: v.exampleVi,
                  strokeHint: v.strokeHint,
                  miniGameType: v.miniGameType,
                })),
                ...ch.extraGrammar.map((g) => ({
                  id: g.id,
                  type: 'Ngữ pháp' as const,
                  label: g.pattern,
                  pinyin: g.pinyin,
                  meaning: g.meaning,
                  example: g.example,
                  examplePinyin: g.examplePinyin,
                  exampleVi: g.exampleVi,
                  strokeHint: undefined,
                  miniGameType: g.miniGameType,
                })),
              ];

              return (
                <div key={targetHoi} className="space-y-3">
                  <h5 className="font-display text-lg font-bold text-[#1F120A]">
                    Chuyên đề Ôn Bù Hồi {targetHoi} (HSK {ch.hskLevel}) · Chạm từng kỹ năng để luyện & tích xanh
                  </h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {allItems.map((item) => {
                      const doneMap = completedSkillMap[item.id] ?? {};
                      const doneCount = CORE_SKILLS.filter((sk) => Boolean(doneMap[sk])).length;
                      const allDone = doneCount === CORE_SKILLS.length;

                      return (
                        <div
                          key={item.id}
                          data-testid={`review-item-${item.id}`}
                          className={`rounded-xl border p-3.5 space-y-2.5 ${
                            allDone
                              ? 'bg-[#28664B]/8 border-[#28664B]/55'
                              : 'bg-[#FDF9F0] border-[#C88A2E]/45'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-baseline gap-2">
                                <span className="text-[11px] font-bold text-[#992425]">
                                  {item.type}
                                </span>
                                <span className="font-hanzi text-lg font-bold text-[#1F120A]">
                                  {item.label}
                                </span>
                                <span className="text-xs font-semibold text-[#734610]">
                                  {item.pinyin}
                                </span>
                              </div>
                              <p className="text-xs text-[#3B2416] mt-0.5">{item.meaning}</p>
                            </div>
                            <span
                              className={`font-mono-tabular text-xs font-bold shrink-0 ${
                                allDone ? 'text-[#28664B]' : 'text-[#8A5A20]'
                              }`}
                            >
                              {doneCount}/4
                            </span>
                          </div>

                          <div className="p-2.5 rounded-lg bg-[#FAF3E3] border border-[#3B2416]/10 text-xs space-y-0.5">
                            <p className="font-hanzi font-semibold text-[#1F120A]">
                              {item.example}
                            </p>
                            <p className="text-[#734610]">{item.examplePinyin}</p>
                            <p className="text-[#4A301F]">{item.exampleVi}</p>
                            {item.strokeHint && (
                              <p className="text-[11px] font-semibold text-[#28664B] pt-0.5">
                                Gợi ý viết: {item.strokeHint}
                              </p>
                            )}
                          </div>

                          {/* 4 Interactive Skill Buttons */}
                          <div className="grid grid-cols-4 gap-1.5">
                            {CORE_SKILLS.map((sk) => {
                              const isDone = Boolean(doneMap[sk]);
                              const meta = CORE_SKILL_META[sk];
                              return (
                                <button
                                  key={sk}
                                  type="button"
                                  data-testid={`skill-btn-${item.id}-${sk}`}
                                  aria-pressed={isDone}
                                  title={meta.promptHint}
                                  onClick={() => {
                                    if (sk === 'listen' || sk === 'speak') {
                                      handleSpeak(`${item.id}-${sk}`, item.example);
                                    }
                                    handleToggleSkill(item.id, sk);
                                  }}
                                  className={`py-1.5 px-1.5 rounded-lg border text-[11px] font-bold transition-colors cursor-pointer flex items-center justify-center gap-1 ${
                                    isDone
                                      ? 'bg-[#28664B] text-[#FFFDF8] border-[#28664B]'
                                      : 'bg-[#FFFDF8] hover:bg-[#EFE0C2] text-[#3B2416] border-[#C88A2E]/50'
                                  }`}
                                >
                                  <span>{meta.shortLabel}</span>
                                  <span>{isDone ? '✓' : meta.hanzi}</span>
                                </button>
                              );
                            })}
                          </div>

                          {!allDone && (
                            <div className="flex justify-end">
                              <button
                                type="button"
                                onClick={() => handleCompleteItemAllSkills(item.id)}
                                className="text-[11px] font-bold text-[#992425] hover:underline cursor-pointer"
                              >
                                Hoàn thành đủ 4 kỹ năng mục này ✓
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* SUBTAB 3: Full 6-Section Exam Runner (12 Exams across HSK 1-6) */}
        {subTab === 'exam' && (
          <div data-testid="core-exam-panel" className="space-y-4">
            {!canTakeExam ? (
              <div
                data-testid="core-exam-locked"
                className="rounded-xl bg-[#FAF3E3] border-2 border-[#C88A2E]/70 p-6 text-center space-y-3"
              >
                <Lock className="w-8 h-8 text-[#992425] mx-auto" />
                <h5 className="font-display text-2xl font-bold text-[#1F120A]">
                  Cổng Kiểm Tra Đang Khóa ({gate.coveragePercent}% / 100%)
                </h5>
                <p className="text-xs sm:text-sm text-[#4A301F] max-w-xl mx-auto leading-relaxed">
                  Bạn còn <strong>{gate.quickReviewTargets.length} chuyên đề mở rộng</strong> (tổng{' '}
                  <strong>{gate.totalCount - gate.completedCount} kỹ năng</strong>) cần hoàn thành
                  trong Mini-game Ôn Bù Nhanh để mở khóa chính thức <strong>{exam.title}</strong>.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setSubTab('review')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#28664B] hover:bg-[#1E4F3A] text-[#FFFDF8] text-xs font-bold cursor-pointer"
                  >
                    <Gamepad2 className="w-4 h-4" />
                    <span>Vào Ôn Bù Nhanh 4 Kỹ Năng</span>
                  </button>
                  <button
                    type="button"
                    data-testid="core-preview-exam-btn"
                    onClick={() =>
                      setPreviewUnlockedMap((prev) => ({ ...prev, [selectedHoi]: true }))
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FFFDF8] hover:bg-[#EFE0C2] border border-[#3B2416]/25 text-[#3B2416] text-xs font-bold cursor-pointer"
                  >
                    <span>Làm thử đề ngay</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#C88A2E]/30">
                  <div>
                    <h5 className="font-display text-xl font-bold text-[#1F120A]">{exam.title}</h5>
                    <p className="text-xs text-[#4A301F]">
                      {exam.subtitle} · Điểm đạt ≥ {exam.passThresholdPercent}% · Thưởng +
                      {exam.rewardReputation} Danh vọng
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetExam}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#F3E5CA] hover:bg-[#E7D1A9] text-[#3B2416] text-xs font-bold cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Làm lại đề</span>
                  </button>
                </div>

                {/* 6-Section Questions List */}
                <div className="space-y-4">
                  {exam.questions.map((q, idx) => {
                    const secMeta = EXAM_SECTION_META[q.section];
                    const selected = examAnswers[q.id];
                    const qResult = gradedResult?.questionResults[q.id];

                    return (
                      <fieldset
                        key={q.id}
                        data-testid={`core-question-${q.id}`}
                        className="rounded-xl bg-[#FAF3E3]/75 border border-[#C88A2E]/45 p-4 space-y-3"
                      >
                        <legend className="sr-only">
                          Câu {idx + 1} · {secMeta.label}: {q.prompt}
                        </legend>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className="inline-flex items-center gap-1 text-xs font-bold"
                            style={{ color: secMeta.badgeColor }}
                          >
                            <span>
                              Câu {idx + 1} · {secMeta.label} ({secMeta.hanzi})
                            </span>
                            {exam.checkedHois.length > 1 && (
                              <span className="text-[#6B4C35]">· Hồi {q.hoi}</span>
                            )}
                          </span>

                          {q.audioText && (
                            <button
                              type="button"
                              data-testid={`core-audio-${q.id}`}
                              onClick={() => handleSpeak(q.id, q.audioText!)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                                speakingKey === q.id
                                  ? 'bg-[#28664B] text-[#FFFDF8]'
                                  : 'bg-[#992425] hover:bg-[#7A1B1C] text-[#FFFDF8]'
                              }`}
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                              <span>Nghe zh-CN</span>
                            </button>
                          )}
                        </div>

                        {q.passage && (
                          <div className="p-3.5 rounded-lg bg-[#FFFDF8] border border-[#C88A2E]/50 space-y-1">
                            <p className="font-hanzi text-base font-bold text-[#1F120A] leading-relaxed">
                              {q.passage}
                            </p>
                            {gradedResult && q.passagePinyin && (
                              <p className="text-xs text-[#734610]">{q.passagePinyin}</p>
                            )}
                            {gradedResult && q.passageVi && (
                              <p className="text-xs text-[#4A301F] italic">{q.passageVi}</p>
                            )}
                          </div>
                        )}

                        <p className="text-sm font-bold text-[#1F120A] leading-snug">{q.prompt}</p>

                        {/* Optional Typed Hanzi Input for Write Questions */}
                        {q.section === 'write' && (
                          <div className="space-y-1">
                            <label
                              htmlFor={`write-input-${q.id}`}
                              className="block text-[11px] font-semibold text-[#734610]"
                            >
                              Gõ chữ Hán / Pinyin (hoặc chọn 1 trong 4 phương án bên dưới):
                            </label>
                            <input
                              id={`write-input-${q.id}`}
                              type="text"
                              disabled={Boolean(gradedResult)}
                              value={typeof selected === 'string' ? selected : ''}
                              onChange={(e) => {
                                setExamAnswers((prev) => ({ ...prev, [q.id]: e.target.value }));
                                setSubmitWarning('');
                              }}
                              placeholder="Ví dụ: 玉佩 hoặc yùpèi..."
                              className="w-full sm:max-w-sm px-3 py-2 rounded-lg bg-[#FFFDF8] border border-[#C88A2E]/60 text-sm font-hanzi text-[#1F120A] focus:outline-none focus:ring-2 focus:ring-[#992425]"
                            />
                          </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt, optIdx) => {
                            const isChecked = selected === optIdx;
                            const isCorrectOpt = Boolean(gradedResult) && optIdx === q.answerIndex;
                            const isWrongChosen =
                              Boolean(gradedResult) && isChecked && optIdx !== q.answerIndex;

                            return (
                              <label
                                key={optIdx}
                                className={`flex items-start gap-2.5 px-3 py-2.5 rounded-lg border text-xs sm:text-sm cursor-pointer transition-colors ${
                                  isCorrectOpt
                                    ? 'bg-[#28664B]/15 border-[#28664B] text-[#1D4734] font-bold'
                                    : isWrongChosen
                                      ? 'bg-[#992425]/12 border-[#992425] text-[#7A1B1C]'
                                      : isChecked
                                        ? 'bg-[#F3E5CA] border-[#C88A2E] text-[#1F120A] font-semibold'
                                        : 'bg-[#FFFDF8] border-[#3B2416]/15 hover:border-[#C88A2E]'
                                }`}
                              >
                                <input
                                  type="radio"
                                  name={q.id}
                                  checked={isChecked}
                                  disabled={Boolean(gradedResult)}
                                  onChange={() => {
                                    setExamAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                                    setSubmitWarning('');
                                  }}
                                  className="accent-[#992425] mt-0.5 shrink-0"
                                />
                                <span>{opt}</span>
                              </label>
                            );
                          })}
                        </div>

                        {qResult && (
                          <div
                            className={`p-3 rounded-lg text-xs border ${
                              qResult.isCorrect
                                ? 'bg-[#28664B]/10 border-[#28664B]/45 text-[#1D4734]'
                                : 'bg-[#FFF3E0] border-[#C88A2E]/60 text-[#5C3A13]'
                            }`}
                          >
                            <strong>{qResult.isCorrect ? 'Chính xác ✓' : 'Cần ôn lại:'}</strong>{' '}
                            {qResult.explanation}
                          </div>
                        )}
                      </fieldset>
                    );
                  })}
                </div>

                {submitWarning && (
                  <p role="alert" className="text-xs font-bold text-[#992425]">
                    {submitWarning}
                  </p>
                )}

                {!gradedResult ? (
                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      data-testid="core-submit-exam-btn"
                      onClick={handleSubmitExam}
                      className="px-5 py-2.5 rounded-xl bg-[#992425] hover:bg-[#7A1B1C] text-[#FFFDF8] text-sm font-bold shadow-sm cursor-pointer"
                    >
                      Nộp Bài & Chấm Điểm 6 Hợp Phần
                    </button>
                  </div>
                ) : (
                  <div
                    data-testid="core-exam-result-banner"
                    className={`rounded-2xl border-2 p-5 space-y-4 ${
                      gradedResult.passed
                        ? 'bg-[#28664B]/12 border-[#28664B]'
                        : 'bg-[#FFF3E0] border-[#C88A2E]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                            gradedResult.passed
                              ? 'bg-[#28664B] text-[#FFFDF8]'
                              : 'bg-[#C88A2E] text-[#1F120A]'
                          }`}
                        >
                          <Award className="w-6 h-6" />
                        </div>
                        <div>
                          <h5 className="font-display text-xl font-bold text-[#1F120A]">
                            {gradedResult.passed
                              ? `ĐẠT · ${gradedResult.scorePercent}% (${gradedResult.correctCount}/${gradedResult.totalCount} câu)`
                              : `CHƯA ĐẠT · ${gradedResult.scorePercent}% (${gradedResult.correctCount}/${gradedResult.totalCount} câu)`}
                          </h5>
                          <p className="text-xs text-[#3B2416]">
                            {gradedResult.passed
                              ? `Chúc mừng vượt qua ${exam.title}! Thưởng +${exam.rewardReputation} Danh vọng (lần đầu đạt).`
                              : 'Cần đạt tối thiểu 70% để đỗ mốc khảo hạch này. Hãy xem lại giải thích từng hợp phần và làm lại nhé.'}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleResetExam}
                        className="px-4 py-2 rounded-lg bg-[#3B2416] hover:bg-[#1F120A] text-[#FFFDF8] text-xs font-bold cursor-pointer"
                      >
                        Làm lại đề này
                      </button>
                    </div>

                    {/* 6-Section Mastery Breakdown */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                      {gradedResult.sectionBreakdown.map((stat) => {
                        const meta = EXAM_SECTION_META[stat.section];
                        return (
                          <div
                            key={stat.section}
                            className="p-2.5 rounded-xl bg-[#FFFDF8] border border-[#C88A2E]/40 text-center"
                          >
                            <p className="text-[11px] font-bold text-[#4A301F]">{meta.label}</p>
                            <p
                              className={`font-mono-tabular text-base font-bold mt-0.5 ${
                                stat.percent >= 70 ? 'text-[#28664B]' : 'text-[#992425]'
                              }`}
                            >
                              {stat.correct}/{stat.total}
                            </p>
                            <p className="text-[10px] text-[#6B4C35]">{stat.percent}%</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
