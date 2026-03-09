import type { Preset } from '../state/types';
import { PALETTES, paletteToHex } from '../visual/palettes';

interface Props {
  preset: Preset;
  isActive: boolean;
  onClick: () => void;
}

export function PresetCard({ preset, isActive, onClick }: Props) {
  const palette = PALETTES[preset.colorPalette];
  const accentHex = `#${paletteToHex(palette.accent).toString(16).padStart(6, '0')}`;
  const bgHex = `#${paletteToHex(palette.background).toString(16).padStart(6, '0')}`;

  return (
    <button
      onClick={onClick}
      className={`group relative p-4 rounded-xl text-left transition-all duration-300 border ${
        isActive
          ? 'border-white/30 bg-white/10 scale-[1.02]'
          : 'border-white/5 bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/15'
      }`}
      style={{ minWidth: 160 }}
    >
      <div
        className="w-full h-1 rounded-full mb-3"
        style={{ background: `linear-gradient(90deg, ${bgHex}, ${accentHex})` }}
      />
      <div className="text-sm font-medium text-white/90">{preset.name}</div>
      <div className="text-xs text-white/40 mt-1">{preset.mood}</div>
      <div className="flex gap-1 mt-2">
        <span className="text-[10px] text-white/30 bg-white/5 px-1.5 py-0.5 rounded">
          {preset.visualMode}
        </span>
        <span className="text-[10px] text-white/30 bg-white/5 px-1.5 py-0.5 rounded">
          {preset.colorPalette}
        </span>
      </div>
    </button>
  );
}
