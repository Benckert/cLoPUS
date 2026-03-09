import * as Tone from 'tone';
import { analysisBuffer } from './analysisBuffer';

export class AudioAnalyzer {
  private fftAnalyser: Tone.FFT;
  private meterAnalyser: Tone.Meter;
  private prevAmplitude = 0;
  private onsetThreshold = 0.15;

  constructor(source: Tone.ToneAudioNode) {
    this.fftAnalyser = new Tone.FFT(1024);
    this.meterAnalyser = new Tone.Meter({ smoothing: 0.8 });
    source.connect(this.fftAnalyser);
    source.connect(this.meterAnalyser);
  }

  update(): void {
    const fftValues = this.fftAnalyser.getValue();
    const fftData = fftValues instanceof Float32Array ? fftValues : new Float32Array(fftValues);
    analysisBuffer.fft.set(fftData.subarray(0, 1024));

    const meterVal = this.meterAnalyser.getValue();
    const db = typeof meterVal === 'number' ? meterVal : (meterVal as number[])[0] ?? -100;
    const linear = Math.pow(10, db / 20);
    analysisBuffer.amplitude = Math.min(1, Math.max(0, linear));

    // Band energies
    const binCount = fftData.length;
    const bassEnd = Math.floor(binCount * 0.1);
    const midEnd = Math.floor(binCount * 0.4);

    let bassSum = 0, midSum = 0, highSum = 0;
    for (let i = 0; i < binCount; i++) {
      const val = Math.pow(10, fftData[i] / 20);
      if (i < bassEnd) bassSum += val;
      else if (i < midEnd) midSum += val;
      else highSum += val;
    }
    analysisBuffer.bassEnergy = Math.min(1, bassSum / bassEnd);
    analysisBuffer.midEnergy = Math.min(1, midSum / (midEnd - bassEnd));
    analysisBuffer.highEnergy = Math.min(1, highSum / (binCount - midEnd));

    // Spectral centroid
    let weightedSum = 0, totalEnergy = 0;
    for (let i = 0; i < binCount; i++) {
      const mag = Math.pow(10, fftData[i] / 20);
      weightedSum += i * mag;
      totalEnergy += mag;
    }
    analysisBuffer.spectralCentroid = totalEnergy > 0
      ? (weightedSum / totalEnergy) / binCount
      : 0;

    // Onset detection
    const diff = analysisBuffer.amplitude - this.prevAmplitude;
    analysisBuffer.onsetDetected = diff > this.onsetThreshold;
    this.prevAmplitude = analysisBuffer.amplitude;
  }

  dispose(): void {
    this.fftAnalyser.dispose();
    this.meterAnalyser.dispose();
  }
}
