import React from 'react';
import { Shuffle, Lock, Unlock, Palette, RotateCcw } from 'lucide-react';
import {
  COLOR_PALETTES,
  ColorPalette,
  MANUAL_BG_COLORS,
  MANUAL_TEXT_COLORS,
} from '../data/characters';

interface ColorPalettePanelProps {
  currentBg: string;
  currentText: string;
  autoCycle: boolean;
  activePaletteId: string | null;
  onToggleAutoCycle: () => void;
  onSelectPalette: (palette: ColorPalette) => void;
  onManualBgChange: (color: string) => void;
  onManualTextChange: (color: string) => void;
  onSurpriseColor: () => void;
  onResetColor: () => void;
}

export const ColorPalettePanel: React.FC<ColorPalettePanelProps> = ({
  currentBg,
  currentText,
  autoCycle,
  activePaletteId,
  onToggleAutoCycle,
  onSelectPalette,
  onManualBgChange,
  onManualTextChange,
  onSurpriseColor,
  onResetColor,
}) => {
  return (
    <aside
      aria-label="Color Palette Controls"
      className="bg-white border border-stone-200 rounded-2xl p-4 sm:p-5 flex flex-col gap-5"
    >
      {/* Panel Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-stone-700" aria-hidden="true" />
          <h2 className="text-base font-semibold text-stone-900 whitespace-nowrap">
            Color Studio
          </h2>
        </div>
        <button
          type="button"
          onClick={onSurpriseColor}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-stone-100 hover:bg-stone-200 text-stone-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
          Next Color
        </button>
      </div>

      {/* Dynamic Auto-Change Mode Switch */}
      <div className="rounded-xl bg-stone-50 border border-stone-200/80 p-3 flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-stone-700">
            Color Mode on Every Tap
          </span>
          <span className="text-xs text-stone-500 whitespace-nowrap">
            {autoCycle ? 'Dynamic' : 'Manual Lock'}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-1.5 bg-stone-200/70 p-1 rounded-lg">
          <button
            type="button"
            onClick={() => {
              if (!autoCycle) onToggleAutoCycle();
            }}
            className={`inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-md text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
              autoCycle
                ? 'bg-white text-stone-900 shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Unlock className="w-3.5 h-3.5" aria-hidden="true" />
            Auto-Change
          </button>
          <button
            type="button"
            onClick={() => {
              if (autoCycle) onToggleAutoCycle();
            }}
            className={`inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-md text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
              !autoCycle
                ? 'bg-white text-stone-900 shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            Manual Lock
          </button>
        </div>
      </div>

      {/* Curated Color Pair Presets */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-stone-700">
            Storybook Color Themes
          </span>
          <button
            type="button"
            onClick={onResetColor}
            className="inline-flex items-center gap-1 text-xs text-stone-500 hover:text-stone-800 transition-colors whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" aria-hidden="true" />
            Reset
          </button>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-3 gap-2">
          {COLOR_PALETTES.map((palette) => {
            const isSelected = activePaletteId === palette.id;
            return (
              <button
                key={palette.id}
                type="button"
                onClick={() => onSelectPalette(palette)}
                title={palette.name}
                aria-label={`Select ${palette.name} color theme`}
                className={`group relative rounded-xl p-2 flex flex-col items-center justify-center gap-1 border transition-transform active:scale-95 cursor-pointer min-h-[54px] ${
                  isSelected
                    ? 'ring-2 ring-stone-900 ring-offset-1 border-stone-900'
                    : 'border-stone-200 hover:border-stone-400'
                }`}
                style={{ backgroundColor: palette.bg, color: palette.text }}
              >
                <span className="text-base font-bold leading-none">অA</span>
                <span className="text-[10px] font-medium opacity-80 truncate max-w-full">
                  {palette.name.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Manual Background & Text Color Pickers */}
      <div className="flex flex-col gap-4 pt-2 border-t border-stone-100">
        {/* Manual Background */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="manual-bg-picker" className="text-xs font-medium text-stone-700">
              Background Color
            </label>
            <input
              id="manual-bg-picker"
              type="color"
              value={currentBg}
              onChange={(e) => onManualBgChange(e.target.value)}
              aria-label="Custom background color picker"
              className="w-7 h-7 rounded-md border border-stone-300 cursor-pointer bg-transparent p-0"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {MANUAL_BG_COLORS.map((hex) => {
              const active = currentBg.toLowerCase() === hex.toLowerCase();
              return (
                <button
                  key={`bg-${hex}`}
                  type="button"
                  onClick={() => onManualBgChange(hex)}
                  aria-label={`Set background color ${hex}`}
                  className={`w-7 h-7 rounded-lg border transition-transform active:scale-90 cursor-pointer ${
                    active ? 'ring-2 ring-stone-900 ring-offset-1 border-stone-900' : 'border-stone-300'
                  }`}
                  style={{ backgroundColor: hex }}
                />
              );
            })}
          </div>
        </div>

        {/* Manual Text Color */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="manual-text-picker" className="text-xs font-medium text-stone-700">
              Alphabet Color
            </label>
            <input
              id="manual-text-picker"
              type="color"
              value={currentText}
              onChange={(e) => onManualTextChange(e.target.value)}
              aria-label="Custom alphabet text color picker"
              className="w-7 h-7 rounded-md border border-stone-300 cursor-pointer bg-transparent p-0"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {MANUAL_TEXT_COLORS.map((hex) => {
              const active = currentText.toLowerCase() === hex.toLowerCase();
              return (
                <button
                  key={`txt-${hex}`}
                  type="button"
                  onClick={() => onManualTextChange(hex)}
                  aria-label={`Set alphabet text color ${hex}`}
                  className={`w-7 h-7 rounded-lg border flex items-center justify-center text-xs font-bold transition-transform active:scale-90 cursor-pointer ${
                    active ? 'ring-2 ring-stone-900 ring-offset-1 border-stone-900' : 'border-stone-300'
                  }`}
                  style={{
                    backgroundColor: hex === '#FFFFFF' ? '#F5F5F4' : '#FFFFFF',
                    color: hex,
                  }}
                >
                  A
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </aside>
  );
};
