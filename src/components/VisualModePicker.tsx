import { useStore } from '../state/store';
import type { VisualMode } from '../state/types';

const MODES: { id: VisualMode; label: string }[] = [
  { id: 'cymatics', label: 'Cymatics' },
  { id: 'phyllotaxis', label: 'Phyllotaxis' },
  { id: 'sacredGeometry', label: 'Sacred' },
];

export function VisualModePicker() {
  const mode = useStore((s) => s.visualMode);
  const setMode = useStore((s) => s.setVisualMode);

  return (
    <div className="flex gap-1">
      {MODES.map((m) => (
        <button
          key={m.id}
          onClick={() => setMode(m.id)}
          className={`px-3 py-1 text-xs rounded-full transition-colors ${
            mode === m.id
              ? 'bg-white/20 text-white'
              : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/70'
          }`}
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}
