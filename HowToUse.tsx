import { useState } from 'react';

export function HowToUse() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <section className="space-y-2">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 glass-card hover:bg-white/[0.03] transition-colors"
      >
        <span className="section-label mb-0">📘 How to Use</span>
        <span className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
          ▼
        </span>
      </button>
      
      {isOpen && (
        <div className="glass-card p-5 space-y-4 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-amber-400 font-semibold mb-3 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-amber-500/20 text-xs flex items-center justify-center">1</span>
                Setup
              </h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• Add your Anthropic API key (optional for AI generation)</li>
                <li>• Select your target platform (Sora, Kling, Veo 3, etc.)</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-amber-400 font-semibold mb-3 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-amber-500/20 text-xs flex items-center justify-center">2</span>
                Configure
              </h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• Choose location type (Hospital, House, Villa, etc.)</li>
                <li>• Select camera style and mood</li>
                <li>• Pick a viral hook or write your own</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-emerald-400 font-semibold mb-3 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-xs flex items-center justify-center">3</span>
                Customize
              </h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• Use presets for quick styles (Cinematic, Horror, etc.)</li>
                <li>• Edit individual prompt parts in the editor</li>
                <li>• Add quick tags with one click</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-emerald-400 font-semibold mb-3 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-xs flex items-center justify-center">4</span>
                Generate
              </h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• Click "Generate with AI" for enhanced prompts</li>
                <li>• Or "Build Prompt Only" for manual generation</li>
                <li>• Copy individual sections or download all</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-4 border-t border-white/5">
            <h3 className="text-purple-400 font-semibold mb-3">🎯 Output Includes</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
              <span className="px-3 py-2 rounded-lg bg-amber-500/10 text-amber-300 text-center">🎬 Video Prompt</span>
              <span className="px-3 py-2 rounded-lg bg-pink-500/10 text-pink-300 text-center">🖼️ Thumbnail Prompt</span>
              <span className="px-3 py-2 rounded-lg bg-purple-500/10 text-purple-300 text-center">🎙️ Voiceover Script</span>
              <span className="px-3 py-2 rounded-lg bg-cyan-500/10 text-cyan-300 text-center">🎞️ Scene Breakdown</span>
              <span className="px-3 py-2 rounded-lg bg-green-500/10 text-green-300 text-center">📝 Viral Title</span>
              <span className="px-3 py-2 rounded-lg bg-blue-500/10 text-blue-300 text-center">📄 SEO Description</span>
              <span className="px-3 py-2 rounded-lg bg-blue-500/10 text-blue-300 text-center">📘 FB Hashtags</span>
              <span className="px-3 py-2 rounded-lg bg-red-500/10 text-red-300 text-center">▶️ YT Hashtags</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
