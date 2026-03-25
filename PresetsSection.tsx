import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PRESETS } from '../data/topics';

export function PresetsSection() {
  const { applyPreset } = useApp();
  const [activePreset, setActivePreset] = useState<string | null>(null);
  
  const presetNames = Object.keys(PRESETS);
  
  const handleApply = (name: string) => {
    setActivePreset(name);
    applyPreset(name);
  };
  
  return (
    <section className="space-y-2">
      <label className="section-label">Presets</label>
      <div className="flex flex-wrap gap-2">
        {presetNames.map((name) => (
          <button
            key={name}
            onClick={() => handleApply(name)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              activePreset === name
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow-lg shadow-amber-500/10'
                : 'bg-white/5 text-gray-400 border border-white/10 hover:border-white/20 hover:text-gray-300'
            }`}
          >
            {name}
          </button>
        ))}
      </div>
    </section>
  );
}
