import { useApp } from '../context/AppContext';

export function Header() {
  const { randomizeAll } = useApp();
  
  return (
    <header className="relative py-10 md:py-12 border-b border-white/5">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 via-transparent to-emerald-500/5 animate-pulse" />
      
      <div className="relative flex flex-col md:flex-row md:items-start md:justify-between gap-6">
        <div>
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-white tracking-tight">
            Abandoned <span className="italic text-amber-400">Explorer</span>
          </h1>
          <p className="mt-2 text-gray-500 text-sm md:text-base font-light tracking-wide">
            Generate hyper-realistic AI video prompts for abandoned places content
          </p>
        </div>
        
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            500+ Topics
          </span>
          <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/5 text-gray-400 border border-white/10">
            9 Views
          </span>
          <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/5 text-gray-400 border border-white/10">
            AI Powered
          </span>
          <button
            onClick={randomizeAll}
            className="ml-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 border border-purple-500/30 hover:border-purple-400/50 transition-all hover:scale-105 active:scale-95"
          >
            🎲 Randomize All
          </button>
        </div>
      </div>
    </header>
  );
}
