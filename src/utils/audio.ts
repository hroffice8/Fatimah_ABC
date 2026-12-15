import { LearningChar, WordOption } from '../data/characters';

export type VoiceToneId = 'warm' | 'bright' | 'buddy' | 'calm';

export const VOICE_TONE_OPTIONS: {
  id: VoiceToneId;
  label: string;
  description: string;
}[] = [
  { id: 'warm', label: 'Sweet Teacher', description: 'Warm & clear' },
  { id: 'bright', label: 'Playful Bright', description: 'Upbeat & lively' },
  { id: 'buddy', label: 'Fun Buddy', description: 'Animated energy' },
  { id: 'calm', label: 'Soft & Calm', description: 'Gentle & soothing' },
];

let audioCtx: AudioContext | null = null;
let currentAudioEl: HTMLAudioElement | null = null;
let activeRequestController: AbortController | null = null;

// Client-side object URL cache of fetched WAV teacher audio
const clientAudioUrlCache = new Map<string, string>();

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

const PENTATONIC_FREQS = [
  523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51,
];

function playTone(
  freq: number,
  duration = 0.24,
  delay = 0,
  volume = 0.12,
  type: OscillatorType = 'sine'
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playTapChime(stepIndex: number) {
  const freq = PENTATONIC_FREQS[Math.abs(stepIndex) % PENTATONIC_FREQS.length];
  playTone(freq, 0.24, 0, 0.1, 'sine');
  playTone(freq * 2, 0.12, 0.01, 0.03, 'triangle');
}

export function playSuccessChime() {
  playTone(523.25, 0.18, 0, 0.12, 'sine');
  playTone(659.25, 0.18, 0.09, 0.12, 'sine');
  playTone(783.99, 0.26, 0.18, 0.14, 'triangle');
}

export function playGentleNudge() {
  playTone(330, 0.16, 0, 0.08, 'sine');
  playTone(293.66, 0.18, 0.09, 0.07, 'sine');
}

export function playLessonFanfare() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 880.0, 1046.5];
  const delays = [0, 0.1, 0.2, 0.32, 0.48, 0.62];
  notes.forEach((n, idx) => {
    playTone(
      n,
      idx === notes.length - 1 ? 0.55 : 0.22,
      delays[idx],
      0.13,
      'triangle'
    );
  });
}

export function playStickerBounceSound() {
  playTone(659.25, 0.14, 0, 0.12, 'sine');
  playTone(987.77, 0.24, 0.08, 0.13, 'sine');
}

function base64ToWavObjectUrl(base64: string, mimeType: string): string {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: mimeType || 'audio/wav' });
  return URL.createObjectURL(blob);
}

export function stopTeacherSpeech() {
  if (activeRequestController) {
    activeRequestController.abort();
    activeRequestController = null;
  }
  if (currentAudioEl) {
    currentAudioEl.pause();
    currentAudioEl.currentTime = 0;
    currentAudioEl = null;
  }
}

function playWavUrl(url: string, speed: number): Promise<void> {
  const clampedSpeed = Math.min(1.6, Math.max(0.7, speed));
  const audio = new Audio(url);
  audio.playbackRate = clampedSpeed;
  // Preserve natural vocal pitch when speeding up or slowing down
  (audio as HTMLAudioElement & { preservesPitch?: boolean }).preservesPitch =
    true;
  currentAudioEl = audio;
  return audio.play();
}

export async function speakTeacherAudio(params: {
  text: string;
  lang: 'en' | 'bn';
  mode?: 'letter' | 'word' | 'praise';
  tone?: VoiceToneId;
  speed?: number;
  soundEnabled: boolean;
  onError?: (msg: string) => void;
  onLoadingChange?: (loading: boolean) => void;
}) {
  const {
    text,
    lang,
    mode = 'word',
    tone = 'warm',
    speed = 1.1,
    soundEnabled,
    onError,
    onLoadingChange,
  } = params;
  if (!soundEnabled || !text.trim()) return;

  stopTeacherSpeech();

  const cacheKey = `${lang}:${mode}:${tone}:${text}`;
  const cachedUrl = clientAudioUrlCache.get(cacheKey);
  if (cachedUrl) {
    try {
      await playWavUrl(cachedUrl, speed);
      return;
    } catch {
      clientAudioUrlCache.delete(cacheKey);
    }
  }

  const controller = new AbortController();
  activeRequestController = controller;
  onLoadingChange?.(true);

  try {
    const response = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, lang, mode, tone }),
      signal: controller.signal,
    });

    if (!response.ok) {
      const errData = (await response.json().catch(() => ({}))) as {
        error?: string;
      };
      throw new Error(errData.error || `Voice error (${response.status})`);
    }

    const data = (await response.json()) as {
      audioBase64?: string;
      mimeType?: string;
    };

    if (!data.audioBase64) {
      throw new Error('Empty audio received from teacher voice service.');
    }

    const objectUrl = base64ToWavObjectUrl(
      data.audioBase64,
      data.mimeType || 'audio/wav'
    );
    clientAudioUrlCache.set(cacheKey, objectUrl);

    if (controller.signal.aborted) return;

    await playWavUrl(objectUrl, speed);
  } catch (err: unknown) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      return;
    }
    const message =
      err instanceof Error ? err.message : 'Unable to play teacher voice.';
    onError?.(message);
  } finally {
    if (activeRequestController === controller) {
      activeRequestController = null;
      onLoadingChange?.(false);
    }
  }
}

export function speakCharacterWord(
  item: LearningChar,
  wordOption: WordOption,
  options: {
    soundEnabled: boolean;
    speakWord: boolean;
    tone?: VoiceToneId;
    speed?: number;
    onError?: (msg: string) => void;
    onLoadingChange?: (loading: boolean) => void;
  }
) {
  const text = options.speakWord
    ? wordOption.speechText
    : item.speechLetterOnly;
  void speakTeacherAudio({
    text,
    lang: item.lang,
    mode: options.speakWord ? 'word' : 'letter',
    tone: options.tone,
    speed: options.speed,
    soundEnabled: options.soundEnabled,
    onError: options.onError,
    onLoadingChange: options.onLoadingChange,
  });
}
