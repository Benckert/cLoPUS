import { useRef, useEffect } from 'react';
import { VisualEngine } from '../visual/VisualEngine';
import { useStore } from '../state/store';
import type { AudioEngine } from '../audio/AudioEngine';

export function useVisualEngine(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  audioEngineRef: React.RefObject<AudioEngine | null>,
) {
  const engineRef = useRef<VisualEngine | null>(null);
  const params = useStore((s) => s.params);
  const visualMode = useStore((s) => s.visualMode);
  const colorPalette = useStore((s) => s.colorPalette);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const onFrame = () => {
      audioEngineRef.current?.updateAnalysis();
    };

    const engine = new VisualEngine(canvas, params, onFrame);
    engineRef.current = engine;
    engine.start();

    return () => {
      engine.dispose();
      engineRef.current = null;
    };
    // Only reinit on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    engineRef.current?.updateParams(params);
  }, [params]);

  useEffect(() => {
    engineRef.current?.setMode(visualMode);
  }, [visualMode]);

  useEffect(() => {
    engineRef.current?.setPalette(colorPalette);
  }, [colorPalette]);

  return engineRef;
}
