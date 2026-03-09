import type { ColorPalette } from '../state/types';

export interface Palette {
  name: ColorPalette;
  background: [number, number, number];
  primary: [number, number, number];
  secondary: [number, number, number];
  accent: [number, number, number];
  highlight: [number, number, number];
}

export const PALETTES: Record<ColorPalette, Palette> = {
  cosmos: {
    name: 'cosmos',
    background: [0.04, 0.02, 0.12],
    primary: [0.3, 0.2, 0.8],
    secondary: [0.6, 0.3, 0.9],
    accent: [0.85, 0.7, 0.2],
    highlight: [0.95, 0.95, 1.0],
  },
  earth: {
    name: 'earth',
    background: [0.08, 0.06, 0.04],
    primary: [0.7, 0.45, 0.15],
    secondary: [0.3, 0.55, 0.25],
    accent: [0.85, 0.65, 0.3],
    highlight: [0.95, 0.9, 0.8],
  },
  void: {
    name: 'void',
    background: [0.02, 0.02, 0.03],
    primary: [0.5, 0.5, 0.55],
    secondary: [0.3, 0.3, 0.35],
    accent: [0.8, 0.8, 0.85],
    highlight: [1.0, 1.0, 1.0],
  },
};

export function paletteToHex(color: [number, number, number]): number {
  const r = Math.round(color[0] * 255);
  const g = Math.round(color[1] * 255);
  const b = Math.round(color[2] * 255);
  return (r << 16) | (g << 8) | b;
}
