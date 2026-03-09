export interface Scale {
  name: string;
  intervals: number[];
}

export const SCALES: Scale[] = [
  { name: 'major', intervals: [0, 2, 4, 5, 7, 9, 11] },
  { name: 'minor', intervals: [0, 2, 3, 5, 7, 8, 10] },
  { name: 'dorian', intervals: [0, 2, 3, 5, 7, 9, 10] },
  { name: 'mixolydian', intervals: [0, 2, 4, 5, 7, 9, 10] },
  { name: 'pentatonic', intervals: [0, 2, 4, 7, 9] },
  { name: 'minorPentatonic', intervals: [0, 3, 5, 7, 10] },
  { name: 'wholeTone', intervals: [0, 2, 4, 6, 8, 10] },
  { name: 'chromatic', intervals: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] },
];

export function getScaleForTension(tension: number): Scale {
  if (tension < 0.15) return SCALES[0]; // major
  if (tension < 0.3) return SCALES[4]; // pentatonic
  if (tension < 0.45) return SCALES[3]; // mixolydian
  if (tension < 0.6) return SCALES[2]; // dorian
  if (tension < 0.75) return SCALES[1]; // minor
  if (tension < 0.9) return SCALES[6]; // whole tone
  return SCALES[7]; // chromatic
}

export function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export function getScaleNote(
  scale: Scale,
  degree: number,
  baseOctave: number = 3,
): number {
  const octaveOffset = Math.floor(degree / scale.intervals.length);
  const noteIndex = ((degree % scale.intervals.length) + scale.intervals.length) % scale.intervals.length;
  return (baseOctave + octaveOffset) * 12 + scale.intervals[noteIndex];
}
