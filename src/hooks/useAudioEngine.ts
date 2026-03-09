import { useRef, useEffect } from 'react';
import { AudioEngine } from '../audio/AudioEngine';
import { useStore } from '../state/store';

export function useAudioEngine() {
  const engineRef = useRef<AudioEngine | null>(null);
  const params = useStore((s) => s.params);
  const isPlaying = useStore((s) => s.isPlaying);
  const masterVolume = useStore((s) => s.masterVolume);
  const seed = useStore((s) => s.seed);

  useEffect(() => {
    const engine = new AudioEngine(seed);
    engineRef.current = engine;
    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, [seed]);

  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;
    if (isPlaying) {
      engine.start().catch(console.error);
    } else {
      engine.stop();
    }
  }, [isPlaying]);

  useEffect(() => {
    engineRef.current?.updateParams(params);
  }, [params]);

  useEffect(() => {
    engineRef.current?.setVolume(masterVolume);
  }, [masterVolume]);

  return engineRef;
}
