import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Volume2,
  Trash2,
  Keyboard,
  RefreshCw,
  Copy,
  Check,
  Delete,
  CornerDownLeft,
  Space,
  FileText,
  BookOpen,
} from 'lucide-react';
import {
  CharCategory,
  LearningChar,
  WordOption,
  ENGLISH_LETTERS,
  ENGLISH_NUMBERS,
  BENGALI_VOWELS,
  BENGALI_CONSONANTS,
  BENGALI_NUMBERS,
  ALL_CHARACTERS,
} from '../data/characters';
import { CharacterVisual } from './CharacterVisual';

export interface DocToken {
  uid: number;
  kind: 'char' | 'space' | 'newline';
  charObj?: LearningChar;
  wordOption?: WordOption;
  bg?: string;
  text?: string;
}

interface FreePlayStageProps {
  activeCategory: CharCategory;
  onCategoryChange: (cat: CharCategory) => void;
  activeChar: LearningChar;
  activeWordOption: WordOption;
  tapSequence: number;
  stageBg: string;
  stageText: string;
  speakWord: boolean;
  isVoiceLoading: boolean;
  onToggleSpeakWord: () => void;
  docTokens: DocToken[];
  onAppendSpace: () => void;
  onAppendNewline: () => void;
  onBackspace: () => void;
  onClearDoc: () => void;
  onReadDocAloud: () => void;
  onTriggerChar: (charObj: LearningChar, skipAppend?: boolean) => void;
  onReplayCurrent: () => void;
}

const CATEGORY_TABS: { id: CharCategory; label: string; isBengali?: boolean }[] = [
  { id: 'en-alpha', label: 'English ABC' },
  { id: 'en-num', label: 'English 123' },
  { id: 'bn-vowel', label: 'বাংলা স্বরবর্ণ', isBengali: true },
  { id: 'bn-consonant', label: 'বাংলা ব্যঞ্জনবর্ণ', isBengali: true },
  { id: 'bn-num', label: 'বাংলা ১ ২ ৩', isBengali: true },
];

export const FreePlayStage: React.FC<FreePlayStageProps> = ({
  activeCategory,
  onCategoryChange,
  activeChar,
  activeWordOption,
  tapSequence,
  stageBg,
  stageText,
  speakWord,
  isVoiceLoading,
  onToggleSpeakWord,
  docTokens,
  onAppendSpace,
  onAppendNewline,
  onBackspace,
  onClearDoc,
  onReadDocAloud,
  onTriggerChar,
  onReplayCurrent,
}) => {
  const [rainbowLetters, setRainbowLetters] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);
  const docScrollRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll Doc page as new lines are typed
  useEffect(() => {
    if (docScrollRef.current) {
      docScrollRef.current.scrollTop = docScrollRef.current.scrollHeight;
    }
  }, [docTokens.length]);

  // Physical keyboard support (letters, numbers, Bengali keys, Space, Enter, Backspace)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }

      if (e.key === 'Backspace') {
        e.preventDefault();
        onBackspace();
        return;
      }

      if (e.key === 'Enter') {
        e.preventDefault();
        onAppendNewline();
        return;
      }

      if (e.key === ' ') {
        e.preventDefault();
        onAppendSpace();
        return;
      }

      const rawKey = e.key;
      if (rawKey.length !== 1) return;

      const directBengali = ALL_CHARACTERS.find(
        (c) => c.lang === 'bn' && c.char === rawKey
      );
      if (directBengali) {
        e.preventDefault();
        onTriggerChar(directBengali);
        return;
      }

      const lower = rawKey.toLowerCase();

      if (/^[0-9]$/.test(lower)) {
        e.preventDefault();
        const isBengaliMode = activeCategory.startsWith('bn');
        const list = isBengaliMode ? BENGALI_NUMBERS : ENGLISH_NUMBERS;
        const found = list.find((c) => c.keyboardKey === lower);
        if (found) onTriggerChar(found);
        return;
      }

      if (activeCategory === 'bn-vowel') {
        const match = BENGALI_VOWELS.find((c) => c.keyboardKey === lower);
        if (match) {
          e.preventDefault();
          onTriggerChar(match);
          return;
        }
      }

      if (activeCategory === 'bn-consonant') {
        const match = BENGALI_CONSONANTS.find((c) => c.keyboardKey === lower);
        if (match) {
          e.preventDefault();
          onTriggerChar(match);
          return;
        }
      }

      if (/^[a-z]$/.test(lower)) {
        e.preventDefault();
        const match = ENGLISH_LETTERS.find((c) => c.keyboardKey === lower);
        if (match) onTriggerChar(match);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeCategory, onTriggerChar, onAppendSpace, onAppendNewline, onBackspace]);

  const plainDocText = docTokens
    .map((t) => {
      if (t.kind === 'space') return ' ';
      if (t.kind === 'newline') return '\n';
      return t.charObj?.char || '';
    })
    .join('');

  const charCount = docTokens.filter((t) => t.kind === 'char').length;
  const wordCount = plainDocText
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const handleCopyDoc = async () => {
    if (!plainDocText) return;
    try {
      await navigator.clipboard.writeText(plainDocText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const currentCharacters: LearningChar[] =
    activeCategory === 'en-alpha'
      ? ENGLISH_LETTERS
      : activeCategory === 'en-num'
      ? ENGLISH_NUMBERS
      : activeCategory === 'bn-vowel'
      ? BENGALI_VOWELS
      : activeCategory === 'bn-consonant'
      ? BENGALI_CONSONANTS
      : BENGALI_NUMBERS;

  return (
    <div className="flex flex-col gap-5">
      {/* Dynamic Color Stage + Typing Doc Space */}
      <section
        aria-label="Interactive Doc & Letter Stage"
        className="relative rounded-3xl border border-stone-200/80 overflow-hidden transition-colors duration-300 ease-out flex flex-col gap-4 p-4 sm:p-6"
        style={{ backgroundColor: stageBg, color: stageText }}
      >
        {/* Top Control Row */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 text-xs font-medium opacity-80">
            <Keyboard className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Type on your keyboard or tap letters below</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleSpeakWord}
              className="px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer"
              style={{
                borderColor: `${stageText}33`,
                backgroundColor: speakWord ? `${stageText}18` : 'transparent',
                color: stageText,
              }}
            >
              {speakWord ? 'Audio: Letter + Word' : 'Audio: Letter Only'}
            </button>

            <button
              type="button"
              onClick={() => onTriggerChar(activeChar)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-transform active:scale-95 whitespace-nowrap cursor-pointer"
              style={{
                borderColor: `${stageText}33`,
                color: stageText,
              }}
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              Next Word
            </button>

            <button
              type="button"
              onClick={onReplayCurrent}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-transform active:scale-95 whitespace-nowrap cursor-pointer"
              style={{
                backgroundColor: stageText,
                color: stageBg,
              }}
            >
              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              {isVoiceLoading ? 'Speaking...' : 'Hear Again'}
            </button>
          </div>
        </div>

        {/* Active Spotlight Row: Big Character + Word Picture */}
        <div
          className="rounded-2xl border p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-5"
          style={{
            borderColor: `${stageText}22`,
            backgroundColor: `${stageText}08`,
          }}
        >
          <div className="flex items-center gap-5">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={`${activeChar.id}-${tapSequence}`}
                initial={{ scale: 0.65, opacity: 0, y: 10 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 460, damping: 20 }}
                className="flex items-baseline gap-2.5 select-none"
              >
                <span
                  className={`font-extrabold leading-none tracking-tight ${
                    activeChar.lang === 'bn' ? 'font-bengali' : 'font-display'
                  }`}
                  style={{
                    fontSize: 'clamp(3.75rem, 8vw, 5.5rem)',
                    color: stageText,
                  }}
                >
                  {activeChar.char}
                </span>
                {activeChar.subChar && (
                  <span
                    className="font-bold leading-none opacity-75"
                    style={{
                      fontSize: 'clamp(2.25rem, 4.5vw, 3.25rem)',
                      color: stageText,
                    }}
                  >
                    {activeChar.subChar}
                  </span>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-col gap-0.5">
              <p
                className={`text-lg sm:text-xl font-bold leading-snug ${
                  activeChar.lang === 'bn' ? 'font-bengali' : 'font-display'
                }`}
              >
                {activeChar.lang === 'bn' && !activeChar.isNumeric
                  ? `${activeChar.char}-তে ${activeWordOption.word}`
                  : activeChar.isNumeric
                  ? activeWordOption.word
                  : `${activeChar.char} is for ${activeWordOption.word}`}
              </p>
              <p className="text-xs sm:text-sm opacity-75">
                {activeWordOption.wordMeaning
                  ? `${activeWordOption.wordMeaning} · `
                  : ''}
                Sound: {activeChar.phoneticHint}
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <CharacterVisual
              item={activeChar}
              wordOption={activeWordOption}
              textColor={stageText}
            />
          </div>
        </div>

        {/* Dedicated Doc-Type Writing Space */}
        <div
          className="rounded-2xl border flex flex-col overflow-hidden shadow-xs"
          style={{
            borderColor: `${stageText}30`,
            backgroundColor: rainbowLetters ? '#FFFFFFEE' : `${stageText}0C`,
            color: rainbowLetters ? '#1C1917' : stageText,
          }}
        >
          {/* Doc Toolbar */}
          <div
            className="px-4 py-2.5 border-b flex flex-wrap items-center justify-between gap-2"
            style={{
              borderColor: rainbowLetters ? '#E7E5E4' : `${stageText}22`,
            }}
          >
            <div className="flex items-center gap-2.5 text-xs font-medium">
              <FileText className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
              <span className="font-semibold">My Typing Doc</span>
              <span className="opacity-50" aria-hidden="true">·</span>
              <span className="opacity-75 tabular-nums">
                {charCount} {charCount === 1 ? 'letter' : 'letters'} · {wordCount}{' '}
                {wordCount === 1 ? 'word' : 'words'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setRainbowLetters((r) => !r)}
                className="px-2.5 py-1 rounded-md text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer"
                style={{
                  borderColor: rainbowLetters ? '#D6D3D1' : `${stageText}33`,
                  backgroundColor: rainbowLetters ? '#FAF9F6' : 'transparent',
                }}
              >
                {rainbowLetters ? 'Style: Color Tiles' : 'Style: Plain Ink'}
              </button>

              {charCount > 0 && (
                <>
                  <button
                    type="button"
                    onClick={onReadDocAloud}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold transition-opacity hover:opacity-90 whitespace-nowrap cursor-pointer"
                    style={{
                      backgroundColor: rainbowLetters ? '#1C1917' : stageText,
                      color: rainbowLetters ? '#FFFFFF' : stageBg,
                    }}
                  >
                    <BookOpen className="w-3 h-3" aria-hidden="true" />
                    Read Doc
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyDoc}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer"
                    style={{
                      borderColor: rainbowLetters ? '#D6D3D1' : `${stageText}33`,
                    }}
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-600" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={onClearDoc}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer"
                    style={{
                      borderColor: rainbowLetters ? '#D6D3D1' : `${stageText}33`,
                    }}
                  >
                    <Trash2 className="w-3 h-3" aria-hidden="true" />
                    Clear
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Doc Writing Canvas */}
          <div
            ref={docScrollRef}
            aria-label="Typed Document Area"
            className="p-4 sm:p-5 min-h-[160px] max-h-[250px] overflow-y-auto flex flex-wrap items-center content-start gap-x-1.5 gap-y-2.5"
          >
            {docTokens.length === 0 ? (
              <div className="flex items-center gap-2 text-sm sm:text-base opacity-55 py-2">
                <span>Start typing or tapping letters — they will appear here like a document</span>
                <span
                  className="inline-block w-0.5 h-6 animate-pulse rounded-full"
                  style={{
                    backgroundColor: rainbowLetters ? '#1C1917' : stageText,
                  }}
                />
              </div>
            ) : (
              <>
                {docTokens.map((token) => {
                  if (token.kind === 'newline') {
                    return (
                      <div
                        key={token.uid}
                        className="basis-full h-1"
                        aria-hidden="true"
                      />
                    );
                  }
                  if (token.kind === 'space') {
                    return (
                      <span
                        key={token.uid}
                        className="inline-block w-4 sm:w-5"
                        aria-label="space"
                      />
                    );
                  }
                  const c = token.charObj;
                  if (!c) return null;

                  return (
                    <motion.button
                      key={token.uid}
                      type="button"
                      initial={{ scale: 0.7, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                      onClick={() => onTriggerChar(c, true)}
                      title={`Tap to hear ${c.char}`}
                      className={`inline-flex items-center justify-center leading-none font-bold cursor-pointer transition-transform hover:scale-110 active:scale-95 ${
                        c.lang === 'bn' ? 'font-bengali' : 'font-display'
                      } ${
                        rainbowLetters
                          ? 'px-2 py-1 rounded-lg text-2xl sm:text-3xl border shadow-2xs'
                          : 'text-3xl sm:text-4xl px-0.5'
                      }`}
                      style={
                        rainbowLetters
                          ? {
                              backgroundColor: token.bg,
                              color: token.text,
                              borderColor: `${token.text}28`,
                            }
                          : { color: stageText }
                      }
                    >
                      {c.char}
                    </motion.button>
                  );
                })}
                {/* Blinking Document Caret */}
                <span
                  aria-hidden="true"
                  className="inline-block w-0.5 h-8 sm:h-9 animate-pulse rounded-full ml-0.5"
                  style={{
                    backgroundColor: rainbowLetters ? '#1C1917' : stageText,
                  }}
                />
              </>
            )}
          </div>
        </div>
      </section>

      {/* Bilingual Keyboard Section */}
      <section
        aria-label="Bilingual Character Keyboard"
        className="bg-white border border-stone-200 rounded-2xl p-4 sm:p-5 flex flex-col gap-4"
      >
        {/* Language & Character Set Switcher */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-stone-100 rounded-xl">
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onCategoryChange(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  tab.isBengali ? 'font-bengali' : 'font-display'
                } ${
                  isActive
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tactile Character Keys Grid */}
        <div
          className={`grid gap-2 sm:gap-2.5 ${
            activeCategory === 'en-num' || activeCategory === 'bn-num'
              ? 'grid-cols-5 sm:grid-cols-10'
              : activeCategory === 'bn-vowel'
              ? 'grid-cols-4 sm:grid-cols-6 md:grid-cols-11'
              : 'grid-cols-5 sm:grid-cols-7 md:grid-cols-9'
          }`}
        >
          {currentCharacters.map((item) => {
            const isSelected = activeChar.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTriggerChar(item)}
                className={`group relative rounded-xl border min-h-[54px] sm:min-h-[58px] p-2 flex flex-col items-center justify-center transition-all active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 ${
                  item.lang === 'bn' ? 'font-bengali' : 'font-display'
                } ${
                  isSelected
                    ? 'border-stone-900 shadow-sm -translate-y-0.5'
                    : 'bg-stone-50/70 border-stone-200 hover:bg-stone-100 hover:border-stone-300'
                }`}
                style={
                  isSelected
                    ? { backgroundColor: stageBg, color: stageText }
                    : undefined
                }
              >
                <span className="text-xl sm:text-2xl font-bold leading-none">
                  {item.char}
                </span>
                <span className="text-[10px] opacity-55 mt-1 leading-none">
                  {item.subChar ? item.subChar : item.keyboardKey.toUpperCase()}
                </span>
              </button>
            );
          })}
        </div>

        {/* Document Action Keys Row (Space, New Line, Backspace) */}
        <div className="grid grid-cols-4 gap-2 pt-1">
          <button
            type="button"
            onClick={onAppendSpace}
            className="col-span-2 min-h-[46px] rounded-xl border border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-800 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors active:scale-98 cursor-pointer"
          >
            <Space className="w-4 h-4" aria-hidden="true" />
            Space
          </button>

          <button
            type="button"
            onClick={onAppendNewline}
            className="min-h-[46px] rounded-xl border border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-800 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors active:scale-98 cursor-pointer"
          >
            <CornerDownLeft className="w-4 h-4" aria-hidden="true" />
            New Line
          </button>

          <button
            type="button"
            onClick={onBackspace}
            className="min-h-[46px] rounded-xl border border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-800 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors active:scale-98 cursor-pointer"
          >
            <Delete className="w-4 h-4" aria-hidden="true" />
            Delete
          </button>
        </div>
      </section>
    </div>
  );
};
