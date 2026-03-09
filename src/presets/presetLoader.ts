import type { Preset } from '../state/types';
import presetsData from './presets.json';

export function getAllPresets(): Preset[] {
  return presetsData.presets as Preset[];
}

export function getPresetById(id: string): Preset | undefined {
  return getAllPresets().find((p) => p.id === id);
}
