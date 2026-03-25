import { useApp } from '../context/AppContext';
import { VIEWS } from '../data/topics';

const VEGETATION_OPTIONS = [
  { value: 'extreme overgrowth — vines have consumed the entire facade, roots splitting concrete, ivy blanket wall-to-wall', label: 'Extreme' },
  { value: 'heavy vegetation — most surfaces covered, structural damage visible, wild growth dominant', label: 'Heavy' },
  { value: 'medium overgrowth — patches of vegetation with visible decay, nature and structure competing', label: 'Medium' },
  { value: 'light overgrowth — scattered moss, creeping plants, early stages of nature reclaiming', label: 'Light' },
];

const CAMERA_ANGLE_OPTIONS = [
  { value: 'extreme ground-level, lens at grass height, blades of grass in extreme foreground bokeh, building looming behind', label: 'Ground Level' },
  { value: 'waist-height perspective, camera pushing slowly through tall grass and wild weeds toward building', label: 'Waist Height' },
  { value: 'eye-level steady approach through dense vegetation, full building facade revealed ahead', label: 'Eye Level' },
  { value: 'slight low-angle through wildflowers and moss, intimate and immersive feel', label: 'Slight Low' },
];

const WEATHER_OPTIONS = [
  { value: 'heavy overcast sky, flat diffused grey light, no harsh shadows, moody atmospheric depth', label: 'Overcast' },
  { value: 'harsh afternoon sun, dappled light breaking through foliage, high contrast shafts of light', label: 'Sunny' },
  { value: 'magic hour golden light, long warm shadows, amber and amber-orange glow filtering through leaves', label: 'Golden Hour' },
  { value: 'dramatic storm approaching, dark anvil clouds, pre-storm tension, electric atmosphere', label: 'Stormy' },
  { value: 'thick low fog, ethereal mist rolling through vegetation, visibility under 30 feet', label: 'Foggy' },
  { value: 'blue hour twilight, sky fading from deep blue to near black, last ambient light', label: 'Twilight' },
];

export function ViewSelector() {
  const { view, setView, vegetation, setVegetation, cameraAngle, setCameraAngle, weather, setWeather } = useApp();
  const isExterior = view === 'Overgrown Exterior';
  
  return (
    <section className="space-y-3">
      <label className="section-label">View / Room</label>
      <div className="glass-card overflow-hidden">
        <div className="p-4 overflow-x-auto scrollbar-thin">
          <div className="flex gap-1.5 min-w-max p-1 bg-black/30 rounded-lg">
            {VIEWS.map((v) => (
              <button
                key={v.id}
                onClick={() => setView(v.name)}
                className={`px-3 py-2 rounded-md text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                  view === v.name
                    ? v.isExterior
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      : 'bg-white/10 text-white shadow-lg'
                    : 'text-gray-400 hover:text-gray-300 hover:bg-white/5'
                }`}
              >
                {v.icon} {v.name}
              </button>
            ))}
          </div>
        </div>
        
        {isExterior && (
          <div className="p-4 pt-0 grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-white/5 mt-4">
            <div className="space-y-2">
              <label className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                Vegetation Level
              </label>
              <select
                value={vegetation}
                onChange={(e) => setVegetation(e.target.value)}
                className="select-field"
              >
                {VEGETATION_OPTIONS.map((opt) => (
                  <option key={opt.label} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                Camera Angle
              </label>
              <select
                value={cameraAngle}
                onChange={(e) => setCameraAngle(e.target.value)}
                className="select-field"
              >
                {CAMERA_ANGLE_OPTIONS.map((opt) => (
                  <option key={opt.label} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                Weather / Light
              </label>
              <select
                value={weather}
                onChange={(e) => setWeather(e.target.value)}
                className="select-field"
              >
                {WEATHER_OPTIONS.map((opt) => (
                  <option key={opt.label} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
