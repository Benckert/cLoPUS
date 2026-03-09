import { useRef, useCallback } from 'react';
import { useStore } from '../state/store';
import { useAudioEngine } from '../hooks/useAudioEngine';
import { useVisualEngine } from '../hooks/useVisualEngine';
import { GlyphContainer } from '../glyphs/GlyphContainer';
import { Toolbar } from '../components/Toolbar';

export function Studio() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isPlaying = useStore((s) => s.isPlaying);
  const setPlaying = useStore((s) => s.setPlaying);

  const audioEngineRef = useAudioEngine();
  useVisualEngine(canvasRef, audioEngineRef);

  const handleStart = useCallback(() => {
    setPlaying(true);
  }, [setPlaying]);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black">
      <canvas ref={canvasRef} className="absolute inset-0" />

      {!isPlaying && (
        <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <button
            onClick={handleStart}
            className="px-10 py-4 text-sm tracking-widest uppercase text-white/80
                       border border-white/20 rounded-full
                       hover:bg-white/10 hover:border-white/40 transition-all duration-500"
          >
            Tap to Begin
          </button>
        </div>
      )}

      <Toolbar />
      <GlyphContainer />
    </div>
  );
}
