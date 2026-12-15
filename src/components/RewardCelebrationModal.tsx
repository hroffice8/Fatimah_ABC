import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Award, ArrowRight, Sparkles } from 'lucide-react';
import { NurseryLesson, REWARD_STICKERS } from '../data/characters';

interface RewardCelebrationModalProps {
  lesson: NurseryLesson | null;
  onClose: () => void;
  onOpenStickerBook: () => void;
}

const CONFETTI_COLORS = [
  '#F59E0B',
  '#EC4899',
  '#10B981',
  '#3B82F6',
  '#8B5CF6',
  '#EF4444',
];

export const RewardCelebrationModal: React.FC<RewardCelebrationModalProps> = ({
  lesson,
  onClose,
  onOpenStickerBook,
}) => {
  if (!lesson) return null;

  const sticker =
    REWARD_STICKERS.find((s) => s.id === lesson.stickerId) || REWARD_STICKERS[0];

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="reward-modal-title"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/50 backdrop-blur-xs"
      >
        {/* Animated Floating Confetti Particles */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden flex items-center justify-center">
          {Array.from({ length: 18 }).map((_, idx) => {
            const angle = ((idx * 20) * Math.PI) / 180;
            const distance = 130 + (idx % 3) * 65;
            return (
              <motion.div
                key={idx}
                initial={{ x: 0, y: 0, scale: 0, rotate: 0, opacity: 1 }}
                animate={{
                  x: Math.cos(angle) * distance,
                  y: Math.sin(angle) * distance - 20,
                  scale: [0, 1.2, 0.9],
                  rotate: idx % 2 === 0 ? 180 : -180,
                  opacity: [1, 1, 0],
                }}
                transition={{
                  duration: 1.4,
                  ease: 'easeOut',
                  delay: (idx % 4) * 0.06,
                }}
                className="absolute w-3.5 h-3.5 rounded-sm"
                style={{
                  backgroundColor: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
                }}
              />
            );
          })}
        </div>

        {/* Reward Card */}
        <motion.div
          initial={{ scale: 0.78, opacity: 0, y: 24 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 360, damping: 22 }}
          className="relative w-full max-w-md bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 text-center shadow-xl flex flex-col items-center gap-5"
        >
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            Lesson Complete
          </div>

          <h2
            id="reward-modal-title"
            className={`text-2xl sm:text-3xl font-extrabold text-stone-900 ${
              lesson.lang === 'bn' ? 'font-bengali' : 'font-display'
            }`}
          >
            {lesson.lang === 'bn' ? 'দারুণ! শাবাশ!' : 'Hooray! Great Job!'}
          </h2>

          {/* Bouncing Sticker Showcase */}
          <motion.div
            animate={{ y: [0, -8, 0], rotate: [-2, 2, -2] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-36 h-36 rounded-3xl border-2 border-amber-300 overflow-hidden shadow-md flex items-center justify-center"
            style={{ backgroundColor: sticker.badgeColor }}
          >
            {sticker.imagePath ? (
              <img
                src={sticker.imagePath}
                alt={sticker.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : sticker.id === 'sticker-star-fox' ? (
              <svg viewBox="0 0 100 100" className="w-24 h-24">
                <polygon points="20,40 30,14 48,34" fill="#F97316" stroke="#7C2D12" strokeWidth="3" strokeLinejoin="round" />
                <polygon points="80,40 70,14 52,34" fill="#F97316" stroke="#7C2D12" strokeWidth="3" strokeLinejoin="round" />
                <circle cx="50" cy="56" r="28" fill="#FB923C" stroke="#7C2D12" strokeWidth="3" />
                <path d="M22 56c10 18 46 18 56 0-12 6-22 10-28 24-6-14-16-18-28-24z" fill="#FFFBEB" />
                <circle cx="40" cy="50" r="3.5" fill="#1C1917" />
                <circle cx="60" cy="50" r="3.5" fill="#1C1917" />
                <circle cx="50" cy="61" r="4" fill="#1C1917" />
              </svg>
            ) : sticker.id === 'sticker-rainbow-sun' ? (
              <svg viewBox="0 0 100 100" className="w-24 h-24">
                <path d="M16 68a34 34 0 0 1 68 0" stroke="#EF4444" strokeWidth="7" fill="none" strokeLinecap="round" />
                <path d="M24 68a26 26 0 0 1 52 0" stroke="#F59E0B" strokeWidth="7" fill="none" strokeLinecap="round" />
                <path d="M32 68a18 18 0 0 1 36 0" stroke="#10B981" strokeWidth="7" fill="none" strokeLinecap="round" />
                <circle cx="50" cy="68" r="10" fill="#FACC15" stroke="#78350F" strokeWidth="2.5" />
              </svg>
            ) : (
              <Award className="w-16 h-16 text-amber-600" />
            )}
          </motion.div>

          <div className="flex flex-col gap-1">
            <p className="text-lg font-bold text-stone-900">
              Unlocked: {sticker.name}
            </p>
            <p className="text-sm text-stone-600">
              {sticker.cheerLine}
            </p>
            <div className="mt-1 inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-amber-700 tabular-nums">
              <Star className="w-4 h-4 fill-amber-400 text-amber-500" aria-hidden="true" />
              +{lesson.starsReward} Stars Earned
            </div>
          </div>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
            <button
              type="button"
              onClick={onOpenStickerBook}
              className="py-2.5 px-4 rounded-xl border border-stone-300 text-sm font-semibold text-stone-800 hover:bg-stone-50 transition-colors cursor-pointer"
            >
              View Sticker Book
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-stone-900 text-white text-sm font-semibold hover:bg-stone-800 transition-colors cursor-pointer"
            >
              Keep Playing
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
