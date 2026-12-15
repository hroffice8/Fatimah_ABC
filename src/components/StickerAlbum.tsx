import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, Lock, Award, Sparkles } from 'lucide-react';
import { NURSERY_LESSONS, REWARD_STICKERS, RewardSticker } from '../data/characters';
import { playStickerBounceSound, speakTeacherAudio, VoiceToneId } from '../utils/audio';

interface StickerAlbumProps {
  unlockedStickerIds: string[];
  totalStars: number;
  completedCount: number;
  soundEnabled: boolean;
  voiceTone: VoiceToneId;
  speechSpeed: number;
  onGoToTutor: () => void;
  onAudioError: (msg: string) => void;
}

export const StickerAlbum: React.FC<StickerAlbumProps> = ({
  unlockedStickerIds,
  totalStars,
  completedCount,
  soundEnabled,
  voiceTone,
  speechSpeed,
  onGoToTutor,
  onAudioError,
}) => {
  const [bouncingId, setBouncingId] = useState<string | null>(null);
  const [activeCheer, setActiveCheer] = useState<string | null>(null);

  const handleTapSticker = (sticker: RewardSticker, unlocked: boolean) => {
    if (!unlocked) return;
    setBouncingId(sticker.id);
    setActiveCheer(sticker.cheerLine);
    if (soundEnabled) {
      playStickerBounceSound();
      const isBengali = /[\u0980-\u09FF]/.test(sticker.cheerLine);
      void speakTeacherAudio({
        text: sticker.cheerLine,
        lang: isBengali ? 'bn' : 'en',
        mode: 'praise',
        tone: voiceTone,
        speed: speechSpeed,
        soundEnabled: true,
        onError: onAudioError,
      });
    }
    window.setTimeout(() => setBouncingId(null), 650);
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Album Summary Header */}
      <section className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-bold text-stone-900">
            My Sticker Garden
          </h2>
          <p className="text-sm text-stone-600">
            Tap any unlocked sticker to hear it cheer · Complete Nursery Tutor lessons to collect all {REWARD_STICKERS.length} friends
          </p>
        </div>

        <div className="flex items-center gap-6 shrink-0 text-sm font-semibold text-stone-800 tabular-nums">
          <div className="flex items-center gap-1.5">
            <Star className="w-5 h-5 fill-amber-400 text-amber-500" aria-hidden="true" />
            <span>{totalStars} Stars</span>
          </div>
          <span className="text-stone-300" aria-hidden="true">·</span>
          <div>
            <span>{unlockedStickerIds.length} / {REWARD_STICKERS.length} Stickers</span>
          </div>
          <span className="text-stone-300" aria-hidden="true">·</span>
          <div>
            <span>{completedCount} Lessons</span>
          </div>
        </div>
      </section>

      {activeCheer && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm font-medium text-amber-950 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-600 shrink-0" aria-hidden="true" />
          <span>{activeCheer}</span>
        </div>
      )}

      {/* Stickers Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {REWARD_STICKERS.map((sticker) => {
          const unlocked = unlockedStickerIds.includes(sticker.id);
          const isBouncing = bouncingId === sticker.id;
          const sourceLesson = NURSERY_LESSONS.find((l) => l.stickerId === sticker.id);

          return (
            <motion.button
              key={sticker.id}
              type="button"
              onClick={() => handleTapSticker(sticker, unlocked)}
              animate={
                isBouncing
                  ? { scale: [1, 1.08, 0.96, 1.03, 1], rotate: [0, -4, 4, -2, 0] }
                  : { scale: 1, rotate: 0 }
              }
              transition={{ duration: 0.55 }}
              className={`rounded-2xl border p-4 flex flex-col items-center text-center gap-3 transition-all ${
                unlocked
                  ? 'bg-white border-stone-200 hover:border-stone-400 cursor-pointer shadow-xs'
                  : 'bg-stone-100/70 border-stone-200/80 opacity-75 cursor-default'
              }`}
            >
              <div
                className="w-28 h-28 rounded-2xl overflow-hidden flex items-center justify-center border border-stone-200"
                style={{
                  backgroundColor: unlocked ? sticker.badgeColor : '#E7E5E4',
                }}
              >
                {unlocked ? (
                  sticker.imagePath ? (
                    <img
                      src={sticker.imagePath}
                      alt={sticker.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <StickerVectorFallback stickerId={sticker.id} />
                  )
                ) : (
                  <Lock className="w-8 h-8 text-stone-400" aria-hidden="true" />
                )}
              </div>

              <div className="flex flex-col gap-0.5">
                <h3 className="text-base font-bold text-stone-900">
                  {sticker.name}
                </h3>
                <p className="text-xs text-stone-500 font-bengali">
                  {unlocked
                    ? sticker.subtitle
                    : `Finish "${sourceLesson?.title || 'Lesson'}"`}
                </p>
              </div>
            </motion.button>
          );
        })}
      </section>

      {unlockedStickerIds.length < REWARD_STICKERS.length && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={onGoToTutor}
            className="px-5 py-2.5 rounded-xl bg-stone-900 text-white text-sm font-semibold hover:bg-stone-800 transition-colors cursor-pointer"
          >
            Earn More Stickers in Nursery Tutor
          </button>
        </div>
      )}
    </div>
  );
};

const StickerVectorFallback: React.FC<{ stickerId: string }> = ({ stickerId }) => {
  if (stickerId === 'sticker-star-fox') {
    return (
      <svg viewBox="0 0 100 100" className="w-20 h-20">
        <polygon points="20,40 30,14 48,34" fill="#F97316" stroke="#7C2D12" strokeWidth="3" strokeLinejoin="round" />
        <polygon points="80,40 70,14 52,34" fill="#F97316" stroke="#7C2D12" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="50" cy="56" r="28" fill="#FB923C" stroke="#7C2D12" strokeWidth="3" />
        <path d="M22 56c10 18 46 18 56 0-12 6-22 10-28 24-6-14-16-18-28-24z" fill="#FFFBEB" />
        <circle cx="40" cy="50" r="3.5" fill="#1C1917" />
        <circle cx="60" cy="50" r="3.5" fill="#1C1917" />
        <circle cx="50" cy="61" r="4" fill="#1C1917" />
      </svg>
    );
  }
  if (stickerId === 'sticker-rainbow-sun') {
    return (
      <svg viewBox="0 0 100 100" className="w-20 h-20">
        <path d="M16 68a34 34 0 0 1 68 0" stroke="#EF4444" strokeWidth="7" fill="none" strokeLinecap="round" />
        <path d="M24 68a26 26 0 0 1 52 0" stroke="#F59E0B" strokeWidth="7" fill="none" strokeLinecap="round" />
        <path d="M32 68a18 18 0 0 1 36 0" stroke="#10B981" strokeWidth="7" fill="none" strokeLinecap="round" />
        <circle cx="50" cy="68" r="10" fill="#FACC15" stroke="#78350F" strokeWidth="2.5" />
      </svg>
    );
  }
  return <Award className="w-16 h-16 text-teal-700" />;
};
