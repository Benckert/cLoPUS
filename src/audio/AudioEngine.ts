import * as Tone from 'tone';
import { EffectsChain } from './EffectsChain';
import { DroneEngine } from './DroneEngine';
import { MelodicEngine } from './MelodicEngine';
import { AudioAnalyzer } from './AudioAnalyzer';
import { mapParamsToAudio } from './parameterMapping';
import type { AureaParams } from '../state/types';

export class AudioEngine {
  private effectsChain: EffectsChain;
  private droneEngine: DroneEngine;
  private melodicEngine: MelodicEngine;
  private analyzer: AudioAnalyzer;
  private masterGain: Tone.Gain;
  private isStarted = false;

  constructor(seed: number) {
    this.masterGain = new Tone.Gain(0.7);
    this.effectsChain = new EffectsChain();
    this.effectsChain.connect(this.masterGain);
    this.masterGain.toDestination();

    this.droneEngine = new DroneEngine(this.effectsChain.input);
    this.melodicEngine = new MelodicEngine(this.effectsChain.input, seed);
    this.analyzer = new AudioAnalyzer(this.masterGain);
  }

  async start(): Promise<void> {
    if (this.isStarted) return;
    await Tone.start();
    this.isStarted = true;
    this.droneEngine.start();
    this.melodicEngine.start();
  }

  stop(): void {
    if (!this.isStarted) return;
    this.isStarted = false;
    this.droneEngine.stop();
    this.melodicEngine.stop();
  }

  updateParams(params: AureaParams): void {
    const settings = mapParamsToAudio(params);
    this.effectsChain.update(settings);
    this.droneEngine.update(settings);
    this.melodicEngine.update(settings, params);
  }

  setVolume(vol: number): void {
    this.masterGain.gain.rampTo(vol, 0.1);
  }

  updateAnalysis(): void {
    if (this.isStarted) {
      this.analyzer.update();
    }
  }

  get running(): boolean {
    return this.isStarted;
  }

  dispose(): void {
    this.stop();
    this.droneEngine.dispose();
    this.melodicEngine.dispose();
    this.analyzer.dispose();
    this.effectsChain.dispose();
    this.masterGain.dispose();
  }
}
