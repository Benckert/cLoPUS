import * as Tone from 'tone';
import seedrandom from 'seedrandom';
import { mapParamsToAudio, type AudioSettings } from './parameterMapping';
import { getScaleForTension, getScaleNote, midiToFreq } from './scales';
import type { AureaParams } from '../state/types';

interface MelodicVoice {
  synth: Tone.PolySynth;
  nextNoteTime: number;
}

export class MelodicEngine {
  private voices: MelodicVoice[] = [];
  private output: Tone.Gain;
  private rng: seedrandom.PRNG;
  private isActive = false;
  private loopId: number | null = null;
  private params: AureaParams = {
    warmth: 0.5, tension: 0.3, density: 0.4,
    movement: 0.3, chaos: 0.2, space: 0.5,
  };

  constructor(output: Tone.InputNode, seed: number) {
    this.output = new Tone.Gain(0.15);
    this.output.connect(output);
    this.rng = seedrandom(seed.toString());
  }

  start(): void {
    if (this.isActive) return;
    this.isActive = true;

    for (let i = 0; i < 3; i++) {
      const oscTypes = ['sine', 'triangle', 'fatsawtooth'] as const;
      const synth = new Tone.PolySynth(Tone.Synth);
      synth.set({
        oscillator: { type: oscTypes[i] },
        envelope: { attack: 0.5, decay: 0.3, sustain: 0.4, release: 2 },
        volume: -12 - i * 3,
      });
      synth.connect(this.output);
      this.voices.push({ synth, nextNoteTime: Tone.now() + this.rng() * 2 });
    }

    this.scheduleLoop();
  }

  private scheduleLoop(): void {
    const tick = () => {
      if (!this.isActive) return;
      const now = Tone.now();
      for (const voice of this.voices) {
        if (now >= voice.nextNoteTime) {
          this.playNote(voice);
        }
      }
      this.loopId = requestAnimationFrame(tick);
    };
    this.loopId = requestAnimationFrame(tick);
  }

  private playNote(voice: MelodicVoice): void {
    const settings = this.getCurrentSettings();
    if (this.rng() > settings.noteProbability) {
      voice.nextNoteTime = Tone.now() + 0.5 / settings.noteRate;
      return;
    }

    const scale = getScaleForTension(this.params.tension);
    const baseOctave = 3 + Math.floor(this.rng() * 2);
    const degreeRange = Math.round(3 + settings.intervalRandomness * 8);
    const degree = Math.floor(this.rng() * degreeRange);
    const midi = getScaleNote(scale, degree, baseOctave);
    const freq = midiToFreq(midi);

    const duration = 0.3 + this.rng() * (2 / settings.noteRate);
    const velocity = 0.2 + this.rng() * 0.4;

    try {
      voice.synth.triggerAttackRelease(freq, duration, undefined, velocity);
    } catch {
      // Voice may be saturated
    }

    const interval = (0.5 + this.rng() * 1.5) / settings.noteRate;
    voice.nextNoteTime = Tone.now() + interval;
  }

  private currentSettings: AudioSettings | null = null;

  private getCurrentSettings(): AudioSettings {
    if (!this.currentSettings) {
      this.currentSettings = mapParamsToAudio(this.params);
    }
    return this.currentSettings!;
  }

  update(settings: AudioSettings, params: AureaParams): void {
    this.currentSettings = settings;
    this.params = params;
    const voiceCount = Math.min(this.voices.length, settings.activeVoiceCount);
    for (let i = 0; i < this.voices.length; i++) {
      this.voices[i].synth.volume.rampTo(
        i < voiceCount ? -12 - i * 3 : -Infinity,
        0.3,
      );
    }
  }

  stop(): void {
    if (!this.isActive) return;
    this.isActive = false;
    if (this.loopId !== null) {
      cancelAnimationFrame(this.loopId);
      this.loopId = null;
    }
    for (const voice of this.voices) {
      voice.synth.releaseAll();
    }
    setTimeout(() => {
      for (const voice of this.voices) {
        voice.synth.dispose();
      }
      this.voices = [];
    }, 3000);
  }

  dispose(): void {
    this.isActive = false;
    if (this.loopId !== null) {
      cancelAnimationFrame(this.loopId);
      this.loopId = null;
    }
    for (const voice of this.voices) {
      voice.synth.dispose();
    }
    this.voices = [];
    this.output.dispose();
  }
}
