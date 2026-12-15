import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Volume2,
  Lightbulb,
  Star,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import {
  ALL_CHARACTERS,
  LearningChar,
  NURSERY_LESSONS,
  NurseryLesson,
  getWordOption,
} from '../data/characters';
import { CharacterVisual } from './CharacterVisual';
import {
  playGentleNudge,
  playSuccessChime,
  speakCharacterWord,
  VoiceToneId,
} from '../utils/audio';

interface NurseryTutorProps {
  completedLessonIds: string[];
  stageBg: string;
  stageText: string;
  stageAccent: string;
  soundEnabled: boolean;
  voiceTone: VoiceToneId;
  speechSpeed: number;
  onAdvanceColor: () => void;
  onLessonComplete: (lesson: NurseryLesson) => void;
  onAudioError: (msg: string) => void;
}

const TUTOR_OWL_IMG = '/src/assets/images/nursery_tutor_owl_1797251917816.jpg';

export const NurseryTutor: React.FC<NurseryTutorProps> = ({
  completedLessonIds,
  stageBg,
  stageText,
  stageAccent,
  soundEnabled,
  voiceTone,
  speechSpeed,
  onAdvanceColor,
  onLessonComplete,
  onAudioError,
}) => {
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    NURSERY_LESSONS[0].id
  );
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [roundVariant, setRoundVariant] = useState<number>(0);
  const [showHint, setShowHint] = useState<boolean>(true);
  const [nudgeMessage, setNudgeMessage] = useState<string | null>(null);
  const [celebrateBurst, setCelebrateBurst] = useState<number>(0);
  const [isVoiceLoading, setIsVoiceLoading] = useState<boolean>(false);

  const activeLesson = useMemo(
    () =>
      NURSERY_LESSONS.find((l) => l.id === selectedLessonId) ||
      NURSERY_LESSONS[0],
    [selectedLessonId]
  );

  const lessonChars = useMemo(
    () =>
      activeLesson.charIds
        .map((id) => ALL_CHARACTERS.find((c) => c.id === id))
        .filter((c): c is LearningChar => Boolean(c)),
    [activeLesson]
  );

  const targetChar = lessonChars[stepIndex] || lessonChars[0];
  const targetWordOption = targetChar
    ? getWordOption(targetChar, roundVariant)
    : null;

  useEffect(() => {
    if (!targetChar || !targetWordOption) return;
    setNudgeMessage(null);
    const timer = window.setTimeout(() => {
      speakCharacterWord(targetChar, targetWordOption, {
        soundEnabled,
        speakWord: true,
        tone: voiceTone,
        speed: speechSpeed,
        onError: onAudioError,
        onLoadingChange: setIsVoiceLoading,
      });
    }, 180);
    return () => window.clearTimeout(timer);
  }, [targetChar, targetWordOption, stepIndex, selectedLessonId, soundEnabled, voiceTone, speechSpeed, onAudioError]);

  const handleSelectLesson = (lesson: NurseryLesson) => {
    setSelectedLessonId(lesson.id);
    setStepIndex(0);
    setRoundVariant((v) => v + 1);
    setNudgeMessage(null);
  };

  const handleAttempt = (chosen: LearningChar) => {
    if (!targetChar || !targetWordOption) return;

    if (chosen.id === targetChar.id) {
      onAdvanceColor();
      setNudgeMessage(null);
      setCelebrateBurst((c) => c + 1);
      if (soundEnabled) {
        playSuccessChime();
      }

      if (stepIndex + 1 >= lessonChars.length) {
        window.setTimeout(() => {
          onLessonComplete(activeLesson);
          setStepIndex(0);
          setRoundVariant((v) => v + 1);
        }, 420);
      } else {
        window.setTimeout(() => {
          setStepIndex((prev) => prev + 1);
        }, 420);
      }
    } else {
      if (soundEnabled) {
        playGentleNudge();
      }
      setNudgeMessage(
        activeLesson.lang === 'bn'
          ? `প্রায় হয়ে গেছে! "${targetChar.char}" খুঁজে ট্যাপ করো`
          : `Almost! Let's tap "${targetChar.char}"`
      );
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const targetEl = e.target as HTMLElement | null;
      if (
        targetEl &&
        (targetEl.tagName === 'INPUT' || targetEl.tagName === 'TEXTAREA')
      ) {
        return;
      }
      if (e.key.length !== 1 || !targetChar) return;

      const lower = e.key.toLowerCase();
      const matchedInLesson = lessonChars.find(
        (c) => c.char === e.key || c.keyboardKey.toLowerCase() === lower
      );
      if (matchedInLesson) {
        e.preventDefault();
        handleAttempt(matchedInLesson);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!targetChar || !targetWordOption) return null;

  return (
    <div className="flex flex-col gap-5">
      {/* Lesson Picker Strip */}
      <section
        aria-label="Nursery Lessons"
        className="bg-white border border-stone-200 rounded-2xl p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
          <div>
            <h2 className="text-base font-semibold text-stone-900">
              Nursery Tutor Lessons
            </h2>
            <p className="text-xs text-stone-500">
              Pick a starter lesson · Complete all letters to unlock a cute animal sticker
            </p>
          </div>
          <span className="text-xs font-medium text-stone-600 tabular-nums">
            {completedLessonIds.length} / {NURSERY_LESSONS.length} Completed
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2.5">
          {NURSERY_LESSONS.map((lesson) => {
            const isActive = lesson.id === activeLesson.id;
            const isDone = completedLessonIds.includes(lesson.id);
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => handleSelectLesson(lesson)}
                className={`text-left rounded-xl border p-3 transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                  isActive
                    ? 'border-stone-900 bg-stone-900 text-white shadow-xs'
                    : 'border-stone-200 bg-stone-50/70 hover:bg-stone-100 text-stone-900'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className={isActive ? 'text-stone-300' : 'text-stone-500'}>
                    {lesson.levelLabel} · {lesson.charIds.length} steps
                  </span>
                  {isDone && (
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-amber-300' : 'text-emerald-600'
                      }`}
                      aria-label="Lesson completed"
                    />
                  )}
                </div>
                <p
                  className={`text-sm font-semibold leading-snug ${
                    lesson.lang === 'bn' ? 'font-bengali' : 'font-display'
                  }`}
                >
                  {lesson.title}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Tutor Interactive Stage */}
      <section
        aria-label="Guided Tutor Stage"
        className="relative rounded-3xl border border-stone-200/80 overflow-hidden transition-colors duration-300 p-5 sm:p-8 flex flex-col gap-6"
        style={{ backgroundColor: stageBg, color: stageText }}
      >
        <AnimatePresence>
          {celebrateBurst > 0 && (
            <motion.div
              key={celebrateBurst}
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.75 }}
              className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
            >
              {[0, 1, 2, 3, 4, 5].map((idx) => {
                const angle = (idx * 60 * Math.PI) / 180;
                return (
                  <motion.div
                    key={idx}
                    initial={{ x: 0, y: 0, scale: 0.5, opacity: 1 }}
                    animate={{
                      x: Math.cos(angle) * 110,
                      y: Math.sin(angle) * 90,
                      scale: 1.2,
                      opacity: 0,
                    }}
                    transition={{ duration: 0.65, ease: 'easeOut' }}
                    className="absolute"
                  >
                    <Star
                      className="w-7 h-7 fill-current"
                      style={{ color: stageAccent }}
                    />
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Top Progress & Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold tabular-nums opacity-85">
              Step {stepIndex + 1} of {lessonChars.length}
            </span>
            <div className="flex items-center gap-1">
              {lessonChars.map((c, idx) => (
                <span
                  key={c.id}
                  className="h-2 rounded-full transition-all duration-200"
                  style={{
                    width: idx === stepIndex ? '20px' : '8px',
                    backgroundColor:
                      idx < stepIndex
                        ? stageAccent
                        : idx === stepIndex
                        ? stageText
                        : `${stageText}33`,
                  }}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer"
              style={{
                borderColor: `${stageText}33`,
                backgroundColor: showHint ? `${stageText}18` : 'transparent',
                color: stageText,
              }}
            >
              <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
              {showHint ? 'Hint: On' : 'Hint: Off'}
            </button>

            <button
              type="button"
              onClick={() => {
                setStepIndex(0);
                setRoundVariant((v) => v + 1);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer"
              style={{ borderColor: `${stageText}33`, color: stageText }}
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Restart
            </button>
          </div>
        </div>

        {/* Owl Tutor Prompt + Target Character Preview */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-5 flex items-center gap-4">
            <div
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 shrink-0 bg-[#FAF7F2] shadow-xs"
              style={{ borderColor: `${stageText}33` }}
            >
              <img
                src={TUTOR_OWL_IMG}
                alt="Friendly Baby Owl Nursery Tutor"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-xs font-semibold opacity-75">Owl Tutor says</p>
              <h3
                className={`text-lg sm:text-xl font-bold leading-snug ${
                  targetChar.lang === 'bn' ? 'font-bengali' : 'font-display'
                }`}
              >
                {targetChar.lang === 'bn'
                  ? `চলো খুঁজি "${targetChar.char}" (${targetWordOption.word})`
                  : `Find "${targetChar.char}" for ${targetWordOption.word}!`}
              </h3>
              {nudgeMessage && (
                <p className="text-xs font-semibold opacity-90">{nudgeMessage}</p>
              )}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    speakCharacterWord(targetChar, targetWordOption, {
                      soundEnabled: true,
                      speakWord: true,
                      tone: voiceTone,
                      speed: speechSpeed,
                      onError: onAudioError,
                      onLoadingChange: setIsVoiceLoading,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-transform active:scale-95"
                  style={{ backgroundColor: stageText, color: stageBg }}
                >
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  {isVoiceLoading ? 'Speaking...' : 'Listen'}
                </button>
              </div>
            </div>
          </div>

          <div
            className="md:col-span-7 flex flex-col sm:flex-row items-center justify-center gap-5 rounded-2xl p-4 sm:p-5 border"
            style={{
              borderColor: `${stageText}22`,
              backgroundColor: `${stageText}0A`,
            }}
          >
            <motion.div
              key={targetChar.id}
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              className={`text-6xl sm:text-7xl font-extrabold leading-none select-none ${
                targetChar.lang === 'bn' ? 'font-bengali' : 'font-display'
              }`}
            >
              {targetChar.char}
            </motion.div>
            <CharacterVisual
              item={targetChar}
              wordOption={targetWordOption}
              textColor={stageText}
            />
          </div>
        </div>

        {/* Interactive Choice Tiles */}
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between text-xs opacity-75">
            <span>Tap the matching tile below (or press its key)</span>
            <span className="inline-flex items-center gap-1">
              Next reward: {activeLesson.starsReward} stars{' '}
              <ArrowRight className="w-3 h-3" />
            </span>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-8 gap-2.5">
            {lessonChars.map((item) => {
              const isTarget = item.id === targetChar.id;
              const tileWord = getWordOption(item, roundVariant);
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => handleAttempt(item)}
                  animate={
                    showHint && isTarget
                      ? { scale: [1, 1.05, 1] }
                      : { scale: 1 }
                  }
                  transition={
                    showHint && isTarget
                      ? { duration: 1.4, repeat: Infinity, ease: 'easeInOut' }
                      : { duration: 0.15 }
                  }
                  className={`min-h-[64px] rounded-2xl border-2 flex flex-col items-center justify-center gap-0.5 font-bold cursor-pointer transition-transform active:scale-95 ${
                    item.lang === 'bn' ? 'font-bengali' : 'font-display'
                  }`}
                  style={{
                    backgroundColor:
                      showHint && isTarget ? stageText : `${stageText}12`,
                    color: showHint && isTarget ? stageBg : stageText,
                    borderColor:
                      showHint && isTarget ? stageText : `${stageText}35`,
                  }}
                >
                  <span className="text-2xl sm:text-3xl leading-none">
                    {item.char}
                  </span>
                  <span className="text-[10px] opacity-70 px-1 truncate max-w-full">
                    {tileWord.word}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
