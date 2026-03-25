import { useApp } from '../context/AppContext';
import { HOOKS } from '../data/topics';

export function HooksSection() {
  const { hook, setHook } = useApp();
  
  return (
    <section className="space-y-2">
      <label className="section-label">Viral Hooks</label>
      <div className="glass-card p-4 space-y-4">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
            Opening Hooks
          </span>
          <div className="flex flex-wrap gap-2 mt-2">
            {HOOKS.opening.map((h) => (
              <button
                key={h}
                onClick={() => setHook(h)}
                className={`px-3 py-1.5 rounded-full text-xs transition-all duration-200 ${
                  hook === h
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    : 'bg-white/5 text-gray-400 border border-white/10 hover:border-white/20 hover:text-gray-300'
                }`}
              >
                {h}
              </button>
            ))}
          </div>
        </div>
        
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
            Question Hooks
          </span>
          <div className="flex flex-wrap gap-2 mt-2">
            {HOOKS.question.map((h) => (
              <button
                key={h}
                onClick={() => setHook(h)}
                className={`px-3 py-1.5 rounded-full text-xs transition-all duration-200 ${
                  hook === h
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    : 'bg-white/5 text-gray-400 border border-white/10 hover:border-white/20 hover:text-gray-300'
                }`}
              >
                {h}
              </button>
            ))}
          </div>
        </div>
        
        <div>
          <input
            type="text"
            value={hook}
            onChange={(e) => setHook(e.target.value)}
            placeholder="Selected hook or type your own..."
            className="input-field w-full"
          />
        </div>
      </div>
    </section>
  );
}
