import { create } from 'zustand';
import type { AureaParams, ParamKey, VisualMode, ColorPalette, Preset } from './types';
import { DEFAULT_PARAMS } from './types';

interface AureaStore {
  params: AureaParams;
  setParam: (key: ParamKey, value: number) => void;
  setAllParams: (params: AureaParams) => void;

  visualMode: VisualMode;
  setVisualMode: (mode: VisualMode) => void;

  colorPalette: ColorPalette;
  setColorPalette: (palette: ColorPalette) => void;

  isPlaying: boolean;
  setPlaying: (playing: boolean) => void;

  masterVolume: number;
  setMasterVolume: (vol: number) => void;

  seed: number;
  setSeed: (seed: number) => void;

  activePresetId: string | null;
  customPresets: Preset[];
  loadPreset: (preset: Preset) => void;
  saveCustomPreset: (name: string) => void;
  deleteCustomPreset: (id: string) => void;

  showToolbar: boolean;
  toggleToolbar: () => void;
}

export const useStore = create<AureaStore>((set, get) => ({
  params: { ...DEFAULT_PARAMS },
  setParam: (key, value) =>
    set((s) => ({
      params: { ...s.params, [key]: Math.min(1, Math.max(0, value)) },
      activePresetId: null,
    })),
  setAllParams: (params) => set({ params: { ...params }, activePresetId: null }),

  visualMode: 'cymatics',
  setVisualMode: (mode) => set({ visualMode: mode }),

  colorPalette: 'cosmos',
  setColorPalette: (palette) => set({ colorPalette: palette }),

  isPlaying: false,
  setPlaying: (playing) => set({ isPlaying: playing }),

  masterVolume: 0.7,
  setMasterVolume: (vol) => set({ masterVolume: vol }),

  seed: Math.floor(Math.random() * 0xffffffff),
  setSeed: (seed) => set({ seed }),

  activePresetId: null,
  customPresets: [],
  loadPreset: (preset) =>
    set({
      params: { ...preset.params },
      visualMode: preset.visualMode,
      colorPalette: preset.colorPalette,
      seed: preset.seed,
      activePresetId: preset.id,
    }),
  saveCustomPreset: (name) => {
    const state = get();
    const preset: Preset = {
      id: `custom-${Date.now()}`,
      name,
      mood: 'Custom',
      visualMode: state.visualMode,
      colorPalette: state.colorPalette,
      seed: state.seed,
      params: { ...state.params },
    };
    set((s) => ({ customPresets: [...s.customPresets, preset] }));
  },
  deleteCustomPreset: (id) =>
    set((s) => ({
      customPresets: s.customPresets.filter((p) => p.id !== id),
    })),

  showToolbar: true,
  toggleToolbar: () => set((s) => ({ showToolbar: !s.showToolbar })),
}));
