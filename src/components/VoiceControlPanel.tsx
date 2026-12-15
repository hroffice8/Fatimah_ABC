import React from 'react';
import { Volume2, Gauge } from 'lucide-react';
import { VOICE_TONE_OPTIONS, VoiceToneId } from '../utils/audio';

interface VoiceControlPanelProps {
  speechSpeed: number;
  voiceTone: VoiceToneId;
  soundEnabled: boolean;
  onSpeedChange: (speed: number) => void;
  onToneChange: (tone: VoiceToneId) => void;
  onTestVoice: () => void;
}

const SPEED_PRESETS = [
  { label: 'Gentle', value: 0.85 },
  { label: 'Normal', value: 1.0 },
  { label: 'Lively', value: 1.15 },
  { label: 'Fast', value: 1.35 },
];

export const VoiceControlPanel: React.FC<VoiceControlPanelProps> = ({
  speechSpeed,
  voiceTone,
  soundEnabled,
  onSpeedChange,
  onToneChange,
  onTestVoice,
}) => {
  return (
    <section
      aria-label="Teacher Voice & Speed Controls"
      className="bg-white border border-stone-200 rounded-2xl p-4 sm:p-5 flex flex-col gap-4"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Gauge className="w-4 h-4 text-stone-700" aria-hidden="true" />
          <h2 className="text-base font-semibold text-stone-900 whitespace-nowrap">
            Teacher Voice
          </h2>
        </div>

        <button
          type="button"
          onClick={onTestVoice}
          disabled={!soundEnabled}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-stone-100 hover:bg-stone-200 disabled:opacity-50 text-stone-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
          Test Voice
        </button>
      </div>

      {/* Speed Slider & Presets */}
      <div className="rounded-xl bg-stone-50 border border-stone-200/80 p-3 flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="voice-speed-slider"
            className="text-xs font-medium text-stone-700"
          >
            Speaking Speed
          </label>
          <span className="text-xs font-bold text-stone-900 tabular-nums">
            {speechSpeed.toFixed(2)}×
          </span>
        </div>

        <input
          id="voice-speed-slider"
          type="range"
          min={0.75}
          max={1.5}
          step={0.05}
          value={speechSpeed}
          onChange={(e) => onSpeedChange(parseFloat(e.target.value))}
          className="w-full accent-stone-900 cursor-pointer"
        />

        <div className="grid grid-cols-4 gap-1">
          {SPEED_PRESETS.map((preset) => {
            const active = Math.abs(speechSpeed - preset.value) < 0.03;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => onSpeedChange(preset.value)}
                className={`py-1.5 px-1 rounded-md text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-stone-900 text-white'
                    : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Voice Tone Selector */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-medium text-stone-700">
          Voice Tone
        </span>
        <div className="grid grid-cols-2 gap-2">
          {VOICE_TONE_OPTIONS.map((option) => {
            const active = voiceTone === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onToneChange(option.id)}
                className={`rounded-xl border p-2.5 text-left transition-all cursor-pointer flex flex-col gap-0.5 ${
                  active
                    ? 'border-stone-900 bg-stone-900 text-white shadow-xs'
                    : 'border-stone-200 bg-stone-50/70 hover:bg-stone-100 text-stone-900'
                }`}
              >
                <span className="text-xs font-semibold leading-tight">
                  {option.label}
                </span>
                <span
                  className={`text-[10px] leading-tight ${
                    active ? 'text-stone-300' : 'text-stone-500'
                  }`}
                >
                  {option.description}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
