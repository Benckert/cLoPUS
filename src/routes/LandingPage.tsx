import { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CymaticsMode } from '../visual/modes/CymaticsMode';
import { PALETTES } from '../visual/palettes';
import type { AnalysisData, AureaParams } from '../state/types';

const DEMO_PARAMS: AureaParams = {
  warmth: 0.5, tension: 0.2, density: 0.4,
  movement: 0.3, chaos: 0.15, space: 0.6,
};

const SILENT_ANALYSIS: AnalysisData = {
  fft: new Float32Array(1024),
  amplitude: 0.3,
  spectralCentroid: 0.4,
  bassEnergy: 0.25,
  midEnergy: 0.2,
  highEnergy: 0.15,
  onsetDetected: false,
};

export function LandingPage() {
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;

    const mode = new CymaticsMode(canvas);
    const palette = PALETTES.cosmos;

    const tick = () => {
      const time = performance.now() / 1000;
      // Slow LFO to animate the demo
      const params = {
        ...DEMO_PARAMS,
        warmth: 0.5 + Math.sin(time * 0.1) * 0.2,
        movement: 0.3 + Math.sin(time * 0.07) * 0.15,
      };
      const analysis = {
        ...SILENT_ANALYSIS,
        amplitude: 0.25 + Math.sin(time * 0.3) * 0.1,
        bassEnergy: 0.2 + Math.sin(time * 0.15) * 0.1,
      };
      mode.render(params, analysis, palette, time);
      animRef.current = requestAnimationFrame(tick);
    };
    animRef.current = requestAnimationFrame(tick);

    const handleResize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', handleResize);
      mode.dispose();
    };
  }, []);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black">
      <canvas ref={canvasRef} className="absolute inset-0" />
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
        <h1 className="text-6xl md:text-8xl font-extralight text-white/90 tracking-[0.3em] mb-4">
          AUREA
        </h1>
        <p className="text-sm md:text-base text-white/40 mb-12 tracking-wider">
          Generative audio-visual experience
        </p>
        <button
          onClick={() => navigate('/presets')}
          className="px-8 py-3 text-sm tracking-widest uppercase text-white/80
                     border border-white/20 rounded-full
                     hover:bg-white/10 hover:border-white/40 transition-all duration-500"
        >
          Enter
        </button>
      </div>
    </div>
  );
}
