import { useNavigate } from 'react-router-dom';
import { useStore } from '../state/store';
import { getAllPresets } from '../presets/presetLoader';
import { PresetCard } from '../components/PresetCard';

export function PresetSelector() {
  const navigate = useNavigate();
  const loadPreset = useStore((s) => s.loadPreset);
  const activePresetId = useStore((s) => s.activePresetId);
  const presets = getAllPresets();

  const handleSelect = (preset: ReturnType<typeof getAllPresets>[0]) => {
    loadPreset(preset);
    navigate('/studio');
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate('/')}
          className="text-white/30 text-sm hover:text-white/60 transition-colors mb-8 block"
        >
          &larr; Back
        </button>

        <h2 className="text-3xl font-extralight tracking-wider mb-2">
          Choose an Experience
        </h2>
        <p className="text-white/40 text-sm mb-8">
          Select a preset to begin, or create your own in the studio.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {presets.map((preset) => (
            <PresetCard
              key={preset.id}
              preset={preset}
              isActive={activePresetId === preset.id}
              onClick={() => handleSelect(preset)}
            />
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => navigate('/studio')}
            className="text-white/30 text-sm hover:text-white/60 transition-colors"
          >
            Skip to Studio &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}
