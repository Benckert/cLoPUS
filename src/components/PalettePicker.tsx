import { useStore } from '../state/store';
import type { ColorPalette } from '../state/types';
import { PALETTES, paletteToHex } from '../visual/palettes';

const PALETTE_OPTIONS: { id: ColorPalette; label: string }[] = [
  { id: 'cosmos', label: 'Cosmos' },
  { id: 'earth', label: 'Earth' },
  { id: 'void', label: 'Void' },
];

export function PalettePicker() {
  const current = useStore((s) => s.colorPalette);
  const setPalette = useStore((s) => s.setColorPalette);

  return (
    <div className="flex gap-1">
      {PALETTE_OPTIONS.map((p) => {
        const hex = paletteToHex(PALETTES[p.id].accent);
        const bgColor = `#${hex.toString(16).padStart(6, '0')}`;
        return (
          <button
            key={p.id}
            onClick={() => setPalette(p.id)}
            className={`flex items-center gap-1.5 px-3 py-1 text-xs rounded-full transition-colors ${
              current === p.id
                ? 'bg-white/20 text-white'
                : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/70'
            }`}
          >
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: bgColor }}
            />
            {p.label}
          </button>
        );
      })}
    </div>
  );
}
