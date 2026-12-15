import React from 'react';
import { motion } from 'motion/react';
import { LearningChar, WordOption } from '../data/characters';
import { StorybookIllustration } from './StorybookIllustrations';

interface CharacterVisualProps {
  item: LearningChar;
  wordOption: WordOption;
  textColor: string;
}

export const CharacterVisual: React.FC<CharacterVisualProps> = ({
  item,
  wordOption,
  textColor,
}) => {
  if (item.isNumeric && typeof item.numericValue === 'number') {
    const count = item.numericValue;
    if (count === 0) {
      return (
        <div className="flex flex-col items-center justify-center gap-1.5 py-2">
          <div
            className="w-16 h-16 rounded-full border-2 border-dashed flex items-center justify-center text-sm font-medium opacity-70"
            style={{ borderColor: textColor, color: textColor }}
          >
            0
          </div>
        </div>
      );
    }

    return (
      <div
        className="flex flex-wrap items-center justify-center gap-2 max-w-[270px] py-1"
        aria-label={`${count} ${wordOption.countObjectLabel || 'items'}`}
      >
        {Array.from({ length: count }).map((_, idx) => (
          <motion.div
            key={`${item.id}-${wordOption.visualType}-${idx}`}
            initial={{ scale: 0, rotate: -15 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              type: 'spring',
              stiffness: 420,
              damping: 20,
              delay: idx * 0.04,
            }}
            className="w-9 h-9"
          >
            <StorybookIllustration
              type={wordOption.visualType}
              textColor={textColor}
            />
          </motion.div>
        ))}
      </div>
    );
  }

  return (
    <motion.div
      key={`${item.id}-${wordOption.word}`}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 360, damping: 22 }}
      className="w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center"
    >
      <StorybookIllustration
        type={wordOption.visualType}
        textColor={textColor}
      />
    </motion.div>
  );
};
