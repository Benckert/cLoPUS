export interface AureaParams {
  warmth: number;
  tension: number;
  density: number;
  movement: number;
  chaos: number;
  space: number;
}

export type ParamKey = keyof AureaParams;

export const PARAM_KEYS: ParamKey[] = [
  'warmth',
  'tension',
  'density',
  'movement',
  'chaos',
  'space',
];

export type VisualMode = 'cymatics' | 'phyllotaxis' | 'sacredGeometry';
export type ColorPalette = 'cosmos' | 'earth' | 'void';

export interface Preset {
  id: string;
  name: string;
  mood: string;
  visualMode: VisualMode;
  colorPalette: ColorPalette;
  seed: number;
  params: AureaParams;
}

export interface AnalysisData {
  fft: Float32Array;
  amplitude: number;
  spectralCentroid: number;
  bassEnergy: number;
  midEnergy: number;
  highEnergy: number;
  onsetDetected: boolean;
}

export const DEFAULT_PARAMS: AureaParams = {
  warmth: 0.5,
  tension: 0.3,
  density: 0.4,
  movement: 0.3,
  chaos: 0.2,
  space: 0.5,
};
