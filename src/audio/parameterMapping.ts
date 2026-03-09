import type { AureaParams } from '../state/types';
import { lerp, expCurve } from '../utils/math';

export interface AudioSettings {
  filterCutoff: number;
  filterResonance: number;
  reverbWet: number;

  detuneAmount: number;
  distortionAmount: number;
  attackTime: number;

  activeVoiceCount: number;
  noteRate: number;
  layerCount: number;

  tempo: number;
  lfoRate: number;
  delayFeedback: number;

  noteProbability: number;
  parameterDrift: number;
  intervalRandomness: number;

  reverbDecay: number;
  delayTime: number;
  stereoWidth: number;
}

export function mapParamsToAudio(params: AureaParams): AudioSettings {
  return {
    // Warmth → filter, reverb tone
    filterCutoff: lerp(200, 8000, expCurve(params.warmth, 2)),
    filterResonance: lerp(0, 12, params.warmth),
    reverbWet: lerp(0.1, 0.65, params.warmth),

    // Tension → dissonance, attack
    detuneAmount: lerp(0, 80, expCurve(params.tension, 1.5)),
    distortionAmount: lerp(0, 0.4, expCurve(params.tension, 2)),
    attackTime: lerp(1.5, 0.05, params.tension),

    // Density → voices, note rate
    activeVoiceCount: Math.round(lerp(2, 8, params.density)),
    noteRate: lerp(0.3, 3, expCurve(params.density, 1.5)),
    layerCount: Math.round(lerp(1, 4, params.density)),

    // Movement → tempo, LFO, delay
    tempo: lerp(20, 100, params.movement),
    lfoRate: lerp(0.02, 1.5, expCurve(params.movement, 2)),
    delayFeedback: lerp(0.1, 0.75, params.movement),

    // Chaos → randomness
    noteProbability: lerp(0.3, 1, params.chaos),
    parameterDrift: lerp(0, 0.5, params.chaos),
    intervalRandomness: lerp(0, 1, params.chaos),

    // Space → reverb size, delay, stereo
    reverbDecay: lerp(1, 12, expCurve(params.space, 1.5)),
    delayTime: lerp(0.05, 1.5, params.space),
    stereoWidth: lerp(0.2, 1, params.space),
  };
}
