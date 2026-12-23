import { useEffect, useRef, useState } from 'react';
import { GoogleGenAI, Modality, type LiveServerMessage, type Session } from '@google/genai';
import {
  AlertCircle,
  Headphones,
  Heart,
  Loader2,
  Mic,
  MicOff,
  PhoneCall,
  PhoneOff,
  Send,
  Sparkles,
  Volume2,
} from 'lucide-react';
import type { Hsk1Episode } from '../data/changanData';
import type { HeroineId, HeroineProfile } from '../data/heroinesData';
import type { TangSceneAsset } from '../data/worldAssets';
import { getBondStage } from '../utils/learningEngine';
import { readApiJson } from '../utils/apiJson';

interface LiveTranscriptItem {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface LiveTokenApiResponse {
  token: string;
  apiVersion: 'v1beta' | 'v1alpha';
  model: string;
  voiceName: string;
  heroineName: string;
  systemInstruction: string;
  expiresAt: string;
  error?: string;
}

interface LiveVoiceRoleplayStageProps {
  activeArc: 'hsk1' | 'hsk2' | 'hsk3' | 'hsk4' | 'hsk5' | 'hsk6';
  episode: Hsk1Episode;
  activeHeroine: HeroineProfile;
  activeScene: Pick<TangSceneAsset, 'name'>;
  backdropUrl: string;
  portraitUrl: string;
  activeBond: number;
  onEarnReputation: (delta: number) => void;
  onEarnBond: (heroineId: HeroineId, delta: number) => void;
  onMasterPhrase: (phraseLabel: string) => void;
}

function uint8ToBase64(bytes: Uint8Array): string {
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

function base64ToInt16(base64: string): Int16Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Int16Array(bytes.buffer, bytes.byteOffset, Math.floor(bytes.byteLength / 2));
}

function downsampleToInt16Pcm(input: Float32Array, sourceRate: number, targetRate = 16000): Int16Array {
  if (sourceRate === targetRate) {
    const out = new Int16Array(input.length);
    for (let i = 0; i < input.length; i += 1) {
      const clamped = Math.max(-1, Math.min(1, input[i]));
      out[i] = clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff;
    }
    return out;
  }
  const ratio = sourceRate / targetRate;
  const newLen = Math.max(1, Math.floor(input.length / ratio));
  const out = new Int16Array(newLen);
  for (let i = 0; i < newLen; i += 1) {
    const pos = i * ratio;
    const idx = Math.floor(pos);
    const frac = pos - idx;
    const s0 = input[idx] ?? 0;
    const s1 = input[Math.min(idx + 1, input.length - 1)] ?? s0;
    const sample = Math.max(-1, Math.min(1, s0 + (s1 - s0) * frac));
    out[i] = sample < 0 ? sample * 0x8000 : sample * 0x7fff;
  }
  return out;
}

function arcToHskNum(arc: LiveVoiceRoleplayStageProps['activeArc']): 1 | 2 | 3 | 4 | 5 | 6 {
  if (arc === 'hsk6') return 6;
  if (arc === 'hsk5') return 5;
  if (arc === 'hsk4') return 4;
  if (arc === 'hsk3') return 3;
  if (arc === 'hsk2') return 2;
  return 1;
}

export default function LiveVoiceRoleplayStage({
  activeArc,
  episode,
  activeHeroine,
  activeScene,
  backdropUrl,
  portraitUrl,
  activeBond,
  onEarnReputation,
  onEarnBond,
  onMasterPhrase,
}: LiveVoiceRoleplayStageProps) {
  const [status, setStatus] = useState<'idle' | 'connecting' | 'live' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [micMuted, setMicMuted] = useState<boolean>(false);
  const [isAiSpeaking, setIsAiSpeaking] = useState<boolean>(false);
  const [transcripts, setTranscripts] = useState<LiveTranscriptItem[]>([]);
  const [liveInputPartial, setLiveInputPartial] = useState<string>('');
  const [liveOutputPartial, setLiveOutputPartial] = useState<string>('');
  const [textDraft, setTextDraft] = useState<string>('');

  const sessionRef = useRef<Session | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const captureCtxRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const playCtxRef = useRef<AudioContext | null>(null);
  const nextPlayTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const micMutedRef = useRef<boolean>(false);
  const inputAccRef = useRef<string>('');
  const outputAccRef = useRef<string>('');
  const rewardedTurnsRef = useRef<number>(0);

  const bondStage = getBondStage(activeBond);
  const hskLevel = arcToHskNum(activeArc);

  useEffect(() => {
    micMutedRef.current = micMuted;
  }, [micMuted]);

  const stopPlaybackQueue = () => {
    activeSourcesRef.current.forEach((src) => {
      try {
        src.stop();
      } catch {
        // Ignore already-stopped source
      }
    });
    activeSourcesRef.current.clear();
    nextPlayTimeRef.current = 0;
    setIsAiSpeaking(false);
  };

  const cleanupSession = () => {
    stopPlaybackQueue();

    if (processorRef.current) {
      try {
        processorRef.current.disconnect();
      } catch {
        // Ignore cleanup
      }
      processorRef.current.onaudioprocess = null;
      processorRef.current = null;
    }

    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((t) => t.stop());
      micStreamRef.current = null;
    }

    if (captureCtxRef.current) {
      void captureCtxRef.current.close().catch(() => undefined);
      captureCtxRef.current = null;
    }

    if (playCtxRef.current) {
      void playCtxRef.current.close().catch(() => undefined);
      playCtxRef.current = null;
    }

    if (sessionRef.current) {
      try {
        sessionRef.current.sendRealtimeInput({ audioStreamEnd: true });
      } catch {
        // Ignore send after close
      }
      try {
        sessionRef.current.close();
      } catch {
        // Ignore close error
      }
      sessionRef.current = null;
    }
  };

  // Disconnect cleanly on unmount or heroine/arc change
  useEffect(() => {
    return () => {
      cleanupSession();
      setStatus('idle');
    };
  }, [activeHeroine.id, activeArc]);

  const schedulePlayPcm24k = (base64Pcm: string) => {
    const playCtx = playCtxRef.current;
    if (!playCtx) return;
    const pcm16 = base64ToInt16(base64Pcm);
    if (pcm16.length === 0) return;

    const buffer = playCtx.createBuffer(1, pcm16.length, 24000);
    const channel = buffer.getChannelData(0);
    for (let i = 0; i < pcm16.length; i += 1) {
      channel[i] = pcm16[i] / 0x8000;
    }

    const src = playCtx.createBufferSource();
    src.buffer = buffer;
    src.connect(playCtx.destination);

    const startAt = Math.max(playCtx.currentTime + 0.02, nextPlayTimeRef.current);
    nextPlayTimeRef.current = startAt + buffer.duration;
    activeSourcesRef.current.add(src);
    setIsAiSpeaking(true);

    src.onended = () => {
      activeSourcesRef.current.delete(src);
      if (activeSourcesRef.current.size === 0) {
        setIsAiSpeaking(false);
      }
    };
    src.start(startAt);
  };

  const handleServerMessage = (msg: LiveServerMessage) => {
    const sc = msg.serverContent;
    if (!sc) return;

    if (sc.interrupted) {
      stopPlaybackQueue();
    }

    if (sc.modelTurn?.parts) {
      for (const part of sc.modelTurn.parts) {
        if (part.inlineData?.data) {
          schedulePlayPcm24k(part.inlineData.data);
        }
      }
    }

    if (sc.inputTranscription?.text) {
      inputAccRef.current += sc.inputTranscription.text;
      setLiveInputPartial(inputAccRef.current);
    }

    if (sc.outputTranscription?.text) {
      outputAccRef.current += sc.outputTranscription.text;
      setLiveOutputPartial(outputAccRef.current);
    }

    if (sc.turnComplete) {
      const userLine = inputAccRef.current.trim();
      const modelLine = outputAccRef.current.trim();
      const appended: LiveTranscriptItem[] = [];
      if (userLine) {
        appended.push({ id: `u-${Date.now()}`, role: 'user', text: userLine });
      }
      if (modelLine) {
        appended.push({ id: `m-${Date.now() + 1}`, role: 'model', text: modelLine });
        onMasterPhrase(modelLine.slice(0, 80));
      }
      if (appended.length > 0) {
        setTranscripts((prev) => [...prev, ...appended].slice(-24));
        if (rewardedTurnsRef.current < 10) {
          rewardedTurnsRef.current += 1;
          onEarnReputation(5);
          onEarnBond(activeHeroine.id, 4);
        }
      }
      inputAccRef.current = '';
      outputAccRef.current = '';
      setLiveInputPartial('');
      setLiveOutputPartial('');
    }
  };

  const handleStartLive = async () => {
    if (status === 'connecting' || status === 'live') return;
    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus('error');
      setErrorMsg('Trình duyệt hiện tại không hỗ trợ thu âm micro trực tiếp.');
      return;
    }

    setStatus('connecting');
    setErrorMsg(null);
    inputAccRef.current = '';
    outputAccRef.current = '';
    setLiveInputPartial('');
    setLiveOutputPartial('');

    try {
      const res = await fetch('/api/ai/live-token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          heroineId: activeHeroine.id,
          hskLevel,
          episodeTitle: episode.title,
          episodeVocab: episode.vocabFocus,
          sceneName: activeScene.name,
        }),
      });
      const tokenData = (await readApiJson(res)) as LiveTokenApiResponse;
      if (!res.ok || !tokenData.token) {
        throw new Error(tokenData.error || 'Không lấy được phiên kết nối giọng nói trực tiếp.');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      micStreamRef.current = stream;

      const captureCtx = new AudioContext();
      captureCtxRef.current = captureCtx;
      const playCtx = new AudioContext({ sampleRate: 24000 });
      playCtxRef.current = playCtx;
      if (playCtx.state === 'suspended') {
        await playCtx.resume();
      }

      const ai = new GoogleGenAI({
        apiKey: tokenData.token,
        httpOptions: { apiVersion: tokenData.apiVersion || 'v1beta' },
      });

      const session = await ai.live.connect({
        model: tokenData.model || 'gemini-4-live',
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: tokenData.voiceName || 'Kore' },
            },
          },
          systemInstruction: { parts: [{ text: tokenData.systemInstruction }] },
          inputAudioTranscription: {},
          outputAudioTranscription: {},
        },
        callbacks: {
          onopen: () => {
            setStatus('live');
          },
          onmessage: (msg: LiveServerMessage) => {
            handleServerMessage(msg);
          },
          onerror: (err) => {
            console.error('[LiveVoiceRoleplayStage] Live error:', err);
            setErrorMsg('Kết nối đàm đạo thời gian thực bị gián đoạn. Bạn có thể bấm kết nối lại.');
            setStatus('error');
          },
          onclose: () => {
            setStatus((prev) => (prev === 'live' ? 'idle' : prev));
          },
        },
      });

      sessionRef.current = session;

      const source = captureCtx.createMediaStreamSource(stream);
      const processor = captureCtx.createScriptProcessor(4096, 1, 1);
      processorRef.current = processor;

      processor.onaudioprocess = (event) => {
        if (micMutedRef.current || !sessionRef.current) return;
        const inputData = event.inputBuffer.getChannelData(0);
        const pcm16 = downsampleToInt16Pcm(inputData, captureCtx.sampleRate, 16000);
        const bytes = new Uint8Array(pcm16.buffer, pcm16.byteOffset, pcm16.byteLength);
        const b64 = uint8ToBase64(bytes);
        try {
          sessionRef.current.sendRealtimeInput({
            audio: { data: b64, mimeType: 'audio/pcm;rate=16000' },
          });
        } catch {
          // Ignore transient send after disconnect
        }
      };

      source.connect(processor);
      processor.connect(captureCtx.destination);
      setStatus('live');
    } catch (err: unknown) {
      cleanupSession();
      setStatus('error');
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Không thể khởi tạo đàm đạo giọng nói thời gian thực.'
      );
    }
  };

  const handleDisconnect = () => {
    cleanupSession();
    setStatus('idle');
  };

  const handleSendTextTurn = () => {
    const clean = textDraft.trim();
    if (!clean || !sessionRef.current || status !== 'live') return;
    sessionRef.current.sendRealtimeInput({ text: clean });
    setTranscripts((prev) =>
      [...prev, { id: `u-txt-${Date.now()}`, role: 'user' as const, text: clean }].slice(-24)
    );
    setTextDraft('');
  };

  return (
    <div data-testid="live-voice-roleplay-stage" className="relative p-4 sm:p-6 space-y-4">
      <div
        className="relative rounded-2xl overflow-hidden border border-[#C88A2E]/55 bg-[#1D120C] text-[#FFF8EB] p-4 sm:p-5"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(24,14,10,0.82), rgba(24,14,10,0.92)), url(${backdropUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src={portraitUrl}
              alt={activeHeroine.name}
              className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover object-top border-2 ${
                isAiSpeaking
                  ? 'border-[#FFD166] ring-4 ring-[#FFD166]/35 animate-pulse'
                  : 'border-[#C88A2E]'
              }`}
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-xl font-bold text-[#FFE3A3]">
                  Đàm Đạo Live · {activeHeroine.name}
                </h3>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#992425] text-[11px] font-bold">
                  <Sparkles className="w-3 h-3" />
                  Gemini 4 Live
                </span>
              </div>
              <p className="text-xs text-[#E8D8BE] mt-0.5">
                {activeScene.name} · HSK {hskLevel} ·{' '}
                <span className="inline-flex items-center gap-1 text-[#FF99AC]">
                  <Heart className="w-3 h-3 fill-current" />
                  {activeBond}/100 ({bondStage.label})
                </span>
              </p>
              <p className="text-[11px] text-[#95D5B2] mt-1 flex items-center gap-1">
                <Headphones className="w-3.5 h-3.5 shrink-0" />
                <span>Khuyến nghị đeo tai nghe để ngắt lời tự nhiên, không bị vọng âm.</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {status === 'live' ? (
              <>
                <button
                  type="button"
                  onClick={() => setMicMuted((m) => !m)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                    micMuted
                      ? 'bg-[#FFF0EC] text-[#8E2323] border-[#B84233]'
                      : 'bg-[#28664B] text-[#FFFDF8] border-[#95D5B2]/50'
                  }`}
                >
                  {micMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  <span>{micMuted ? 'Đang tắt Mic' : 'Mic đang bật'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDisconnect}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#B84233] hover:bg-[#992425] text-[#FFFDF8] text-xs font-bold cursor-pointer"
                >
                  <PhoneOff className="w-4 h-4" />
                  <span>Kết thúc cuộc gọi</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                data-testid="live-voice-connect-btn"
                disabled={status === 'connecting'}
                onClick={() => void handleStartLive()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#28664B] hover:bg-[#1E503A] disabled:opacity-60 text-[#FFFDF8] text-xs sm:text-sm font-bold shadow-lg cursor-pointer"
              >
                {status === 'connecting' ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <PhoneCall className="w-4 h-4" />
                )}
                <span>
                  {status === 'connecting'
                    ? 'Đang mở kênh thoại trực tiếp...'
                    : `Bắt đầu Đàm Đạo cùng ${activeHeroine.name}`}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      {errorMsg && (
        <div className="rounded-xl bg-[#FFF0EC] border border-[#B84233]/55 p-3 text-xs text-[#8E2323] flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Live Transcripts */}
      <div className="rounded-2xl bg-[#FFFDF8] border border-[#3B2416]/15 p-4 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-[#1F120A] inline-flex items-center gap-1.5">
            <Volume2 className="w-4 h-4 text-[#992425]" />
            <span>Phụ đề đối thoại thời gian thực</span>
          </span>
          <span
            className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
              status === 'live'
                ? 'bg-[#ECF6F0] text-[#1E4F3A]'
                : 'bg-[#F3E5CA] text-[#6B4C35]'
            }`}
          >
            {status === 'live'
              ? isAiSpeaking
                ? `${activeHeroine.name} đang nói...`
                : 'Đang lắng nghe...'
              : 'Chưa kết nối'}
          </span>
        </div>

        <div className="max-h-[260px] overflow-y-auto space-y-2 pr-1">
          {transcripts.length === 0 && !liveInputPartial && !liveOutputPartial ? (
            <p className="text-xs text-[#6B4C35] py-6 text-center">
              Bấm nút <strong>Bắt đầu Đàm Đạo</strong> để trò chuyện tiếng Trung trực tiếp bằng giọng nói với{' '}
              {activeHeroine.name} (tự động cộng +5 Danh vọng và +4 Tâm Ý mỗi lượt đối thoại).
            </p>
          ) : (
            <>
              {transcripts.map((item) => (
                <div
                  key={item.id}
                  className={`rounded-xl px-3 py-2 text-xs sm:text-sm ${
                    item.role === 'user'
                      ? 'bg-[#EAF3F8] border border-[#22577A]/25 text-[#163B54] ml-6'
                      : 'bg-[#FAF3E3] border border-[#C88A2E]/40 text-[#1F120A] mr-6'
                  }`}
                >
                  <p className="text-[10px] font-bold uppercase tracking-wider opacity-75 mb-0.5">
                    {item.role === 'user' ? 'Bạn (Lý Triêu Tu)' : activeHeroine.name}
                  </p>
                  <p className="font-hanzi leading-relaxed">{item.text}</p>
                </div>
              ))}
              {liveInputPartial && (
                <div className="rounded-xl px-3 py-2 text-xs bg-[#EAF3F8]/70 border border-dashed border-[#22577A]/40 text-[#163B54] ml-6">
                  <span className="font-bold">Bạn (đang nói): </span>
                  <span className="font-hanzi">{liveInputPartial}</span>
                </div>
              )}
              {liveOutputPartial && (
                <div className="rounded-xl px-3 py-2 text-xs bg-[#FAF3E3]/70 border border-dashed border-[#C88A2E]/50 text-[#1F120A] mr-6">
                  <span className="font-bold">{activeHeroine.name}: </span>
                  <span className="font-hanzi">{liveOutputPartial}</span>
                </div>
              )}
            </>
          )}
        </div>

        {status === 'live' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendTextTurn();
            }}
            className="flex items-center gap-2 pt-2 border-t border-[#3B2416]/10"
          >
            <input
              type="text"
              value={textDraft}
              onChange={(e) => setTextDraft(e.target.value)}
              placeholder="Hoặc gõ nhanh một câu tiếng Trung gửi thẳng vào phòng thoại..."
              className="flex-1 rounded-xl border border-[#3B2416]/20 bg-[#FAF3E3]/70 px-3 py-2 text-xs sm:text-sm text-[#1F120A]"
            />
            <button
              type="submit"
              disabled={!textDraft.trim()}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#3B2416] hover:bg-[#1F120A] disabled:opacity-45 text-[#FFE3A3] text-xs font-bold cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Gửi</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
