import * as Tone from 'tone';
import type { AudioSettings } from './parameterMapping';

export class EffectsChain {
  readonly filter: Tone.Filter;
  readonly reverb: Tone.Reverb;
  readonly delay: Tone.FeedbackDelay;
  readonly chorus: Tone.Chorus;
  readonly distortion: Tone.Distortion;
  readonly compressor: Tone.Compressor;
  readonly input: Tone.Gain;
  readonly output: Tone.Gain;
  private lastDecay = 4;

  constructor() {
    this.input = new Tone.Gain(1);
    this.filter = new Tone.Filter({ frequency: 2000, type: 'lowpass', rolloff: -12 });
    this.chorus = new Tone.Chorus({ frequency: 0.5, delayTime: 3.5, depth: 0.5 }).start();
    this.distortion = new Tone.Distortion({ distortion: 0, wet: 0 });
    this.delay = new Tone.FeedbackDelay({ delayTime: 0.4, feedback: 0.3, wet: 0.2 });
    this.reverb = new Tone.Reverb({ decay: 4, wet: 0.4 });
    this.compressor = new Tone.Compressor({ threshold: -20, ratio: 4 });
    this.output = new Tone.Gain(1);

    this.input.chain(
      this.filter,
      this.chorus,
      this.distortion,
      this.delay,
      this.reverb,
      this.compressor,
      this.output,
    );
  }

  update(settings: AudioSettings): void {
    this.filter.frequency.rampTo(settings.filterCutoff, 0.1);
    this.filter.Q.rampTo(settings.filterResonance, 0.1);

    if (Math.abs(settings.reverbDecay - this.lastDecay) > 0.5) {
      this.lastDecay = settings.reverbDecay;
      this.reverb.decay = settings.reverbDecay;
    }
    this.reverb.wet.rampTo(settings.reverbWet, 0.1);

    this.delay.delayTime.rampTo(Math.min(settings.delayTime, 1.5), 0.1);
    this.delay.feedback.rampTo(settings.delayFeedback, 0.1);

    this.distortion.distortion = settings.distortionAmount;
    this.distortion.wet.rampTo(settings.distortionAmount > 0.01 ? 0.5 : 0, 0.1);

    this.chorus.frequency.rampTo(settings.lfoRate * 0.5, 0.1);
  }

  connect(destination: Tone.InputNode): void {
    this.output.connect(destination);
  }

  dispose(): void {
    this.input.dispose();
    this.filter.dispose();
    this.chorus.dispose();
    this.distortion.dispose();
    this.delay.dispose();
    this.reverb.dispose();
    this.compressor.dispose();
    this.output.dispose();
  }
}
