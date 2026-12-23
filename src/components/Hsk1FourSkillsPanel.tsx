import { useEffect, useMemo, useState } from 'react';
import { shuffleChoicesDeep } from '../utils/shuffleChoices';
import {
  BookOpen,
  CheckCircle2,
  Ear,
  Mic,
  PenTool,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import type { SpeechSpeed } from '../data/changanData';
import type { Hsk1FourSkillPack } from '../data/hsk1Complete150Data';
import { ancientSfx } from '../utils/ancientSound';
import { speakChinese } from '../utils/speech';
import {
  AiMicButton,
  AiPronunciationFeedbackPanel,
  useAiPronunciation,
} from './AiPronunciationCoach';
import AiTutorModal, { type AiTutorContext } from './AiTutorModal';

interface Hsk1FourSkillsPanelProps {
  pack: Hsk1FourSkillPack;
  hskLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  speed: SpeechSpeed;
  onOpenWriting: (hanzi: string) => void;
  onMasterPhrase: (phraseLabel: string) => void;
  onOpenCoreExam?: (hoi: number) => void;
}

type SkillTab = 'listening' | 'speaking' | 'reading' | 'writing';

function getScrambledIndices(tokens: string[]): number[] {
  const n = tokens.length;
  if (n <= 1) return [0];
  // Deterministic non-identity shuffle so sentence ordering is always an authentic puzzle
  const odd: number[] = [];
  const even: number[] = [];
  for (let i = 0; i < n; i++) {
    if (i % 2 === 1) odd.push(i);
    else even.push(i);
  }
  const combined = [...odd.reverse(), ...even];
  const isSame = combined.every((val, idx) => val === idx);
  return isSame ? combined.reverse() : combined;
}

export default function Hsk1FourSkillsPanel({
  pack: rawPack,
  hskLevel = 1,
  speed,
  onOpenWriting,
  onMasterPhrase,
  onOpenCoreExam,
}: Hsk1FourSkillsPanelProps) {
  const pack = useMemo(() => shuffleChoicesDeep(rawPack), [rawPack]);
  const [skillTab, setSkillTab] = useState<SkillTab>('listening');
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [tutorContext, setTutorContext] = useState<AiTutorContext | null>(null);

  // Listening state
  const [listeningAnswers, setListeningAnswers] = useState<Record<string, number>>({});
  const [revealedTranscripts, setRevealedTranscripts] = useState<Record<string, boolean>>({});

  // Speaking state
  const [masteredSpeakingIds, setMasteredSpeakingIds] = useState<Record<string, boolean>>({});

  const pronunciation = useAiPronunciation((target) => {
    const rawId = target.id.replace(/^skill-speak-/, '');
    setMasteredSpeakingIds((prev) => ({ ...prev, [rawId]: true }));
    onMasterPhrase(`${target.hanzi} (${target.pinyin}) — ${target.vi}`);
  });

  // Reading state
  const [showReadingPinyin, setShowReadingPinyin] = useState<boolean>(true);
  const [showReadingVi, setShowReadingVi] = useState<boolean>(false);
  const [readingAnswers, setReadingAnswers] = useState<Record<string, number>>({});

  // Writing sentence builder state: drillId -> array of chosen token indices
  const [writingPicked, setWritingPicked] = useState<Record<string, number[]>>({});
  const [writingChecked, setWritingChecked] = useState<Record<string, 'correct' | 'wrong' | null>>(
    {}
  );

  // Reset cleanly when switching Hồi 1 <-> Hồi 2
  useEffect(() => {
    setSkillTab('listening');
    setSpeakingId(null);
    setListeningAnswers({});
    setRevealedTranscripts({});
    setMasteredSpeakingIds({});
    setShowReadingPinyin(true);
    setShowReadingVi(false);
    setReadingAnswers({});
    setWritingPicked({});
    setWritingChecked({});
  }, [pack.hoi]);

  const playAudio = (id: string, hanzi: string, customSpeed?: SpeechSpeed) => {
    setSpeakingId(id);
    speakChinese(hanzi, customSpeed ?? speed, () => setSpeakingId(null));
    window.setTimeout(() => setSpeakingId(null), 2600);
  };

  const listeningCorrectCount = pack.listening.filter(
    (item) => listeningAnswers[item.id] === item.correctIndex
  ).length;
  const speakingDoneCount = pack.speaking.filter((item) => masteredSpeakingIds[item.id]).length;
  const readingCorrectCount = pack.reading.questions.filter(
    (q) => readingAnswers[q.id] === q.correctIndex
  ).length;
  const writingCorrectCount = pack.writing.filter(
    (item) => writingChecked[item.id] === 'correct'
  ).length;

  const handlePickToken = (drillId: string, tokenIndex: number) => {
    ancientSfx.playPanelRustle();
    setWritingChecked((prev) => ({ ...prev, [drillId]: null }));
    setWritingPicked((prev) => {
      const current = prev[drillId] ?? [];
      if (current.includes(tokenIndex)) return prev;
      return { ...prev, [drillId]: [...current, tokenIndex] };
    });
  };

  const handleRemovePickedToken = (drillId: string, position: number) => {
    setWritingChecked((prev) => ({ ...prev, [drillId]: null }));
    setWritingPicked((prev) => {
      const current = prev[drillId] ?? [];
      return { ...prev, [drillId]: current.filter((_, idx) => idx !== position) };
    });
  };

  const handleCheckWriting = (drillId: string, tokens: string[], targetHanzi: string, pinyin: string) => {
    const picked = writingPicked[drillId] ?? [];
    const built = picked.map((idx) => tokens[idx]).join('');
    const normalizedBuilt = built.replace(/[，。？！\s]/g, '');
    const normalizedTarget = targetHanzi.replace(/[，。？！\s]/g, '');
    const isCorrect = normalizedBuilt === normalizedTarget;
    ancientSfx.playChime(isCorrect);
    setWritingChecked((prev) => ({ ...prev, [drillId]: isCorrect ? 'correct' : 'wrong' }));
    if (isCorrect) {
      onMasterPhrase(`${targetHanzi} (${pinyin})`);
      playAudio(`write-${drillId}`, targetHanzi);
    }
  };

  return (
    <div
      data-testid="hoi1-four-skills-panel"
      className="bg-[#FFFDF8] border-2 border-[#B87D28]/75 rounded-xl px-3.5 py-3.5 shadow-[0_6px_18px_rgba(31,18,10,0.08)] space-y-3"
    >
      {/* Header Metadata (Unboxed Editorial Hierarchy) */}
      <div className="pb-2 border-b border-[#B87D28]/30 space-y-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-bold text-[#8E2323]">{pack.examLabel}</p>
          <span className="text-[11px] font-mono-tabular font-semibold text-[#2F5233]">
            Nghe {listeningCorrectCount}/{pack.listening.length} · Nói {speakingDoneCount}/
            {pack.speaking.length} · Đọc {readingCorrectCount}/{pack.reading.questions.length} · Viết{' '}
            {writingCorrectCount}/{pack.writing.length}
          </span>
        </div>
        <p className="text-[11.5px] text-[#4A301F] leading-snug">{pack.coverageSummary}</p>
      </div>

      {/* 4-Skill Sub-Tabs */}
      <div
        role="tablist"
        aria-label={`Luyện 4 kỹ năng HSK ${hskLevel}: Nghe, Nói, Đọc, Viết`}
        className="grid grid-cols-4 gap-1 p-1 rounded-lg bg-[#F3E5CA]/80 border border-[#C88A2E]/35"
      >
        {(
          [
            { id: 'listening', label: 'Nghe', icon: Ear },
            { id: 'speaking', label: 'Nói', icon: Mic },
            { id: 'reading', label: 'Đọc', icon: BookOpen },
            { id: 'writing', label: 'Viết', icon: PenTool },
          ] as const
        ).map(({ id, label, icon: Icon }) => {
          const active = skillTab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              data-testid={`skill-subtab-${id}`}
              onClick={() => setSkillTab(id)}
              className={`inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-md text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                active
                  ? 'bg-[#1F120A] text-[#FFFDF8] shadow-sm'
                  : 'text-[#3B2416] hover:bg-[#EFE0C2]'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* SKILL 1: NGHE (LISTENING) */}
      {skillTab === 'listening' && (
        <div data-testid="skill-panel-listening" className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
          {pack.listening.map((item, idx) => {
            const chosen = listeningAnswers[item.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === item.correctIndex;
            const showScript = Boolean(revealedTranscripts[item.id]) || isAnswered;
            return (
              <div
                key={item.id}
                className="rounded-xl bg-[#FAF3E3] border border-[#C88A2E]/45 p-3 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-[#734610]">
                    Câu nghe {idx + 1}/{pack.listening.length}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedTranscripts((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                      }
                      className="text-[11px] font-semibold text-[#5C3A21] hover:text-[#1F120A] underline underline-offset-2 cursor-pointer"
                    >
                      {showScript ? 'Ẩn chữ' : 'Xem chữ'}
                    </button>
                    <button
                      type="button"
                      data-testid={`listen-play-${item.id}`}
                      onClick={() => playAudio(item.id, item.audioHanzi)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                        speakingId === item.id
                          ? 'bg-[#A33325] text-[#FFFDF8] border-[#A33325]'
                          : 'bg-[#FFFDF8] hover:bg-[#EFE0C2] text-[#1F120A] border-[#B87D28]/60'
                      }`}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Nghe thoại</span>
                    </button>
                  </div>
                </div>

                {showScript && (
                  <div className="rounded-lg bg-[#FFFDF8] border border-[#B87D28]/35 px-2.5 py-1.5">
                    <p className="font-hanzi text-sm font-bold text-[#1F120A]">{item.audioHanzi}</p>
                    <p className="text-[11px] font-semibold text-[#2F5233]">{item.pinyin}</p>
                  </div>
                )}

                <p className="text-xs font-semibold text-[#1F120A]">{item.question}</p>

                <div className="space-y-1.5">
                  {item.options.map((opt, optIdx) => {
                    const pickedThis = chosen === optIdx;
                    const rightOpt = optIdx === item.correctIndex;
                    return (
                      <button
                        key={opt}
                        type="button"
                        data-testid={`listen-opt-${item.id}-${optIdx}`}
                        onClick={() => {
                          const ok = optIdx === item.correctIndex;
                          ancientSfx.playChime(ok);
                          setListeningAnswers((prev) => ({ ...prev, [item.id]: optIdx }));
                          if (ok) onMasterPhrase(`${item.audioHanzi} (${item.pinyin})`);
                        }}
                        className={`w-full text-left px-2.5 py-2 rounded-lg border text-xs transition-colors cursor-pointer ${
                          isAnswered && rightOpt
                            ? 'bg-[#5F7A61]/18 border-[#2F5233] text-[#1F3A22] font-bold'
                            : pickedThis && !isCorrect
                              ? 'bg-[#A33325]/12 border-[#A33325] text-[#7D1D1D] font-semibold'
                              : 'bg-[#FFFDF8] hover:bg-[#F3E5CA] border-[#3B2416]/20 text-[#1F120A]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <p className="text-[11.5px] text-[#3B2416] leading-relaxed bg-[#FFFDF8] px-2.5 py-1.5 rounded-lg border border-[#C88A2E]/35">
                    <strong className={isCorrect ? 'text-[#2F5233]' : 'text-[#A33325]'}>
                      {isCorrect ? 'Chính xác:' : 'Giải thích:'}
                    </strong>{' '}
                    {item.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* SKILL 2: NÓI (SPEAKING SHADOWING) */}
      {skillTab === 'speaking' && (
        <div data-testid="skill-panel-speaking" className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
          {pack.speaking.map((item) => {
            const done = Boolean(masteredSpeakingIds[item.id]);
            return (
              <div
                key={item.id}
                className={`rounded-xl p-3 border space-y-2 transition-colors ${
                  done
                    ? 'bg-[#F2F7F2] border-[#5F7A61]/65'
                    : 'bg-[#FAF3E3] border-[#C88A2E]/45'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-bold text-[#8E2323]">
                    {item.speaker} · <span className="text-[#5C3A21] font-medium">{item.context}</span>
                  </span>
                  {done && (
                    <span className="inline-flex items-center gap-1 font-bold text-[#2F5233]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Đã luyện
                    </span>
                  )}
                </div>

                <div className="rounded-lg bg-[#FFFDF8] border border-[#B87D28]/35 px-3 py-2">
                  <p className="font-hanzi text-base font-bold text-[#1F120A] leading-snug">
                    {item.hanzi}
                  </p>
                  <p className="text-xs font-semibold text-[#2F5233] mt-0.5">{item.pinyin}</p>
                  <p className="text-xs text-[#3B2416] mt-0.5">{item.vi}</p>
                </div>

                <p className="text-[11px] text-[#5C3A21] leading-snug">
                  <strong className="text-[#734610]">Thanh điệu:</strong> {item.toneFocus}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-1.5 pt-0.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => playAudio(`${item.id}-slow`, item.hanzi, 0.75)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFFDF8] hover:bg-[#EFE0C2] border border-[#B87D28]/55 text-[11px] font-bold text-[#1F120A] cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3 text-[#A33325]" />
                      <span>Nghe 0.75x</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => playAudio(`${item.id}-norm`, item.hanzi, 1.0)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFFDF8] hover:bg-[#EFE0C2] border border-[#B87D28]/55 text-[11px] font-bold text-[#1F120A] cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3 text-[#2F5233]" />
                      <span>Nghe 1.0x</span>
                    </button>
                    <AiMicButton
                      compact
                      target={{
                        id: `skill-speak-${item.id}`,
                        hanzi: item.hanzi,
                        pinyin: item.pinyin,
                        vi: item.vi,
                        toneFocus: item.toneFocus,
                        hskLevel,
                      }}
                      isRecording={pronunciation.recordingId === `skill-speak-${item.id}`}
                      isGrading={pronunciation.gradingId === `skill-speak-${item.id}`}
                      secondsLeft={pronunciation.secondsLeft}
                      hasScore={pronunciation.resultsById[`skill-speak-${item.id}`]?.overallScore}
                      onClick={() =>
                        void pronunciation.startOrStopMic({
                          id: `skill-speak-${item.id}`,
                          hanzi: item.hanzi,
                          pinyin: item.pinyin,
                          vi: item.vi,
                          toneFocus: item.toneFocus,
                          hskLevel,
                        })
                      }
                    />
                  </div>

                  <button
                    type="button"
                    aria-pressed={done}
                    data-testid={`speak-check-${item.id}`}
                    onClick={() => {
                      ancientSfx.playChime(!done);
                      setMasteredSpeakingIds((prev) => ({ ...prev, [item.id]: !prev[item.id] }));
                      if (!done) onMasterPhrase(`${item.hanzi} (${item.pinyin}) — ${item.vi}`);
                    }}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                      done
                        ? 'bg-[#2F5233] text-[#FFFDF8] border-[#2F5233]'
                        : 'bg-[#1F120A] hover:bg-[#8E2323] text-[#FFFDF8] border-[#1F120A]'
                    }`}
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{done ? 'Đã đọc chuẩn ✓' : 'Đánh dấu đã đọc'}</span>
                  </button>
                </div>

                <AiPronunciationFeedbackPanel
                  target={{
                    id: `skill-speak-${item.id}`,
                    hanzi: item.hanzi,
                    pinyin: item.pinyin,
                    vi: item.vi,
                    toneFocus: item.toneFocus,
                    hskLevel,
                  }}
                  speed={speed}
                  result={pronunciation.resultsById[`skill-speak-${item.id}`]}
                  error={pronunciation.errorsById[`skill-speak-${item.id}`]}
                  showFallbackInput={pronunciation.fallbackOpenId === `skill-speak-${item.id}`}
                  fallbackInput={pronunciation.fallbackInput}
                  isGrading={pronunciation.gradingId === `skill-speak-${item.id}`}
                  onFallbackInputChange={pronunciation.setFallbackInput}
                  onSubmitFallback={() =>
                    void pronunciation.submitFallbackText({
                      id: `skill-speak-${item.id}`,
                      hanzi: item.hanzi,
                      pinyin: item.pinyin,
                      vi: item.vi,
                      toneFocus: item.toneFocus,
                      hskLevel,
                    })
                  }
                  onRetryMic={() =>
                    void pronunciation.startOrStopMic({
                      id: `skill-speak-${item.id}`,
                      hanzi: item.hanzi,
                      pinyin: item.pinyin,
                      vi: item.vi,
                      toneFocus: item.toneFocus,
                      hskLevel,
                    })
                  }
                  onClose={() => pronunciation.clearResult(`skill-speak-${item.id}`)}
                />
              </div>
            );
          })}
        </div>
      )}

      {/* SKILL 3: ĐỌC (READING COMPREHENSION) */}
      {skillTab === 'reading' && (
        <div data-testid="skill-panel-reading" className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
          <div className="rounded-xl bg-[#FAF3E3] border border-[#C88A2E]/50 p-3 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-xs font-bold text-[#8E2323]">{pack.reading.title}</h4>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowReadingPinyin((p) => !p)}
                  className="px-2 py-0.5 rounded bg-[#FFFDF8] border border-[#C88A2E]/45 text-[11px] font-semibold text-[#1F120A] cursor-pointer"
                >
                  {showReadingPinyin ? 'Ẩn Pinyin' : 'Hiện Pinyin'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowReadingVi((p) => !p)}
                  className="px-2 py-0.5 rounded bg-[#FFFDF8] border border-[#C88A2E]/45 text-[11px] font-semibold text-[#1F120A] cursor-pointer"
                >
                  {showReadingVi ? 'Ẩn Dịch' : 'Dịch Việt'}
                </button>
                <button
                  type="button"
                  onClick={() => playAudio('reading-passage', pack.reading.hanziPassage)}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#1F120A] text-[#FFE3A3] text-[11px] font-bold cursor-pointer"
                >
                  <Volume2 className="w-3 h-3" />
                  <span>Nghe</span>
                </button>
              </div>
            </div>

            <p className="font-hanzi text-sm sm:text-[15px] font-bold text-[#1F120A] leading-relaxed bg-[#FFFDF8] px-3 py-2 rounded-lg border border-[#B87D28]/35">
              {pack.reading.hanziPassage}
            </p>
            {showReadingPinyin && (
              <p className="text-xs font-medium text-[#2F5233] leading-relaxed">
                {pack.reading.pinyinPassage}
              </p>
            )}
            {showReadingVi && (
              <p className="text-xs text-[#3B2416] leading-relaxed italic border-t border-[#C88A2E]/30 pt-1.5">
                {pack.reading.viTranslation}
              </p>
            )}
          </div>

          {pack.reading.questions.map((q, idx) => {
            const chosen = readingAnswers[q.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;
            return (
              <div
                key={q.id}
                className="rounded-xl bg-[#FAF3E3] border border-[#C88A2E]/45 p-3 space-y-2"
              >
                <p className="text-xs font-bold text-[#1F120A]">
                  Câu {idx + 1}: {q.prompt}
                </p>
                <div className="space-y-1.5">
                  {q.options.map((opt, optIdx) => {
                    const pickedThis = chosen === optIdx;
                    const rightOpt = optIdx === q.correctIndex;
                    return (
                      <button
                        key={opt}
                        type="button"
                        data-testid={`read-opt-${q.id}-${optIdx}`}
                        onClick={() => {
                          ancientSfx.playChime(optIdx === q.correctIndex);
                          setReadingAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                        }}
                        className={`w-full text-left px-2.5 py-2 rounded-lg border text-xs transition-colors cursor-pointer ${
                          isAnswered && rightOpt
                            ? 'bg-[#5F7A61]/18 border-[#2F5233] text-[#1F3A22] font-bold'
                            : pickedThis && !isCorrect
                              ? 'bg-[#A33325]/12 border-[#A33325] text-[#7D1D1D] font-semibold'
                              : 'bg-[#FFFDF8] hover:bg-[#F3E5CA] border-[#3B2416]/20 text-[#1F120A]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {isAnswered && (
                  <p className="text-[11.5px] text-[#3B2416] bg-[#FFFDF8] px-2.5 py-1.5 rounded-lg border border-[#C88A2E]/35">
                    <strong className={isCorrect ? 'text-[#2F5233]' : 'text-[#A33325]'}>
                      {isCorrect ? 'Chuẩn xác:' : 'Gợi ý:'}
                    </strong>{' '}
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* SKILL 4: VIẾT (SENTENCE ORDERING + STROKE WRITING) */}
      {skillTab === 'writing' && (
        <div data-testid="skill-panel-writing" className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
          {pack.writing.map((item, idx) => {
            const scrambled = getScrambledIndices(item.tokens);
            const picked = writingPicked[item.id] ?? [];
            const status = writingChecked[item.id];
            return (
              <div
                key={item.id}
                className="rounded-xl bg-[#FAF3E3] border border-[#C88A2E]/45 p-3 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-[#8E2323]">
                    Bài viết {idx + 1}: Sắp xếp câu chuẩn HSK {hskLevel}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      data-testid={`write-ask-ai-${item.id}`}
                      onClick={() =>
                        setTutorContext({
                          mode: 'writing',
                          hskLevel,
                          topicTitle: `Luyện Viết Câu HSK ${hskLevel} · ${item.focusChars.join(' / ')}`,
                          contextSnippet: `Đề bài: "${item.promptVi}". Các thẻ từ: ${item.tokens.join(' · ')}. Chữ luyện nét: ${item.focusChars.join(', ')}.`,
                          starterQuestions: [
                            `Giải thích quy tắc trật tự câu cho bài "${item.promptVi}" này.`,
                            `Mẹo nhớ mặt chữ và thứ tự nét cho chữ ${item.focusChars[0] ?? 'này'}?`,
                            'Cho thêm 2 mẫu câu viết tương tự để mình thực hành thêm.',
                          ],
                        })
                      }
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#B84233] hover:bg-[#963124] text-[#FFFDF8] text-[10.5px] font-bold cursor-pointer"
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>Hỏi Gia Sư AI</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setWritingPicked((prev) => ({ ...prev, [item.id]: [] }));
                        setWritingChecked((prev) => ({ ...prev, [item.id]: null }));
                      }}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5C3A21] hover:text-[#1F120A] cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Xếp lại</span>
                    </button>
                  </div>
                </div>

                <p className="text-xs font-semibold text-[#1F120A]">{item.promptVi}</p>

                {/* Sentence Assembly Slot */}
                <div className="min-h-[40px] rounded-lg bg-[#FFFDF8] border border-dashed border-[#B87D28]/70 px-2.5 py-1.5 flex flex-wrap items-center gap-1.5">
                  {picked.length === 0 ? (
                    <span className="text-[11px] text-[#7A5B3E]">
                      Bấm các thẻ chữ Hán bên dưới để ghép thành câu hoàn chỉnh...
                    </span>
                  ) : (
                    picked.map((tokenIdx, pos) => (
                      <button
                        key={`${tokenIdx}-${pos}`}
                        type="button"
                        onClick={() => handleRemovePickedToken(item.id, pos)}
                        className="px-2 py-0.5 rounded-md bg-[#1F120A] text-[#FFE3A3] font-hanzi text-sm font-bold cursor-pointer"
                      >
                        {item.tokens[tokenIdx]}
                      </button>
                    ))
                  )}
                </div>

                {/* Available Shuffled Token Tiles */}
                <div className="flex flex-wrap gap-1.5">
                  {scrambled.map((tokenIdx) => {
                    const used = picked.includes(tokenIdx);
                    return (
                      <button
                        key={tokenIdx}
                        type="button"
                        disabled={used}
                        data-testid={`write-token-${item.id}-${tokenIdx}`}
                        onClick={() => handlePickToken(item.id, tokenIdx)}
                        className={`px-2.5 py-1 rounded-lg border font-hanzi text-sm font-bold transition-colors ${
                          used
                            ? 'bg-[#EFE0C2]/40 text-[#9B7F5F] border-[#C88A2E]/20 cursor-default'
                            : 'bg-[#FFFDF8] hover:bg-[#EFE0C2] text-[#1F120A] border-[#B87D28]/65 cursor-pointer'
                        }`}
                      >
                        {item.tokens[tokenIdx]}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex flex-wrap items-center gap-1">
                    <span className="text-[11px] font-semibold text-[#5C3A21]">Luyện nét:</span>
                    {item.focusChars.map((ch) => (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => onOpenWriting(ch)}
                        className="px-2 py-0.5 rounded bg-[#EFE0C2] hover:bg-[#E2C693] text-[#1F120A] font-hanzi text-xs font-bold border border-[#B87D28]/50 cursor-pointer"
                      >
                        {ch}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    data-testid={`write-check-${item.id}`}
                    disabled={picked.length !== item.tokens.length}
                    onClick={() =>
                      handleCheckWriting(item.id, item.tokens, item.targetHanzi, item.pinyin)
                    }
                    className="px-3 py-1 rounded-lg bg-[#8E2323] hover:bg-[#701B1B] disabled:opacity-45 text-[#FFFDF8] text-xs font-bold cursor-pointer disabled:cursor-not-allowed"
                  >
                    Kiểm tra câu
                  </button>
                </div>

                {status === 'correct' && (
                  <div className="rounded-lg bg-[#5F7A61]/15 border border-[#5F7A61]/60 px-2.5 py-1.5 text-xs text-[#213B24] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#2F5233] shrink-0" />
                    <span>
                      Chuẩn xác! <strong className="font-hanzi">{item.targetHanzi}</strong> ({item.pinyin})
                    </span>
                  </div>
                )}
                {status === 'wrong' && (
                  <p className="text-[11.5px] text-[#8E2323] font-medium">
                    Trật tự câu chưa chuẩn Hán ngữ. Gợi ý: Chủ ngữ đặt đầu câu, sau đó tới động từ/phó từ rồi tân ngữ.
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Shortcut to Full 6-Part HSK Exam */}
      {onOpenCoreExam && (
        <div className="pt-2 border-t border-[#B87D28]/30 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-medium text-[#5C3A21]">
            Sẵn sàng tổng duyệt 6 hợp phần HSK {hskLevel}?
          </span>
          <button
            type="button"
            data-testid="open-hsk1-core-exam-btn"
            onClick={() => onOpenCoreExam(pack.hoi <= 6 ? 1 : 2)}
            className="px-2.5 py-1 rounded-lg bg-[#1F120A] hover:bg-[#8E2323] text-[#FFE3A3] text-[11px] font-bold transition-colors whitespace-nowrap cursor-pointer"
          >
            {pack.hoi <= 6
              ? `Thi Giữa kỳ HSK ${hskLevel} (Hồi 1–6)`
              : `Thi Cuối kỳ HSK ${hskLevel} (Hồi 7–12)`}
          </button>
        </div>
      )}
      <AiTutorModal
        context={tutorContext}
        speed={speed}
        onClose={() => setTutorContext(null)}
      />
    </div>
  );
}
