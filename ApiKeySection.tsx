import { useState } from 'react';
import { useApp } from '../context/AppContext';

export function ApiKeySection() {
  const { apiKey, setApiKey, showToast } = useApp();
  const [inputKey, setInputKey] = useState(apiKey);
  const [showKey, setShowKey] = useState(false);
  
  const handleSave = () => {
    if (!inputKey.trim()) {
      showToast('Enter a key');
      return;
    }
    setApiKey(inputKey.trim());
    showToast('API key saved');
  };
  
  return (
    <div className="glass-card p-4">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-xs font-medium text-gray-400 whitespace-nowrap">
          Anthropic API Key
        </span>
        <div className="flex-1 min-w-[200px] relative">
          <input
            type={showKey ? 'text' : 'password'}
            value={inputKey}
            onChange={(e) => setInputKey(e.target.value)}
            placeholder="sk-ant-api03-..."
            className="input-field w-full pr-10"
          />
          <button
            onClick={() => setShowKey(!showKey)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
          >
            {showKey ? '🙈' : '👁️'}
          </button>
        </div>
        <button onClick={handleSave} className="btn-secondary text-sm">
          Save
        </button>
        {apiKey && (
          <span className="text-xs font-medium text-emerald-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Active
          </span>
        )}
      </div>
    </div>
  );
}
