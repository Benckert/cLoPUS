import type { AureaParams, AnalysisData } from '../state/types';
import { lerp } from '../utils/math';

export interface CymaticsUniforms {
  modeN: number;
  modeM: number;
  amplitude: number;
  patternScale: number;
  edgeSharpness: number;
  colorTemp: number;
  instability: number;
  time: number;
}

export interface PhyllotaxisProps {
  particleCount: number;
  rotationSpeed: number;
  goldenAngleDeviation: number;
  bloomIntensity: number;
  colorShift: number;
  scaleMultiplier: number;
}

export interface SacredGeometryProps {
  breathScale: number;
  rotationSpeed: number;
  symmetryBreak: number;
  lineAlpha: number;
  layerCount: number;
  pulseIntensity: number;
}

export function mapToCymatics(
  params: AureaParams,
  analysis: AnalysisData,
  time: number,
): CymaticsUniforms {
  return {
    modeN: lerp(1, 6, params.density) + analysis.bassEnergy * 2,
    modeM: lerp(1, 5, params.tension) + analysis.midEnergy * 1.5,
    amplitude: lerp(0.2, 1, params.warmth) * (0.5 + analysis.amplitude * 0.5),
    patternScale: lerp(0.5, 3, params.space),
    edgeSharpness: lerp(1, 8, params.tension),
    colorTemp: analysis.spectralCentroid,
    instability: params.chaos * (0.5 + analysis.highEnergy * 0.5),
    time,
  };
}

export function mapToPhyllotaxis(
  params: AureaParams,
  analysis: AnalysisData,
): PhyllotaxisProps {
  return {
    particleCount: Math.round(lerp(50, 800, params.density)),
    rotationSpeed: lerp(0.001, 0.03, params.movement),
    goldenAngleDeviation: params.chaos * 0.3,
    bloomIntensity: analysis.onsetDetected ? 1 : 0,
    colorShift: analysis.spectralCentroid,
    scaleMultiplier: lerp(0.5, 2, params.space),
  };
}

export function mapToSacredGeometry(
  params: AureaParams,
  analysis: AnalysisData,
): SacredGeometryProps {
  return {
    breathScale: 1 + analysis.amplitude * 0.15,
    rotationSpeed: lerp(0.0005, 0.015, params.movement),
    symmetryBreak: params.chaos * 0.4,
    lineAlpha: lerp(0.3, 1, params.warmth),
    layerCount: Math.round(lerp(1, 5, params.density)),
    pulseIntensity: analysis.bassEnergy,
  };
}
