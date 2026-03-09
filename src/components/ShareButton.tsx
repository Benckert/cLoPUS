import { useState, useCallback } from 'react';
import { useStore } from '../state/store';
import { encodeState } from '../seed/encoder';

export function ShareButton() {
  const [copied, setCopied] = useState(false);
  const params = useStore((s) => s.params);
  const visualMode = useStore((s) => s.visualMode);
  const colorPalette = useStore((s) => s.colorPalette);
  const seed = useStore((s) => s.seed);

  const handleShare = useCallback(async () => {
    const encoded = encodeState({ params, visualMode, colorPalette, seed });
    const url = `${window.location.origin}/s/${encoded}`;

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      const input = document.createElement('input');
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [params, visualMode, colorPalette, seed]);

  return (
    <button
      onClick={handleShare}
      className="px-3 py-1 text-xs rounded-full bg-white/5 text-white/50
                 hover:bg-white/10 hover:text-white/70 transition-colors"
    >
      {copied ? 'Copied!' : 'Share'}
    </button>
  );
}
