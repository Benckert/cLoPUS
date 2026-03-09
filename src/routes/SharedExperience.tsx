import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../state/store';
import { decodeState } from '../seed/encoder';

export function SharedExperience() {
  const { seed } = useParams<{ seed: string }>();
  const navigate = useNavigate();
  const setAllParams = useStore((s) => s.setAllParams);
  const setVisualMode = useStore((s) => s.setVisualMode);
  const setColorPalette = useStore((s) => s.setColorPalette);
  const setSeed = useStore((s) => s.setSeed);

  useEffect(() => {
    if (!seed) {
      navigate('/');
      return;
    }

    try {
      const state = decodeState(seed);
      setAllParams(state.params);
      setVisualMode(state.visualMode);
      setColorPalette(state.colorPalette);
      setSeed(state.seed);
      navigate('/studio', { replace: true });
    } catch {
      console.error('Invalid seed URL');
      navigate('/');
    }
  }, [seed, navigate, setAllParams, setVisualMode, setColorPalette, setSeed]);

  return (
    <div className="w-screen h-screen bg-black flex items-center justify-center">
      <p className="text-white/40 text-sm">Loading experience...</p>
    </div>
  );
}
