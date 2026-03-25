import { useApp } from '../context/AppContext';

export function Toast() {
  const { toast } = useApp();
  
  if (!toast) return null;
  
  return (
    <div className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${
      toast ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
    }`}>
      <div className="px-4 py-3 rounded-lg bg-gray-800/95 backdrop-blur-lg border border-white/10 shadow-2xl shadow-black/50 text-white text-sm font-medium">
        {toast}
      </div>
    </div>
  );
}
