import { useApp } from '../context/AppContext';
import { PLATFORMS } from '../data/topics';

export function PlatformSelector() {
  const { platform, setPlatform } = useApp();
  
  return (
    <section className="space-y-2">
      <label className="section-label">Platform</label>
      <div className="flex flex-wrap gap-2">
        {PLATFORMS.map((p) => (
          <button
            key={p}
            onClick={() => setPlatform(p)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              platform === p
                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 shadow-lg shadow-emerald-500/10'
                : 'bg-white/5 text-gray-400 border border-white/10 hover:border-white/20 hover:text-gray-300'
            }`}
          >
            {p}
          </button>
        ))}
      </div>
    </section>
  );
}
