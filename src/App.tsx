import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Volume2, VolumeX, AlertCircle, X } from 'lucide-react';
import {
  COLOR_PALETTES,
  ColorPalette,
  CharCategory,
  ENGLISH_LETTERS,
  LearningChar,
  NurseryLesson,
  WordOption,
  getWordOption,
} from './data/characters';
import { FreePlayStage, DocToken } from './components/FreePlayStage';
import { ColorPalettePanel } from './components/ColorPalettePanel';
import { VoiceControlPanel } from './components/VoiceControlPanel';
import { NurseryTutor } from './components/NurseryTutor';
import { StickerAlbum } from './components/StickerAlbum';
import { RewardCelebrationModal } from './components/RewardCelebrationModal';
import {
  playLessonFanfare,
  playTapChime,
  speakCharacterWord,
  speakTeacherAudio,
  stopTeacherSpeech,
  VoiceToneId,
} from './utils/audio';

type AppView = 'play' | 'tutor' | 'stickers';

interface SavedProgress {
  completedLessonIds: string[];
  unlockedStickerIds: string[];
  totalStars: number;
}

interface SavedVoicePrefs {
  speed: number;
  tone: VoiceToneId;
}

const STORAGE_KEY = 'barnomala_abc_progress_v1';
const VOICE_PREFS_KEY = 'barnomala_voice_prefs_v1';

function loadProgress(): SavedProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { completedLessonIds: [], unlockedStickerIds: [], totalStars: 0 };
    }
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    return {
      completedLessonIds: Array.isArray(parsed.completedLessonIds)
        ? parsed.completedLessonIds
        : [],
      unlockedStickerIds: Array.isArray(parsed.unlockedStickerIds)
        ? parsed.unlockedStickerIds
        : [],
      totalStars: typeof parsed.totalStars === 'number' ? parsed.totalStars : 0,
    };
  } catch {
    return { completedLessonIds: [], unlockedStickerIds: [], totalStars: 0 };
  }
}

function loadVoicePrefs(): SavedVoicePrefs {
  try {
    const raw = localStorage.getItem(VOICE_PREFS_KEY);
    if (!raw) return { speed: 1.15, tone: 'warm' };
    const parsed = JSON.parse(raw) as Partial<SavedVoicePrefs>;
    const speed =
      typeof parsed.speed === 'number' && parsed.speed >= 0.75 && parsed.speed <= 1.5
        ? parsed.speed
        : 1.15;
    const tone: VoiceToneId =
      parsed.tone === 'bright' || parsed.tone === 'buddy' || parsed.tone === 'calm'
        ? parsed.tone
        : 'warm';
    return { speed, tone };
  } catch {
    return { speed: 1.15, tone: 'warm' };
  }
}

export default function App() {
  const [view, setView] = useState<AppView>('play');
  const [activeCategory, setActiveCategory] = useState<CharCategory>('en-alpha');
  const [activeChar, setActiveChar] = useState<LearningChar>(ENGLISH_LETTERS[0]);
  const [activeWordOption, setActiveWordOption] = useState<WordOption>(
    ENGLISH_LETTERS[0].wordOptions[0]
  );
  const [tapSequence, setTapSequence] = useState<number>(0);

  const charTapCountersRef = useRef<Record<string, number>>({});

  // Dynamic Color State
  const [paletteIndex, setPaletteIndex] = useState<number>(0);
  const [autoCycle, setAutoCycle] = useState<boolean>(true);
  const [activePaletteId, setActivePaletteId] = useState<string | null>(
    COLOR_PALETTES[0].id
  );
  const [stageBg, setStageBg] = useState<string>(COLOR_PALETTES[0].bg);
  const [stageText, setStageText] = useState<string>(COLOR_PALETTES[0].text);
  const [stageAccent, setStageAccent] = useState<string>(COLOR_PALETTES[0].accent);

  // Audio, Speed, & Voice Tone State
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [speakWord, setSpeakWord] = useState<boolean>(true);
  const [initialVoice] = useState<SavedVoicePrefs>(() => loadVoicePrefs());
  const [speechSpeed, setSpeechSpeed] = useState<number>(initialVoice.speed);
  const [voiceTone, setVoiceTone] = useState<VoiceToneId>(initialVoice.tone);
  const [isVoiceLoading, setIsVoiceLoading] = useState<boolean>(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [docTokens, setDocTokens] = useState<DocToken[]>([]);

  // Persistent Nursery Progress & Rewards
  const [progress, setProgress] = useState<SavedProgress>(() => loadProgress());
  const [celebratingLesson, setCelebratingLesson] =
    useState<NurseryLesson | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(
        VOICE_PREFS_KEY,
        JSON.stringify({ speed: speechSpeed, tone: voiceTone })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [speechSpeed, voiceTone]);

  const handleAudioError = useCallback((msg: string) => {
    setAudioError(msg);
  }, []);

  const advancePaletteColor = useCallback(() => {
    if (!autoCycle) return null;
    const nextIdx = (paletteIndex + 1) % COLOR_PALETTES.length;
    const nextPalette = COLOR_PALETTES[nextIdx];
    setPaletteIndex(nextIdx);
    setActivePaletteId(nextPalette.id);
    setStageBg(nextPalette.bg);
    setStageText(nextPalette.text);
    setStageAccent(nextPalette.accent);
    return nextPalette;
  }, [autoCycle, paletteIndex]);

  const handleTriggerChar = useCallback(
    (charObj: LearningChar, skipAppend = false) => {
      let nextBg = stageBg;
      let nextText = stageText;

      if (autoCycle) {
        const nextIdx = (paletteIndex + 1) % COLOR_PALETTES.length;
        const nextPalette = COLOR_PALETTES[nextIdx];
        setPaletteIndex(nextIdx);
        setActivePaletteId(nextPalette.id);
        setStageBg(nextPalette.bg);
        setStageText(nextPalette.text);
        setStageAccent(nextPalette.accent);
        nextBg = nextPalette.bg;
        nextText = nextPalette.text;
      }

      const currentCount = charTapCountersRef.current[charObj.id] ?? 0;
      const wordOption = getWordOption(charObj, currentCount);
      charTapCountersRef.current[charObj.id] = currentCount + 1;

      setActiveChar(charObj);
      setActiveWordOption(wordOption);
      setActiveCategory(charObj.category);
      setAudioError(null);
      const nextSeq = tapSequence + 1;
      setTapSequence(nextSeq);

      if (!skipAppend) {
        setDocTokens((prev) => [
          ...prev.slice(-399),
          {
            uid: Date.now() + Math.random(),
            kind: 'char',
            charObj,
            wordOption,
            bg: nextBg,
            text: nextText,
          },
        ]);
      }

      if (soundEnabled) {
        playTapChime(nextSeq);
        speakCharacterWord(charObj, wordOption, {
          soundEnabled: true,
          speakWord,
          tone: voiceTone,
          speed: speechSpeed,
          onError: handleAudioError,
          onLoadingChange: setIsVoiceLoading,
        });
      }
    },
    [
      autoCycle,
      paletteIndex,
      stageBg,
      stageText,
      tapSequence,
      soundEnabled,
      speakWord,
      voiceTone,
      speechSpeed,
      handleAudioError,
    ]
  );

  const handleAppendSpace = useCallback(() => {
    setDocTokens((prev) => [
      ...prev.slice(-399),
      { uid: Date.now() + Math.random(), kind: 'space' },
    ]);
    if (soundEnabled) {
      playTapChime(tapSequence + 1);
    }
  }, [soundEnabled, tapSequence]);

  const handleAppendNewline = useCallback(() => {
    setDocTokens((prev) => [
      ...prev.slice(-399),
      { uid: Date.now() + Math.random(), kind: 'newline' },
    ]);
    if (soundEnabled) {
      playTapChime(tapSequence + 2);
    }
  }, [soundEnabled, tapSequence]);

  const handleBackspace = useCallback(() => {
    setDocTokens((prev) => prev.slice(0, -1));
  }, []);

  const handleReadDocAloud = useCallback(() => {
    const text = docTokens
      .map((t) => {
        if (t.kind === 'space') return ' ';
        if (t.kind === 'newline') return '. ';
        return t.charObj?.char || '';
      })
      .join('')
      .trim()
      .slice(0, 220);

    if (!text) return;
    const hasBengali = /[\u0980-\u09FF]/.test(text);
    void speakTeacherAudio({
      text,
      lang: hasBengali ? 'bn' : 'en',
      mode: 'word',
      tone: voiceTone,
      speed: speechSpeed,
      soundEnabled,
      onError: handleAudioError,
      onLoadingChange: setIsVoiceLoading,
    });
  }, [docTokens, voiceTone, speechSpeed, soundEnabled, handleAudioError]);

  const handleTestVoice = useCallback(
    (overrideTone?: VoiceToneId, overrideSpeed?: number) => {
      const toneToUse = overrideTone ?? voiceTone;
      const speedToUse = overrideSpeed ?? speechSpeed;
      void speakTeacherAudio({
        text: activeWordOption.speechText,
        lang: activeChar.lang,
        mode: 'word',
        tone: toneToUse,
        speed: speedToUse,
        soundEnabled,
        onError: handleAudioError,
        onLoadingChange: setIsVoiceLoading,
      });
    },
    [voiceTone, speechSpeed, activeChar, activeWordOption, soundEnabled, handleAudioError]
  );

  const handleSelectPalette = (palette: ColorPalette) => {
    const idx = COLOR_PALETTES.findIndex((p) => p.id === palette.id);
    if (idx !== -1) setPaletteIndex(idx);
    setActivePaletteId(palette.id);
    setStageBg(palette.bg);
    setStageText(palette.text);
    setStageAccent(palette.accent);
  };

  const handleManualBgChange = (color: string) => {
    setAutoCycle(false);
    setActivePaletteId(null);
    setStageBg(color);
  };

  const handleManualTextChange = (color: string) => {
    setAutoCycle(false);
    setActivePaletteId(null);
    setStageText(color);
    setStageAccent(color);
  };

  const handleSurpriseColor = () => {
    const nextIdx = (paletteIndex + 1) % COLOR_PALETTES.length;
    handleSelectPalette(COLOR_PALETTES[nextIdx]);
  };

  const handleResetColor = () => {
    setAutoCycle(true);
    handleSelectPalette(COLOR_PALETTES[0]);
  };

  const handleLessonComplete = (lesson: NurseryLesson) => {
    if (soundEnabled) {
      playLessonFanfare();
    }
    setProgress((prev) => {
      const alreadyDone = prev.completedLessonIds.includes(lesson.id);
      const nextLessons = alreadyDone
        ? prev.completedLessonIds
        : [...prev.completedLessonIds, lesson.id];
      const nextStickers = prev.unlockedStickerIds.includes(lesson.stickerId)
        ? prev.unlockedStickerIds
        : [...prev.unlockedStickerIds, lesson.stickerId];
      return {
        completedLessonIds: nextLessons,
        unlockedStickerIds: nextStickers,
        totalStars: prev.totalStars + lesson.starsReward,
      };
    });
    setCelebratingLesson(lesson);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900 flex flex-col">
      {/* Clean Three-Zone Top Bar */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-30">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setView('play')}
            className="text-lg sm:text-xl font-bold tracking-tight text-stone-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Barnomala &amp; ABC
          </button>

          <nav
            aria-label="Primary Navigation"
            className="flex items-center gap-5 sm:gap-7"
          >
            <button
              type="button"
              onClick={() => setView('play')}
              className={`py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                view === 'play'
                  ? 'border-stone-900 text-stone-900'
                  : 'border-transparent text-stone-600 hover:text-stone-900'
              }`}
            >
              Color Keyboard
            </button>
            <button
              type="button"
              onClick={() => setView('tutor')}
              className={`py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                view === 'tutor'
                  ? 'border-stone-900 text-stone-900'
                  : 'border-transparent text-stone-600 hover:text-stone-900'
              }`}
            >
              Nursery Tutor
            </button>
            <button
              type="button"
              onClick={() => setView('stickers')}
              className={`py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                view === 'stickers'
                  ? 'border-stone-900 text-stone-900'
                  : 'border-transparent text-stone-600 hover:text-stone-900'
              }`}
            >
              Sticker Book ({progress.unlockedStickerIds.length})
            </button>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => {
                setSoundEnabled((prev) => {
                  const next = !prev;
                  if (!next) stopTeacherSpeech();
                  return next;
                });
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                soundEnabled
                  ? 'bg-stone-900 text-white hover:bg-stone-800'
                  : 'bg-stone-200 text-stone-700 hover:bg-stone-300'
              }`}
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Sound On
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                  Muted
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Studio Workspace */}
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 py-5 sm:py-6 flex flex-col gap-4">
        {audioError && (
          <div
            role="alert"
            className="bg-rose-50 border border-rose-200 text-rose-900 rounded-xl px-4 py-2.5 text-xs sm:text-sm flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" aria-hidden="true" />
              <span>{audioError}</span>
            </div>
            <button
              type="button"
              onClick={() => setAudioError(null)}
              aria-label="Dismiss audio error"
              className="p-1 rounded-md hover:bg-rose-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {view === 'stickers' ? (
          <StickerAlbum
            unlockedStickerIds={progress.unlockedStickerIds}
            totalStars={progress.totalStars}
            completedCount={progress.completedLessonIds.length}
            soundEnabled={soundEnabled}
            voiceTone={voiceTone}
            speechSpeed={speechSpeed}
            onGoToTutor={() => setView('tutor')}
            onAudioError={handleAudioError}
          />
        ) : (
          <div className="flex flex-col lg:flex-row items-start gap-6">
            {/* Compact Top Color Palette Strip on Mobile & Tablet */}
            <div className="w-full lg:hidden bg-white border border-stone-200 rounded-2xl p-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
                {COLOR_PALETTES.slice(0, 8).map((p) => (
                  <button
                    key={`top-${p.id}`}
                    type="button"
                    onClick={() => handleSelectPalette(p)}
                    aria-label={`Color theme ${p.name}`}
                    className={`w-8 h-8 rounded-lg border shrink-0 flex items-center justify-center text-xs font-bold cursor-pointer ${
                      activePaletteId === p.id
                        ? 'ring-2 ring-stone-900 ring-offset-1 border-stone-900'
                        : 'border-stone-200'
                    }`}
                    style={{ backgroundColor: p.bg, color: p.text }}
                  >
                    অ
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setAutoCycle((a) => !a)}
                className="px-2.5 py-1.5 rounded-lg bg-stone-100 text-xs font-semibold text-stone-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {autoCycle ? 'Auto: On' : 'Manual'}
              </button>
            </div>

            {/* Primary Stage Column */}
            <div className="w-full flex-1 min-w-0">
              {view === 'play' ? (
                <FreePlayStage
                  activeCategory={activeCategory}
                  onCategoryChange={(cat) => setActiveCategory(cat)}
                  activeChar={activeChar}
                  activeWordOption={activeWordOption}
                  tapSequence={tapSequence}
                  stageBg={stageBg}
                  stageText={stageText}
                  speakWord={speakWord}
                  isVoiceLoading={isVoiceLoading}
                  onToggleSpeakWord={() => setSpeakWord((w) => !w)}
                  docTokens={docTokens}
                  onAppendSpace={handleAppendSpace}
                  onAppendNewline={handleAppendNewline}
                  onBackspace={handleBackspace}
                  onClearDoc={() => setDocTokens([])}
                  onReadDocAloud={handleReadDocAloud}
                  onTriggerChar={handleTriggerChar}
                  onReplayCurrent={() => {
                    if (soundEnabled) {
                      playTapChime(tapSequence);
                      speakCharacterWord(activeChar, activeWordOption, {
                        soundEnabled: true,
                        speakWord,
                        tone: voiceTone,
                        speed: speechSpeed,
                        onError: handleAudioError,
                        onLoadingChange: setIsVoiceLoading,
                      });
                    }
                  }}
                />
              ) : (
                <NurseryTutor
                  completedLessonIds={progress.completedLessonIds}
                  stageBg={stageBg}
                  stageText={stageText}
                  stageAccent={stageAccent}
                  soundEnabled={soundEnabled}
                  voiceTone={voiceTone}
                  speechSpeed={speechSpeed}
                  onAdvanceColor={() => {
                    advancePaletteColor();
                  }}
                  onLessonComplete={handleLessonComplete}
                  onAudioError={handleAudioError}
                />
              )}
            </div>

            {/* Right Side Studio Panels (Voice Speed & Tone + Color Palette) */}
            <div className="w-full lg:w-80 shrink-0 flex flex-col gap-5">
              <VoiceControlPanel
                speechSpeed={speechSpeed}
                voiceTone={voiceTone}
                soundEnabled={soundEnabled}
                onSpeedChange={(newSpeed) => setSpeechSpeed(newSpeed)}
                onToneChange={(newTone) => {
                  setVoiceTone(newTone);
                  if (soundEnabled) {
                    handleTestVoice(newTone, speechSpeed);
                  }
                }}
                onTestVoice={() => handleTestVoice()}
              />

              <ColorPalettePanel
                currentBg={stageBg}
                currentText={stageText}
                autoCycle={autoCycle}
                activePaletteId={activePaletteId}
                onToggleAutoCycle={() => setAutoCycle((a) => !a)}
                onSelectPalette={handleSelectPalette}
                onManualBgChange={handleManualBgChange}
                onManualTextChange={handleManualTextChange}
                onSurpriseColor={handleSurpriseColor}
                onResetColor={handleResetColor}
              />
            </div>
          </div>
        )}
      </main>

      <RewardCelebrationModal
        lesson={celebratingLesson}
        onClose={() => setCelebratingLesson(null)}
        onOpenStickerBook={() => {
          setCelebratingLesson(null);
          setView('stickers');
        }}
      />
    </div>
  );
}
