import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  BookmarkCheck,
  Camera,
  CheckCircle2,
  Loader2,
  Sparkles,
  Trash2,
  Upload,
  Volume2,
} from 'lucide-react';
import type { SpeechSpeed } from '../data/changanData';
import type { SrsHskLevel, SrsVocabCard } from '../data/hskMasterDeck';
import {
  addCustomSrsCards,
  CUSTOM_SRS_UPDATED_EVENT,
  loadCustomSrsCards,
  removeCustomSrsCard,
} from '../utils/customSrsStorage';
import { speakChinese } from '../utils/speech';
import { readApiJson } from '../utils/apiJson';

interface VisionLensCard {
  hanzi: string;
  pinyin: string;
  meaningVi: string;
  hanViet: string;
  hskLevel: SrsHskLevel;
  topicVi: string;
  tipVi: string;
  exampleHanzi: string;
  examplePinyin: string;
  exampleVi: string;
}

interface VisionLensResult {
  sceneSummaryVi: string;
  detectedTextHanzi: string;
  relicNameVi: string;
  cards: VisionLensCard[];
  roleplayStarterHanzi: string;
  roleplayStarterPinyin: string;
  roleplayStarterVi: string;
}

interface VisionLensStudioProps {
  defaultHskLevel: SrsHskLevel;
  speed: SpeechSpeed;
  onSavedToSrs?: (count: number) => void;
  onEarnReputation?: (delta: number) => void;
}

function downscaleImageToJpeg(file: File): Promise<{ base64: string; mimeType: 'image/jpeg'; previewUrl: string }> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const maxDim = 1280;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height, 1));
        const targetW = Math.max(1, Math.round(img.width * scale));
        const targetH = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(objectUrl);
          reject(new Error('Trình duyệt không hỗ trợ xử lý ảnh canvas.'));
          return;
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        const comma = dataUrl.indexOf(',');
        const base64 = comma >= 0 ? dataUrl.slice(comma + 1) : dataUrl;
        URL.revokeObjectURL(objectUrl);
        resolve({ base64, mimeType: 'image/jpeg', previewUrl: dataUrl });
      } catch (err) {
        URL.revokeObjectURL(objectUrl);
        reject(err);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Không đọc được tệp ảnh này. Vui lòng thử ảnh JPEG, PNG hoặc WebP khác.'));
    };
    img.src = objectUrl;
  });
}

export default function VisionLensStudio({
  defaultHskLevel,
  speed,
  onSavedToSrs,
  onEarnReputation,
}: VisionLensStudioProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [hskLevel, setHskLevel] = useState<SrsHskLevel>(defaultHskLevel);
  const [focusHint, setFocusHint] = useState('');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [encodedPayload, setEncodedPayload] = useState<{
    base64: string;
    mimeType: 'image/jpeg';
  } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<VisionLensResult | null>(null);
  const [savedKeys, setSavedKeys] = useState<Set<string>>(new Set());
  const [saveToast, setSaveToast] = useState<string | null>(null);
  const [savedCustomCards, setSavedCustomCards] = useState<SrsVocabCard[]>(() =>
    loadCustomSrsCards()
  );

  useEffect(() => {
    const syncCards = () => setSavedCustomCards(loadCustomSrsCards());
    window.addEventListener(CUSTOM_SRS_UPDATED_EVENT, syncCards);
    return () => window.removeEventListener(CUSTOM_SRS_UPDATED_EVENT, syncCards);
  }, []);

  const handleFileSelected = async (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Vui lòng chọn tệp hình ảnh (JPEG, PNG hoặc WebP).');
      return;
    }
    setError(null);
    setResult(null);
    setSavedKeys(new Set());
    try {
      const processed = await downscaleImageToJpeg(file);
      setPreviewUrl(processed.previewUrl);
      setEncodedPayload({ base64: processed.base64, mimeType: processed.mimeType });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Không xử lý được ảnh đã chọn.');
    }
  };

  const handleAnalyze = async () => {
    if (!encodedPayload) {
      setError('Hãy chọn hoặc kéo thả một bức ảnh thực tế trước nhé.');
      return;
    }
    setAnalyzing(true);
    setError(null);
    setSavedKeys(new Set());
    try {
      const res = await fetch('/api/ai/vision-lens', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: encodedPayload.base64,
          mimeType: encodedPayload.mimeType,
          hskLevel,
          focusHint: focusHint.trim(),
        }),
      });
      const data = (await readApiJson(res)) as VisionLensResult & { error?: string };
      if (!res.ok) {
        throw new Error(data.error || 'Không thể phân tích ảnh lúc này.');
      }
      setResult(data);
      onEarnReputation?.(5);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Lỗi kết nối Ống Kính Trường An.');
    } finally {
      setAnalyzing(false);
    }
  };

  const toSrsCards = (items: VisionLensCard[], relicName: string): SrsVocabCard[] =>
    items.map((item) => ({
      id: `vision-hsk${item.hskLevel}-${item.hanzi}`,
      hanzi: item.hanzi,
      pinyin: item.pinyin,
      meaning: `${item.meaningVi}${item.hanViet ? ` (Hán-Việt: ${item.hanViet})` : ''}`,
      tip: `${item.tipVi}${item.exampleHanzi ? ` · VD: ${item.exampleHanzi}` : ''}`,
      topic: item.topicVi || relicName,
      tier: 'story',
      hskLevel: item.hskLevel,
      hoiNumber: 1,
      arcName: relicName || 'Vật Tín Ảnh Thực Tế',
    }));

  const handleSaveCards = (items: VisionLensCard[]) => {
    if (!result || items.length === 0) return;
    const mapped = toSrsCards(items, result.relicNameVi);
    const { cards, addedCount } = addCustomSrsCards(mapped);
    setSavedCustomCards(cards);
    setSavedKeys((prev) => {
      const next = new Set(prev);
      items.forEach((it) => next.add(it.hanzi));
      return next;
    });
    onSavedToSrs?.(addedCount);
    setSaveToast(
      addedCount > 0
        ? `Đã lưu ${addedCount} Vật Tín mới vào Thẻ Nhớ SRS!`
        : 'Các từ này đã có sẵn trong bộ Vật Tín SRS của bạn.'
    );
    window.setTimeout(() => setSaveToast(null), 2600);
  };

  return (
    <div data-testid="vision-lens-studio" className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="font-display text-2xl font-bold text-[#1F120A]">
            Ống Kính Trường An · Học Từ Vựng Qua Ảnh Thực Tế
          </h4>
          <p className="text-xs sm:text-sm text-[#5C3D24] mt-0.5">
            Chụp hoặc tải ảnh thực đơn, biển hiệu, trang sách, đồ vật hằng ngày — AI rút trích chữ Hán, âm Hán-Việt và lưu thẳng thành Vật Tín SRS.
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-xs font-bold text-[#6B4C35]">Cấp lọc HSK:</span>
          {([1, 2, 3, 4, 5, 6] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setHskLevel(lvl)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                hskLevel === lvl
                  ? 'bg-[#3B2416] text-[#FFE3A3] border-[#3B2416]'
                  : 'bg-[#FFFDF8] text-[#4A301F] border-[#3B2416]/20 hover:bg-[#F3E5CA]'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Upload / Dropzone + Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            void handleFileSelected(e.dataTransfer.files?.[0]);
          }}
          className={`lg:col-span-6 rounded-2xl border-2 border-dashed p-5 flex flex-col items-center justify-center text-center gap-3 transition-colors ${
            isDragging
              ? 'border-[#B84233] bg-[#FFF0EC]/60'
              : 'border-[#C88A2E]/65 bg-[#FDF9F0]'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/*"
            data-testid="vision-lens-file-input"
            onChange={(e) => void handleFileSelected(e.target.files?.[0])}
            className="sr-only"
          />

          {previewUrl ? (
            <div className="w-full space-y-2.5">
              <div className="rounded-xl overflow-hidden bg-[#1D120C] border border-[#3B2416]/25 max-h-[260px] flex items-center justify-center">
                <img
                  src={previewUrl}
                  alt="Ảnh xem trước Ống Kính Trường An"
                  className="max-h-[260px] w-auto object-contain"
                />
              </div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F3E5CA] hover:bg-[#E4CCA1] text-xs font-bold text-[#1F120A] cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Chọn ảnh khác</span>
              </button>
            </div>
          ) : (
            <>
              <div className="w-12 h-12 rounded-2xl bg-[#F3E5CA] border border-[#C88A2E]/50 flex items-center justify-center text-[#992425]">
                <Camera className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-bold text-[#1F120A]">
                  Kéo thả ảnh vào đây hoặc chọn từ máy
                </p>
                <p className="text-xs text-[#6B4C35]">
                  Hỗ trợ JPEG, PNG, WebP (ảnh sẽ tự thu gọn trước khi gửi để tiết kiệm băng thông)
                </p>
              </div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#3B2416] hover:bg-[#1F120A] text-[#FFE3A3] text-xs font-bold cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Tải ảnh lên</span>
              </button>
            </>
          )}
        </div>

        <div className="lg:col-span-6 rounded-2xl bg-[#FFFDF8] border border-[#C88A2E]/55 p-4 sm:p-5 flex flex-col justify-between gap-3">
          <div className="space-y-3">
            <label className="block space-y-1">
              <span className="text-xs font-bold text-[#3B2416]">
                Ghi chú trọng tâm (tùy chọn)
              </span>
              <input
                type="text"
                value={focusHint}
                onChange={(e) => setFocusHint(e.target.value)}
                placeholder="Ví dụ: tên món ăn trên thực đơn, biển chỉ đường, đồ dùng bàn học..."
                className="w-full rounded-xl border border-[#3B2416]/20 bg-[#FAF3E3]/70 px-3 py-2 text-xs sm:text-sm text-[#1F120A] placeholder:text-[#8C6D53]"
              />
            </label>

            {error && (
              <div className="rounded-xl bg-[#FFF0EC] border border-[#B84233]/50 p-3 text-xs text-[#8E2323] flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {saveToast && (
              <div className="rounded-xl bg-[#ECF6F0] border border-[#28664B]/50 p-2.5 text-xs font-bold text-[#1E4F3A] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{saveToast}</span>
              </div>
            )}
          </div>

          <button
            type="button"
            data-testid="vision-lens-analyze-btn"
            disabled={!encodedPayload || analyzing}
            onClick={() => void handleAnalyze()}
            className="w-full py-2.5 px-4 rounded-xl bg-[#B84233] hover:bg-[#992425] disabled:opacity-50 text-[#FFFDF8] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            {analyzing ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4 text-[#FFE3A3]" />
            )}
            <span>{analyzing ? 'Đang soi ảnh với Gemini Vision...' : 'Quét ảnh & Rút trích Vật Tín SRS'}</span>
          </button>
        </div>
      </div>

      {/* Analysis Results */}
      {result && (
        <div className="rounded-2xl bg-[#FFFDF8] border border-[#C88A2E]/65 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#3B2416]/12">
            <div>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#3B2416] text-[#FFE3A3] text-[11px] font-bold">
                Vật Tín: {result.relicNameVi}
              </span>
              <p className="text-xs sm:text-sm text-[#1F120A] mt-1.5 leading-relaxed">
                {result.sceneSummaryVi}
              </p>
              {result.detectedTextHanzi && (
                <p className="text-xs text-[#28664B] mt-1 font-semibold">
                  Chữ đọc được trong ảnh:{' '}
                  <span className="font-hanzi text-sm text-[#992425]">
                    {result.detectedTextHanzi}
                  </span>
                </p>
              )}
            </div>

            {result.cards.length > 0 && (
              <button
                type="button"
                onClick={() => handleSaveCards(result.cards)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#28664B] hover:bg-[#1E503A] text-[#FFFDF8] text-xs font-bold cursor-pointer shrink-0"
              >
                <BookmarkCheck className="w-4 h-4" />
                <span>Lưu tất cả {result.cards.length} từ vào SRS</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {result.cards.map((card) => {
              const isSaved = savedKeys.has(card.hanzi);
              return (
                <div
                  key={card.hanzi}
                  className="rounded-xl bg-[#FAF3E3]/80 border border-[#C88A2E]/45 p-3.5 space-y-2 flex flex-col justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-hanzi text-2xl font-bold text-[#992425]">
                          {card.hanzi}
                        </span>
                        <span className="ml-2 text-xs font-semibold text-[#28664B]">
                          {card.pinyin}
                        </span>
                      </div>
                      <span className="px-2 py-0.5 rounded-md bg-[#FFFDF8] border border-[#3B2416]/15 text-[10px] font-bold text-[#7A4A10]">
                        HSK {card.hskLevel}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-[#1F120A]">
                      {card.meaningVi}{' '}
                      {card.hanViet && (
                        <span className="text-[#8A5A20] font-semibold">· [{card.hanViet}]</span>
                      )}
                    </p>
                    <p className="text-[11.5px] text-[#4A301F]">{card.tipVi}</p>
                    {card.exampleHanzi && (
                      <div className="rounded-lg bg-[#FFFDF8] border border-[#3B2416]/12 px-2.5 py-2 mt-1.5 flex items-start justify-between gap-2">
                        <div className="text-xs">
                          <p className="font-hanzi font-bold text-[#1F120A]">{card.exampleHanzi}</p>
                          <p className="text-[11px] text-[#28664B]">{card.examplePinyin}</p>
                          <p className="text-[11px] text-[#4A301F]">{card.exampleVi}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakChinese(card.exampleHanzi, speed)}
                          aria-label={`Nghe ví dụ ${card.hanzi}`}
                          className="p-1.5 rounded-md bg-[#F3E5CA] hover:bg-[#E7D0A4] text-[#992425] shrink-0 cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => speakChinese(card.hanzi, speed)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFFDF8] hover:bg-[#EFE0C2] border border-[#3B2416]/20 text-xs font-bold text-[#1F120A] cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-[#992425]" />
                      <span>Nghe từ</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSaveCards([card])}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                        isSaved
                          ? 'bg-[#ECF6F0] text-[#1E4F3A] border border-[#28664B]/45'
                          : 'bg-[#28664B] hover:bg-[#1E503A] text-[#FFFDF8]'
                      }`}
                    >
                      <BookmarkCheck className="w-3.5 h-3.5" />
                      <span>{isSaved ? 'Đã lưu SRS ✓' : 'Lưu thẻ SRS'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-xl bg-[#EAF3F8] border border-[#22577A]/35 p-3 flex items-center justify-between gap-3">
            <div className="text-xs">
              <p className="font-bold text-[#163B54]">Câu gợi ý mở thoại về ảnh này:</p>
              <p className="font-hanzi text-sm font-bold text-[#1F120A] mt-0.5">
                {result.roleplayStarterHanzi}
              </p>
              <p className="text-[#28664B]">
                {result.roleplayStarterPinyin} · {result.roleplayStarterVi}
              </p>
            </div>
            <button
              type="button"
              onClick={() => speakChinese(result.roleplayStarterHanzi, speed)}
              aria-label="Nghe câu mở thoại"
              className="p-2 rounded-lg bg-[#22577A] text-[#FFFDF8] shrink-0 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Saved Custom Vision SRS Cards */}
      {savedCustomCards.length > 0 && (
        <div className="rounded-2xl bg-[#FDF9F0] border border-[#3B2416]/15 p-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <h5 className="text-xs sm:text-sm font-bold text-[#1F120A]">
              Vật Tín Ảnh Đã Lưu Vào Thẻ Nhớ SRS ({savedCustomCards.length})
            </h5>
          </div>
          <div className="flex flex-wrap gap-2">
            {savedCustomCards.map((c) => (
              <div
                key={c.id}
                className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-[#FFFDF8] border border-[#C88A2E]/45 text-xs"
              >
                <button
                  type="button"
                  onClick={() => speakChinese(c.hanzi, speed)}
                  className="inline-flex items-center gap-1.5 font-bold text-[#1F120A] cursor-pointer"
                >
                  <span className="font-hanzi text-sm text-[#992425]">{c.hanzi}</span>
                  <span className="text-[#28664B]">{c.pinyin}</span>
                  <span className="text-[#4A301F] font-normal">({c.meaning})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSavedCustomCards(removeCustomSrsCard(c.id))}
                  aria-label={`Xóa thẻ ${c.hanzi}`}
                  className="text-[#8E2323] hover:text-[#5F1313] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
