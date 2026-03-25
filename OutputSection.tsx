import { useApp } from '../context/AppContext';

interface OutputBlockProps {
  id: string;
  label: string;
  icon: string;
  color: 'gold' | 'green' | 'blue' | 'purple' | 'pink';
  content: string;
  onCopy: () => void;
}

function OutputBlock({ label, icon, color, content, onCopy }: OutputBlockProps) {
  const colorClasses = {
    gold: 'text-amber-400',
    green: 'text-emerald-400',
    blue: 'text-blue-400',
    purple: 'text-purple-400',
    pink: 'text-pink-400',
  };
  
  return (
    <div className="rounded-lg overflow-hidden border border-white/10 bg-white/[0.02]">
      <div className="flex items-center justify-between px-4 py-2.5 bg-white/5 border-b border-white/5">
        <span className={`text-[10px] font-bold uppercase tracking-wider flex items-center gap-2 ${colorClasses[color]}`}>
          {icon} {label}
        </span>
        <button
          onClick={onCopy}
          className="text-xs text-gray-500 hover:text-gray-300 transition-colors px-2 py-1 rounded hover:bg-white/5"
        >
          Copy
        </button>
      </div>
      <div className="p-4 text-sm text-gray-300 leading-relaxed whitespace-pre-wrap bg-black/20 min-h-[60px] max-h-[200px] overflow-y-auto scrollbar-thin">
        {content || <span className="text-gray-500 italic">Will appear after generating...</span>}
      </div>
    </div>
  );
}

export function OutputSection() {
  const { output, showToast } = useApp();
  
  if (!output) return null;
  
  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      showToast(`${label} copied`);
    });
  };
  
  const copyAll = () => {
    const sections = [
      ['VIDEO PROMPT', output.videoPrompt],
      ['THUMBNAIL PROMPT', output.thumbnailPrompt],
      ['VOICEOVER SCRIPT', output.voiceoverScript],
      ['TITLE', output.title],
      ['DESCRIPTION', output.description],
      ['FACEBOOK HASHTAGS', output.fbHashtags],
      ['YOUTUBE HASHTAGS', output.ytHashtags],
    ];
    
    if (output.scenes && output.scenes.length > 0) {
      const scenesText = output.scenes.map(s => 
        `Scene ${s.sceneNumber} (${s.duration})\n${s.description}\nCamera: ${s.cameraDirection}\nAudio: ${s.audioNotes}`
      ).join('\n\n');
      sections.push(['SCENE BREAKDOWN', scenesText]);
    }
    
    const fullText = `ABANDONED EXPLORER PRO - GENERATED OUTPUT\n${'═'.repeat(45)}\n\n` +
      sections.map(([label, content]) => `[ ${label} ]\n${content}`).join('\n\n─────────────────────────────────\n\n');
    
    navigator.clipboard.writeText(fullText).then(() => {
      showToast('All content copied');
    });
  };
  
  const downloadTxt = () => {
    const sections = [
      ['VIDEO PROMPT', output.videoPrompt],
      ['THUMBNAIL PROMPT', output.thumbnailPrompt],
      ['VOICEOVER SCRIPT', output.voiceoverScript],
      ['TITLE', output.title],
      ['DESCRIPTION', output.description],
      ['FACEBOOK HASHTAGS', output.fbHashtags],
      ['YOUTUBE HASHTAGS', output.ytHashtags],
    ];
    
    if (output.scenes && output.scenes.length > 0) {
      const scenesText = output.scenes.map(s => 
        `Scene ${s.sceneNumber} (${s.duration})\n${s.description}\nCamera: ${s.cameraDirection}\nAudio: ${s.audioNotes}`
      ).join('\n\n');
      sections.push(['SCENE BREAKDOWN', scenesText]);
    }
    
    const fullText = `ABANDONED EXPLORER PRO - GENERATED OUTPUT\n${'═'.repeat(45)}\n\n` +
      sections.map(([label, content]) => `[ ${label} ]\n${content}`).join('\n\n─────────────────────────────────\n\n');
    
    const blob = new Blob([fullText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'abandoned-explorer-output.txt';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Downloaded');
  };
  
  return (
    <div className="glass-card overflow-hidden animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between p-5 border-b border-white/5 bg-gradient-to-r from-amber-500/5 to-emerald-500/5">
        <h2 className="font-display text-xl font-medium text-white">
          Generated <span className="italic text-amber-400">Output</span>
        </h2>
        <div className="flex gap-2">
          <button onClick={copyAll} className="btn-ghost text-sm">
            📋 Copy All
          </button>
          <button onClick={downloadTxt} className="btn-ghost text-sm">
            ⬇ Download .txt
          </button>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-5 space-y-4">
        <OutputBlock
          id="video"
          label="Video Prompt"
          icon="🎬"
          color="gold"
          content={output.videoPrompt}
          onCopy={() => copyToClipboard(output.videoPrompt, 'Video prompt')}
        />
        
        <OutputBlock
          id="thumbnail"
          label="Thumbnail Prompt"
          icon="🖼️"
          color="pink"
          content={output.thumbnailPrompt}
          onCopy={() => copyToClipboard(output.thumbnailPrompt, 'Thumbnail prompt')}
        />
        
        <OutputBlock
          id="voiceover"
          label="Voiceover Script"
          icon="🎙️"
          color="purple"
          content={output.voiceoverScript}
          onCopy={() => copyToClipboard(output.voiceoverScript, 'Voiceover script')}
        />
        
        {/* Scene Breakdown */}
        {output.scenes && output.scenes.length > 0 && (
          <div className="rounded-lg overflow-hidden border border-white/10 bg-white/[0.02]">
            <div className="flex items-center justify-between px-4 py-2.5 bg-white/5 border-b border-white/5">
              <span className="text-[10px] font-bold uppercase tracking-wider flex items-center gap-2 text-cyan-400">
                🎞️ Scene Breakdown
              </span>
            </div>
            <div className="p-4 space-y-3 bg-black/20">
              {output.scenes.map((scene) => (
                <div key={scene.sceneNumber} className="p-3 rounded-lg bg-white/5 border border-white/5">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-7 h-7 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-bold flex items-center justify-center">
                      {scene.sceneNumber}
                    </span>
                    <span className="text-xs text-gray-500 font-mono">{scene.duration}</span>
                  </div>
                  <p className="text-sm text-gray-300 mb-2">{scene.description}</p>
                  <div className="flex flex-wrap gap-4 text-xs">
                    <span className="text-gray-500">📷 <span className="text-gray-400">{scene.cameraDirection}</span></span>
                    <span className="text-gray-500">🔊 <span className="text-gray-400">{scene.audioNotes}</span></span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        <OutputBlock
          id="title"
          label="Title"
          icon="📝"
          color="green"
          content={output.title}
          onCopy={() => copyToClipboard(output.title, 'Title')}
        />
        
        <OutputBlock
          id="description"
          label="Description"
          icon="📄"
          color="blue"
          content={output.description}
          onCopy={() => copyToClipboard(output.description, 'Description')}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <OutputBlock
            id="fb"
            label="Facebook Hashtags"
            icon="📘"
            color="blue"
            content={output.fbHashtags}
            onCopy={() => copyToClipboard(output.fbHashtags, 'FB hashtags')}
          />
          
          <OutputBlock
            id="yt"
            label="YouTube Hashtags"
            icon="▶️"
            color="purple"
            content={output.ytHashtags}
            onCopy={() => copyToClipboard(output.ytHashtags, 'YT hashtags')}
          />
        </div>
      </div>
    </div>
  );
}
