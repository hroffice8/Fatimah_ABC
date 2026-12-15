import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const MAX_CACHE_ENTRIES = 600;

export type VoiceToneId = 'warm' | 'bright' | 'buddy' | 'calm';

const VOICE_TONE_CONFIG: Record<
  VoiceToneId,
  { voiceName: string; enStyle: string; bnStyle: string }
> = {
  warm: {
    voiceName: 'Kore',
    enStyle:
      'Warm, smiling, affectionate kindergarten teacher speaking at a crisp, natural, lively conversational pace to a toddler.',
    bnStyle:
      'Warm, loving Bengali nursery teacher with natural pronunciation speaking at a clear, lively, friendly pace to a child.',
  },
  bright: {
    voiceName: 'Zephyr',
    enStyle:
      'Upbeat, sparkling, energetic preschool teacher speaking crisply and cheerfully with bright enthusiasm.',
    bnStyle:
      'Joyful, bright, expressive Bengali teacher speaking clearly and energetically with cheerful rhythm.',
  },
  buddy: {
    voiceName: 'Puck',
    enStyle:
      'Playful, animated, friendly storybook buddy speaking briskly with fun kid-friendly energy.',
    bnStyle:
      'Playful, cheerful, animated Bengali storybook friend speaking briskly and clearly with happy energy.',
  },
  calm: {
    voiceName: 'Charon',
    enStyle:
      'Gentle, reassuring, warm-hearted teacher speaking smoothly and clearly at an unhurried, soothing pace.',
    bnStyle:
      'Calm, soothing, kind Bengali teacher speaking smoothly and warmly with natural intonation.',
  },
};

let ttsAiClient: GoogleGenAI | null = null;

function getTtsClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  if (!ttsAiClient) {
    ttsAiClient = new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return ttsAiClient;
}

const ttsCache = new Map<string, string>();
const inFlightRequests = new Map<string, Promise<string>>();

function setCachedAudio(key: string, base64Wav: string) {
  if (ttsCache.has(key)) {
    ttsCache.delete(key);
  } else if (ttsCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = ttsCache.keys().next().value;
    if (oldestKey) {
      ttsCache.delete(oldestKey);
    }
  }
  ttsCache.set(key, base64Wav);
}

async function generateTeacherSpeech(
  client: GoogleGenAI,
  text: string,
  lang: 'en' | 'bn',
  mode: string,
  tone: VoiceToneId
): Promise<string> {
  const toneConfig = VOICE_TONE_CONFIG[tone] || VOICE_TONE_CONFIG.warm;
  const baseStyle = lang === 'bn' ? toneConfig.bnStyle : toneConfig.enStyle;
  const style =
    mode === 'praise'
      ? `${baseStyle} Sound extra celebratory and proud!`
      : baseStyle;

  const attempt = async () => {
    const response = await client.models.generateContent({
      model: 'gemini-3.8-flash-lite-tts',
      contents: [
        {
          role: 'user',
          parts: [
            {
              text,
              speechMetadata: {
                style,
              },
            },
          ],
        },
      ],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: toneConfig.voiceName },
          },
        },
      },
    });

    const base64Audio =
      response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      throw new Error('Speech synthesis returned empty audio data.');
    }
    return base64Audio;
  };

  try {
    return await attempt();
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.includes('429') || msg.includes('503') || msg.includes('UNAVAILABLE')) {
      await new Promise((resolve) => setTimeout(resolve, 450));
      return await attempt();
    }
    throw err;
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.post('/api/tts', async (req, res) => {
    const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    const lang: 'en' | 'bn' = req.body?.lang === 'bn' ? 'bn' : 'en';
    const mode = typeof req.body?.mode === 'string' ? req.body.mode : 'word';
    const rawTone = typeof req.body?.tone === 'string' ? req.body.tone : 'warm';
    const tone: VoiceToneId =
      rawTone === 'bright' || rawTone === 'buddy' || rawTone === 'calm'
        ? rawTone
        : 'warm';

    if (!rawText || rawText.length > 240) {
      res.status(400).json({ error: 'Invalid text for speech synthesis.' });
      return;
    }

    const client = getTtsClient();
    if (!client) {
      res.status(503).json({
        error: 'Teacher voice requires GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const cacheKey = `${lang}:${mode}:${tone}:${rawText}`;
    const cached = ttsCache.get(cacheKey);
    if (cached) {
      setCachedAudio(cacheKey, cached);
      res.json({ audioBase64: cached, mimeType: 'audio/wav', cached: true });
      return;
    }

    try {
      let pending = inFlightRequests.get(cacheKey);
      if (!pending) {
        pending = generateTeacherSpeech(client, rawText, lang, mode, tone);
        inFlightRequests.set(cacheKey, pending);
      }

      const audioBase64 = await pending;
      inFlightRequests.delete(cacheKey);
      setCachedAudio(cacheKey, audioBase64);

      res.json({ audioBase64, mimeType: 'audio/wav', cached: false });
    } catch (err: unknown) {
      inFlightRequests.delete(cacheKey);
      const message =
        err instanceof Error ? err.message : 'Failed to generate teacher voice.';
      const status =
        message.includes('403') || message.includes('PERMISSION_DENIED')
          ? 403
          : message.includes('429') || message.includes('RESOURCE_EXHAUSTED')
          ? 429
          : 500;
      res.status(status).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
