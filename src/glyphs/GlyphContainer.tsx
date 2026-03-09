import { LivingGlyph } from './LivingGlyph';
import type { ParamKey } from '../state/types';
import { PARAM_KEYS } from '../state/types';
import { useStore } from '../state/store';
import { PALETTES, paletteToHex } from '../visual/palettes';

function hexToRgb(hex: number): string {
  const r = (hex >> 16) & 0xff;
  const g = (hex >> 8) & 0xff;
  const b = hex & 0xff;
  return `rgb(${r},${g},${b})`;
}

export function GlyphContainer() {
  const palette = useStore((s) => s.colorPalette);
  const colors = PALETTES[palette];
  const accentHex = paletteToHex(colors.accent);
  const highlightHex = paletteToHex(colors.highlight);

  const glyphColors: Record<ParamKey, string> = {
    warmth: hexToRgb(paletteToHex(colors.accent)),
    tension: hexToRgb(paletteToHex(colors.secondary)),
    density: hexToRgb(paletteToHex(colors.primary)),
    movement: hexToRgb(accentHex === highlightHex ? paletteToHex(colors.primary) : highlightHex),
    chaos: hexToRgb(paletteToHex(colors.secondary)),
    space: hexToRgb(paletteToHex(colors.highlight)),
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-20 pointer-events-none">
      <div className="flex justify-center items-end gap-4 pb-4 px-4 pointer-events-auto
                      md:gap-6 md:pb-6">
        {PARAM_KEYS.map((key) => (
          <LivingGlyph key={key} paramKey={key} color={glyphColors[key]} />
        ))}
      </div>
    </div>
  );
}
