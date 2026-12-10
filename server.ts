import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  generateRoleplayTurn,
  validateRoleplayPayload,
} from './server/geminiRoleplay.ts';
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
} from './server/geminiLearningAi.ts';
import { synthesizeChineseSpeech, validateTtsPayload } from './server/geminiTts.ts';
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
} from './server/geminiAdvancedAi.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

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
      'Hạn mức lượt gọi AI tạm thời đạt giới hạn. Bạn có thể đợi một lát hoặc nâng cấp khóa API trong mục Settings > Secrets.';
  } else if (
    status === 401 ||
    status === 403 ||
    rawMessage.includes('API_KEY_INVALID') ||
    rawMessage.includes('PERMISSION_DENIED')
  ) {
    userMessage =
      'Khóa Gemini API chưa hợp lệ hoặc chưa được cấp quyền. Hãy kiểm tra lại trong mục Settings > Secrets.';
  } else if (status === 502) {
    userMessage = rawMessage;
  }

  console.error(`[${routeLabel}] Gemini call failed:`, status, rawMessage);
  res.status(status >= 400 && status < 600 ? status : 500).json({
    error: userMessage,
  });
}

async function startServer() {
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

  // Server-side Gemini AI Roleplay endpoint
  app.post('/api/roleplay/chat', textJsonParser, async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Bạn đang gửi quá nhanh. Vui lòng đợi vài giây rồi tiếp tục đối thoại nhé.',
      });
      return;
    }

    const validation = validateRoleplayPayload(req.body);
    if (!validation.ok) {
      res.status(400).json({ error: validation.error });
      return;
    }

    try {
      const result = await generateRoleplayTurn(validation.data);
      res.json(result);
    } catch (err: unknown) {
      sendGeminiError(res, 'api/roleplay/chat', err);
    }
  });

  // Server-side Gemini AI Pronunciation & Tone Grading endpoint (supports recorded audio or spoken transcript)
  app.post('/api/ai/pronunciation', audioJsonParser, async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Bạn đang chấm phát âm quá nhanh. Vui lòng đợi vài giây rồi thử lại nhé.',
      });
      return;
    }

    const validation = validatePronunciationPayload(req.body);
    if (!validation.ok) {
      res.status(400).json({ error: validation.error });
      return;
    }

    try {
      const result = await evaluatePronunciation(validation.data);
      res.json(result);
    } catch (err: unknown) {
      sendGeminiError(res, 'api/ai/pronunciation', err);
    }
  });

  // Server-side Gemini AI Grammar & Writing Tutor endpoint
  app.post('/api/ai/tutor', textJsonParser, async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Bạn đang hỏi Gia sư quá nhanh. Vui lòng đợi vài giây rồi hỏi tiếp nhé.',
      });
      return;
    }

    const validation = validateTutorPayload(req.body);
    if (!validation.ok) {
      res.status(400).json({ error: validation.error });
      return;
    }

    try {
      const result = await generateTutorAnswer(validation.data);
      res.json(result);
    } catch (err: unknown) {
      sendGeminiError(res, 'api/ai/tutor', err);
    }
  });

  // Server-side Gemini Vision AI Handwriting Grader endpoint (Mễ Tự Cách canvas snapshot)
  app.post('/api/ai/handwriting', imageJsonParser, async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Bạn đang chấm nét chữ quá nhanh. Vui lòng đợi vài giây rồi thử lại nhé.',
      });
      return;
    }

    const validation = validateHandwritingPayload(req.body);
    if (!validation.ok) {
      res.status(400).json({ error: validation.error });
      return;
    }

    try {
      const result = await evaluateHandwriting(validation.data);
      res.json(result);
    } catch (err: unknown) {
      sendGeminiError(res, 'api/ai/handwriting', err);
    }
  });

  // Server-side Gemini AI SRS Sentence Grader endpoint
  app.post('/api/ai/srs-sentence', textJsonParser, async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Bạn đang gửi câu quá nhanh. Vui lòng đợi vài giây rồi chấm tiếp nhé.',
      });
      return;
    }

    const validation = validateSrsSentencePayload(req.body);
    if (!validation.ok) {
      res.status(400).json({ error: validation.error });
      return;
    }

    try {
      const result = await evaluateSrsSentence(validation.data);
      res.json(result);
    } catch (err: unknown) {
      sendGeminiError(res, 'api/ai/srs-sentence', err);
    }
  });

  // Server-side Gemini AI Mistake Notebook Analyzer & Remedial Mini-Quiz endpoint
  app.post('/api/ai/mistake-coach', textJsonParser, async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Bạn đang phân tích Sổ lỗi sai quá nhanh. Vui lòng đợi vài giây nhé.',
      });
      return;
    }

    const validation = validateMistakeCoachPayload(req.body);
    if (!validation.ok) {
      res.status(400).json({ error: validation.error });
      return;
    }

    try {
      const result = await analyzeMistakeNotebook(validation.data);
      res.json(result);
    } catch (err: unknown) {
      sendGeminiError(res, 'api/ai/mistake-coach', err);
    }
  });

  // Server-side Gemini TTS (gemini-3.8-flash-lite-tts on v1beta with LRU audio cache)
  app.post('/api/ai/tts', textJsonParser, async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Bạn đang phát âm quá nhanh. Vui lòng đợi vài giây nhé.',
      });
      return;
    }

    const validation = validateTtsPayload(req.body);
    if (!validation.ok) {
      res.status(400).json({ error: validation.error });
      return;
    }

    try {
      const result = await synthesizeChineseSpeech(validation.data);
      res.json(result);
    } catch (err: unknown) {
      sendGeminiError(res, 'api/ai/tts', err);
    }
  });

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

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const publicDir = path.resolve(__dirname, 'public');
    const indexHtmlPath = path.resolve(distDir, 'index.html');
    app.use(express.static(distDir, { index: false }));
    app.use(
      express.static(publicDir, {
        index: false,
        maxAge: '7d',
      })
    );
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'API route not found.' });
        return;
      }
      if (req.path.startsWith('/assets/')) {
        res.status(404).end();
        return;
      }
      if (fs.existsSync(indexHtmlPath)) {
        res.sendFile(indexHtmlPath);
        return;
      }
      next();
    });
  }

  // Global Express error middleware (handles malformed JSON, payload-too-large, etc. cleanly)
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

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Trường An Phong Hoa Lục full-stack server running on http://0.0.0.0:${PORT}`);
  });
}

process.on('unhandledRejection', (reason) => {
  console.error('[server unhandledRejection]', reason);
});

process.on('uncaughtException', (err) => {
  console.error('[server uncaughtException]', err);
});

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
