import { useApp } from '../context/AppContext';
import { CAMERA_STYLES, MOODS } from '../data/topics';

export function CameraAndMood() {
  const { cameraStyle, setCameraStyle, mood, setMood } = useApp();
  
  return (
    <section className="space-y-3">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Camera Style */}
        <div className="space-y-2">
          <label className="section-label">Camera Style</label>
          <div className="glass-card p-3 space-y-1.5 max-h-[320px] overflow-y-auto scrollbar-thin">
            {CAMERA_STYLES.map((style) => (
              <button
                key={style.id}
                onClick={() => setCameraStyle(style.id)}
                className={`w-full text-left p-3 rounded-lg transition-all duration-200 group ${
                  cameraStyle === style.id
                    ? 'bg-amber-500/15 border border-amber-500/30'
                    : 'bg-white/5 border border-transparent hover:border-white/10'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-medium text-sm ${cameraStyle === style.id ? 'text-amber-300' : 'text-gray-300'}`}>
                    {style.name}
                  </span>
                  {cameraStyle === style.id && (
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-1">{style.desc}</p>
              </button>
            ))}
          </div>
        </div>
        
        {/* Mood */}
        <div className="space-y-2">
          <label className="section-label">Mood / Atmosphere</label>
          <div className="glass-card p-3 space-y-1.5 max-h-[320px] overflow-y-auto scrollbar-thin">
            {MOODS.map((m) => (
              <button
                key={m.id}
                onClick={() => setMood(m.id)}
                className={`w-full text-left p-3 rounded-lg transition-all duration-200 group ${
                  mood === m.id
                    ? `bg-${m.color}-500/15 border border-${m.color}-500/30`
                    : 'bg-white/5 border border-transparent hover:border-white/10'
                }`}
                style={{
                  backgroundColor: mood === m.id ? `rgb(var(--color-${m.color}) / 0.15)` : undefined,
                  borderColor: mood === m.id ? `rgb(var(--color-${m.color}) / 0.3)` : undefined,
                }}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-medium text-sm ${
                    mood === m.id 
                      ? m.color === 'blue' ? 'text-blue-300'
                        : m.color === 'red' ? 'text-red-300'
                        : m.color === 'purple' ? 'text-purple-300'
                        : m.color === 'green' ? 'text-emerald-300'
                        : 'text-orange-300'
                      : 'text-gray-300'
                  }`}>
                    {m.name}
                  </span>
                  {mood === m.id && (
                    <span className={`w-2 h-2 rounded-full ${
                      m.color === 'blue' ? 'bg-blue-400'
                        : m.color === 'red' ? 'bg-red-400'
                        : m.color === 'purple' ? 'bg-purple-400'
                        : m.color === 'green' ? 'bg-emerald-400'
                        : 'bg-orange-400'
                    }`} />
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-1">{m.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
