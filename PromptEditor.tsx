import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { QUICK_TAGS } from '../data/topics';

const PART_TAGS: Record<number, keyof typeof QUICK_TAGS> = {
  1: 'scene',
  2: 'camera',
  3: 'lighting',
  4: 'vegetation',
  5: 'color',
  6: 'tech',
  7: 'mood',
};

export function PromptEditor() {
  const { promptParts, togglePart, updatePartContent, addTagTopart, buildPreview } = useApp();
  const [expandedPart, setExpandedPart] = useState<number | null>(1);
  
  const preview = buildPreview();
  
  return (
    <section className="space-y-3">
      <label className="section-label">Prompt Editor — 7 Parts</label>
      <div className="glass-card overflow-hidden">
        <div className="divide-y divide-white/5">
          {promptParts.map((part) => {
            const isExpanded = expandedPart === part.id;
            const tags = QUICK_TAGS[PART_TAGS[part.id]] || [];
            
            return (
              <div
                key={part.id}
                className={`transition-all duration-200 ${part.enabled ? 'bg-white/[0.02]' : 'opacity-50'}`}
              >
                {/* Header */}
                <div
                  className="flex items-center gap-3 p-4 cursor-pointer hover:bg-white/[0.02] transition-colors"
                  onClick={() => setExpandedPart(isExpanded ? null : part.id)}
                >
                  {/* Toggle */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      togglePart(part.id);
                    }}
                    className={`w-10 h-5 rounded-full relative transition-all duration-200 ${
                      part.enabled
                        ? 'bg-amber-500/30 border border-amber-500/50'
                        : 'bg-white/10 border border-white/20'
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 w-4 h-4 rounded-full transition-all duration-200 ${
                        part.enabled
                          ? 'left-5 bg-amber-400'
                          : 'left-0.5 bg-gray-500'
                      }`}
                    />
                  </button>
                  
                  {/* Name */}
                  <span className={`flex-1 text-sm font-medium transition-colors ${
                    part.enabled ? 'text-gray-200' : 'text-gray-500'
                  }`}>
                    {part.name}
                  </span>
                  
                  {/* Expand indicator */}
                  <span className={`text-gray-500 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}>
                    ▼
                  </span>
                </div>
                
                {/* Body */}
                <div className={`overflow-hidden transition-all duration-300 ${isExpanded ? 'max-h-[500px]' : 'max-h-0'}`}>
                  <div className="px-4 pb-4 space-y-3">
                    <textarea
                      value={part.content}
                      onChange={(e) => updatePartContent(part.id, e.target.value)}
                      rows={3}
                      className="input-field w-full resize-y min-h-[80px] text-sm leading-relaxed"
                      placeholder={`Enter ${part.name.toLowerCase()} details...`}
                    />
                    
                    {/* Quick Tags */}
                    {tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {tags.map((tag) => (
                          <button
                            key={tag.label}
                            onClick={() => addTagTopart(part.id, tag.text)}
                            className="px-2.5 py-1 rounded-full text-[11px] bg-white/5 text-gray-400 border border-white/10 hover:border-amber-500/30 hover:text-amber-300 hover:bg-amber-500/10 transition-all duration-200"
                          >
                            + {tag.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Preview */}
        <div className="border-t border-white/5 p-4">
          <label className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 mb-2 block">
            Live Preview
          </label>
          <div className="p-4 rounded-lg bg-black/40 border border-white/5 text-xs text-gray-400 leading-relaxed italic min-h-[60px] max-h-[120px] overflow-y-auto scrollbar-thin">
            {preview || 'Select options above to preview your prompt...'}
          </div>
        </div>
      </div>
    </section>
  );
}
