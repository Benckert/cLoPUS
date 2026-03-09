import { useStore } from '../state/store';
import { VisualModePicker } from './VisualModePicker';
import { PalettePicker } from './PalettePicker';
import { ShareButton } from './ShareButton';
import { useNavigate } from 'react-router-dom';

export function Toolbar() {
  const showToolbar = useStore((s) => s.showToolbar);
  const navigate = useNavigate();

  if (!showToolbar) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-30 flex justify-center p-3">
      <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-black/30 backdrop-blur-md border border-white/10">
        <VisualModePicker />
        <div className="w-px h-4 bg-white/10" />
        <PalettePicker />
        <div className="w-px h-4 bg-white/10" />
        <ShareButton />
        <div className="w-px h-4 bg-white/10" />
        <button
          onClick={() => navigate('/presets')}
          className="px-3 py-1 text-xs rounded-full bg-white/5 text-white/50
                     hover:bg-white/10 hover:text-white/70 transition-colors"
        >
          Presets
        </button>
      </div>
    </div>
  );
}
