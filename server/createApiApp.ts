import express from 'express';
import {
  generateRoleplayTurn,
  validateRoleplayPayload,
} from './geminiRoleplay.ts';
import {
  analyzeMistakeNotebook,
  evaluateHandwriting,
  evaluatePronunciation,
  evaluateSrsSentence,
  generateTutorAnswer,
  validateHandwritingPayload,
  validateMistakeCoachPayload,
  validatePronunciationPayload,
  validateSrsSentencePayload,
  validateTutorPayload,
} from './geminiLearningAi.ts';
import { synthesizeChineseSpeech, validateTtsPayload } from './geminiTts.ts';
import {
  analyzeNuanceBridge,
  analyzeVisionLens,
  createLiveRoleplayToken,
  generateAudioDrama,
  generateDailyStudyPlan,
  generateMistakeQuest,
  validateAudioDramaPayload,
  validateDailyPlanPayload,
  validateLiveTokenPayload,
  validateMistakeQuestPayload,
  validateNuanceBridgePayload,
  validateVisionLensPayload,
} from './geminiAdvancedAi.ts';
import {
  explainSelectedText,
  generateLessonQuiz,
  validateExplainTextPayload,
  validateLessonQuizPayload,
} from './geminiStudyHelpers.ts';
import {
  correctJournalEntry,
  explainWrongChoice,
  validateJournalPayload,
  validateWrongChoicePayload,
} from './geminiPracticeAi.ts';
import { validateWeeklyReportPayload, writeWeeklyReport } from './geminiWeeklyReport.ts';
import { generateLearnerStory, validateStoryPayload } from './geminiStory.ts';

// Lightweight sliding-window rate limiter per IP for AI endpoints
const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 40;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (ipHits.size > 500) {
    for (const [key, list] of ipHits.entries()) {
      const fresh = list.filter((ts) => now - ts < RATE_WINDOW_MS);
      if (fresh.length === 0) ipHits.delete(key);
      else ipHits.set(key, fresh);
    }
  }
  const timestamps = (ipHits.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    ipHits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHits.set(ip, timestamps);
  return false;
}

function sendGeminiError(
  res: express.Response,
  routeLabel: string,
  err: unknown
): void {
  const errObj = err as {
    status?: number;
    statusCode?: number;
    code?: string;
    message?: string;
  };
  const status = errObj.statusCode ?? errObj.status ?? 500;
  const rawMessage = errObj.message ?? '';

  let userMessage = 'Không thể kết nối gia sư AI lúc này. Vui lòng thử lại sau giây lát.';
  if (errObj.code === 'MISSING_API_KEY') {
    userMessage = rawMessage;
  } else if (status === 503 || rawMessage.includes('UNAVAILABLE')) {
    userMessage =
      'Máy chủ AI đang tạm thời có nhiều lượt truy cập. Vui lòng bấm Thử lại sau vài giây nhé.';
  } else if (status === 429 || rawMessage.includes('RESOURCE_EXHAUSTED')) {
    userMessage =
      'Hạn mức lượt gọi AI tạm thời đạt giới hạn. Bạn vui lòng đợi khoảng một phút rồi thử lại nhé.';
  } else if (
    status === 401 ||
    status === 403 ||
    rawMessage.includes('API_KEY_INVALID') ||
    rawMessage.includes('PERMISSION_DENIED')
  ) {
    userMessage =
      'Khóa Gemini API chưa hợp lệ hoặc chưa được cấp quyền. Vui lòng báo quản trị viên kiểm tra biến môi trường GEMINI_API_KEY.';
  } else if (status === 502) {
    userMessage = rawMessage;
  }

  console.error(`[${routeLabel}] Gemini call failed:`, status, rawMessage);
  res.status(status >= 400 && status < 600 ? status : 500).json({
    error: userMessage,
  });
}

export function attachErrorMiddleware(app: express.Express): void {
  app.use(
    (
      err: { status?: number; type?: string; message?: string },
      _req: express.Request,
      res: express.Response,
      next: express.NextFunction
    ) => {
      if (res.headersSent) {
        next(err);
        return;
      }
      const status = err?.status && err.status >= 400 && err.status < 600 ? err.status : 500;
      const msg =
        err?.type === 'entity.too.large'
          ? 'Dữ liệu gửi lên vượt quá giới hạn dung lượng cho phép.'
          : status === 400
            ? 'Dữ liệu gửi lên không đúng định dạng.'
            : 'Máy chủ gặp lỗi tạm thời. Vui lòng thử lại sau giây lát.';
      console.error('[server error middleware]', status, err?.message || err);
      res.status(status).json({ error: msg });
    }
  );
}

export function createApiApp(): express.Express {
  const app = express();
  app.set('trust proxy', 1);

  const textJsonParser = express.json({ limit: '64kb' });
  const imageJsonParser = express.json({ limit: '2mb' });
  const audioJsonParser = express.json({ limit: '5mb' });
  const visionJsonParser = express.json({ limit: '5mb' });

  function registerAiPostRoute<T>(
    routePath: string,
    parser: express.RequestHandler,
    rateMessage: string,
    validator: (raw: unknown) => { ok: true; data: T } | { ok: false; error: string },
    handler: (payload: T) => Promise<unknown>
  ) {
    app.post(routePath, parser, async (req, res) => {
      const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
      if (isRateLimited(clientIp)) {
        res.status(429).json({ error: rateMessage });
        return;
      }
      const validation = validator(req.body);
      if (!validation.ok) {
        res.status(400).json({ error: validation.error });
        return;
      }
      try {
        const result = await handler(validation.data);
        res.json(result);
      } catch (err: unknown) {
        sendGeminiError(res, routePath.replace(/^\//, ''), err);
      }
    });
  }

  // Health endpoint
  app.get('/api/health', (_req, res) => {
    const hasGeminiKey = Boolean(
      process.env.GEMINI_API_KEY &&
        process.env.GEMINI_API_KEY.trim() !== '' &&
        process.env.GEMINI_API_KEY.trim() !== 'MY_GEMINI_API_KEY'
    );
    res.json({ ok: true, aiConfigured: hasGeminiKey });
  });

  registerAiPostRoute(
    '/api/roleplay/chat',
    textJsonParser,
    'Bạn đang gửi quá nhanh. Vui lòng đợi vài giây rồi tiếp tục đối thoại nhé.',
    validateRoleplayPayload,
    generateRoleplayTurn
  );

  registerAiPostRoute(
    '/api/ai/pronunciation',
    audioJsonParser,
    'Bạn đang chấm phát âm quá nhanh. Vui lòng đợi vài giây rồi thử lại nhé.',
    validatePronunciationPayload,
    evaluatePronunciation
  );

  registerAiPostRoute(
    '/api/ai/explain-text',
    textJsonParser,
    'Bạn đang tra quá nhanh. Vui lòng đợi vài giây rồi bôi đen tiếp nhé.',
    validateExplainTextPayload,
    explainSelectedText
  );

  registerAiPostRoute(
    '/api/ai/lesson-quiz',
    textJsonParser,
    'Bạn đang tạo đề quá nhanh. Vui lòng đợi vài giây nhé.',
    validateLessonQuizPayload,
    generateLessonQuiz
  );

  registerAiPostRoute(
    '/api/ai/wrong-choice',
    textJsonParser,
    'Bạn đang hỏi thầy quá nhanh. Vui lòng đợi vài giây nhé.',
    validateWrongChoicePayload,
    explainWrongChoice
  );

  registerAiPostRoute(
    '/api/ai/journal',
    textJsonParser,
    'Bạn đang nộp bài quá nhanh. Vui lòng đợi vài giây rồi gửi lại nhé.',
    validateJournalPayload,
    correctJournalEntry
  );

  registerAiPostRoute(
    '/api/ai/story',
    textJsonParser,
    'Bạn đang xin truyện quá nhanh. Vui lòng đợi vài giây nhé.',
    validateStoryPayload,
    generateLearnerStory
  );

  registerAiPostRoute(
    '/api/ai/weekly-report',
    textJsonParser,
    'Bạn đang xin báo cáo quá nhanh. Vui lòng đợi vài giây nhé.',
    validateWeeklyReportPayload,
    writeWeeklyReport
  );

  registerAiPostRoute(
    '/api/ai/tutor',
    textJsonParser,
    'Bạn đang hỏi Gia sư quá nhanh. Vui lòng đợi vài giây rồi hỏi tiếp nhé.',
    validateTutorPayload,
    generateTutorAnswer
  );

  registerAiPostRoute(
    '/api/ai/handwriting',
    imageJsonParser,
    'Bạn đang chấm nét chữ quá nhanh. Vui lòng đợi vài giây rồi thử lại nhé.',
    validateHandwritingPayload,
    evaluateHandwriting
  );

  registerAiPostRoute(
    '/api/ai/srs-sentence',
    textJsonParser,
    'Bạn đang gửi câu quá nhanh. Vui lòng đợi vài giây rồi chấm tiếp nhé.',
    validateSrsSentencePayload,
    evaluateSrsSentence
  );

  registerAiPostRoute(
    '/api/ai/mistake-coach',
    textJsonParser,
    'Bạn đang phân tích Sổ lỗi sai quá nhanh. Vui lòng đợi vài giây nhé.',
    validateMistakeCoachPayload,
    analyzeMistakeNotebook
  );

  registerAiPostRoute(
    '/api/ai/tts',
    textJsonParser,
    'Bạn đang phát âm quá nhanh. Vui lòng đợi vài giây nhé.',
    validateTtsPayload,
    synthesizeChineseSpeech
  );

  registerAiPostRoute(
    '/api/ai/live-token',
    textJsonParser,
    'Bạn đang mở phòng Đàm Đạo Live quá nhanh. Vui lòng đợi vài giây nhé.',
    validateLiveTokenPayload,
    createLiveRoleplayToken
  );

  registerAiPostRoute(
    '/api/ai/mistake-quest',
    textJsonParser,
    'Bạn đang tạo Ngoại Truyện Phá Án quá nhanh. Vui lòng đợi vài giây nhé.',
    validateMistakeQuestPayload,
    generateMistakeQuest
  );

  registerAiPostRoute(
    '/api/ai/daily-plan',
    textJsonParser,
    'Bạn đang gọi Cố Vấn Bếp Trà quá nhanh. Vui lòng đợi vài giây nhé.',
    validateDailyPlanPayload,
    generateDailyStudyPlan
  );

  registerAiPostRoute(
    '/api/ai/audio-drama',
    textJsonParser,
    'Bạn đang tạo Kịch Truyền Thanh quá nhanh. Vui lòng đợi vài giây nhé.',
    validateAudioDramaPayload,
    generateAudioDrama
  );

  registerAiPostRoute(
    '/api/ai/nuance-bridge',
    textJsonParser,
    'Bạn đang phân tích Cổ phong – Hiện đại quá nhanh. Vui lòng đợi vài giây nhé.',
    validateNuanceBridgePayload,
    analyzeNuanceBridge
  );

  registerAiPostRoute(
    '/api/ai/vision-lens',
    visionJsonParser,
    'Bạn đang gửi ảnh lên Ống Kính Trường An quá nhanh. Vui lòng đợi vài giây nhé.',
    validateVisionLensPayload,
    analyzeVisionLens
  );

  return app;
}
