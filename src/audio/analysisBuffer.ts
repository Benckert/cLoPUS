import type { AnalysisData } from '../state/types';

export const analysisBuffer: AnalysisData = {
  fft: new Float32Array(1024),
  amplitude: 0,
  spectralCentroid: 0,
  bassEnergy: 0,
  midEnergy: 0,
  highEnergy: 0,
  onsetDetected: false,
};
