import * as Tone from 'tone';
import type { AudioSettings } from './parameterMapping';
import { midiToFreq } from './scales';

interface DroneVoice {
  synth: Tone.AMSynth | Tone.FMSynth | Tone.MonoSynth;
  lfo: Tone.LFO;
  baseMidi: number;
}

export class DroneEngine {
  private voices: DroneVoice[] = [];
  private output: Tone.Gain;
  private isActive = false;

  constructor(output: Tone.InputNode) {
    this.output = new Tone.Gain(0.3);
    this.output.connect(output);
  }

  start(baseNote: number = 48): void {
    if (this.isActive) return;
    this.isActive = true;

    // Voice 1: AM pad (root)
    const am = new Tone.AMSynth({
      harmonicity: 2,
      oscillator: { type: 'sine' },
      modulation: { type: 'sine' },
      envelope: { attack: 3, decay: 1, sustain: 0.8, release: 4 },
      modulationEnvelope: { attack: 2, decay: 1, sustain: 0.6, release: 3 },
    });
    const lfo1 = new Tone.LFO(0.05, -10, 10).start();
    lfo1.connect(am.detune);
    am.connect(this.output);
    am.triggerAttack(midiToFreq(baseNote));
    this.voices.push({ synth: am, lfo: lfo1, baseMidi: baseNote });

    // Voice 2: FM fifth
    const fm = new Tone.FMSynth({
      harmonicity: 1.5,
      modulationIndex: 2,
      oscillator: { type: 'triangle' },
      modulation: { type: 'sine' },
      envelope: { attack: 4, decay: 2, sustain: 0.7, release: 5 },
      modulationEnvelope: { attack: 3, decay: 1, sustain: 0.5, release: 4 },
    });
    const lfo2 = new Tone.LFO(0.03, -8, 8).start();
    lfo2.connect(fm.detune);
    fm.connect(this.output);
    fm.triggerAttack(midiToFreq(baseNote + 7));
    this.voices.push({ synth: fm, lfo: lfo2, baseMidi: baseNote + 7 });

    // Voice 3: Sub bass
    const mono = new Tone.MonoSynth({
      oscillator: { type: 'sawtooth' },
      filter: { type: 'lowpass', frequency: 400, rolloff: -24 },
      envelope: { attack: 5, decay: 2, sustain: 0.9, release: 6 },
      filterEnvelope: { attack: 4, decay: 2, sustain: 0.5, release: 5, baseFrequency: 100, octaves: 2 },
    });
    const lfo3 = new Tone.LFO(0.02, -5, 5).start();
    lfo3.connect(mono.detune);
    mono.connect(this.output);
    mono.triggerAttack(midiToFreq(baseNote - 12));
    this.voices.push({ synth: mono, lfo: lfo3, baseMidi: baseNote - 12 });
  }

  update(settings: AudioSettings): void {
    for (const voice of this.voices) {
      voice.lfo.frequency.rampTo(settings.lfoRate * 0.1, 0.3);
      voice.synth.detune.rampTo(settings.detuneAmount, 0.2);
    }
    this.output.gain.rampTo(
      0.15 + settings.layerCount * 0.05,
      0.3,
    );
  }

  stop(): void {
    if (!this.isActive) return;
    this.isActive = false;
    for (const voice of this.voices) {
      voice.synth.triggerRelease();
    }
    setTimeout(() => {
      for (const voice of this.voices) {
        voice.lfo.dispose();
        voice.synth.dispose();
      }
      this.voices = [];
    }, 6000);
  }

  dispose(): void {
    for (const voice of this.voices) {
      voice.lfo.stop();
      voice.lfo.dispose();
      voice.synth.dispose();
    }
    this.voices = [];
    this.output.dispose();
  }
}
