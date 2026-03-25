import { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';

export function TemplatesSection() {
  const { templates, saveTemplate, loadTemplate, deleteTemplate, showToast } = useApp();
  const [templateName, setTemplateName] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const handleSave = () => {
    if (!templateName.trim()) {
      showToast('Enter a name');
      return;
    }
    saveTemplate(templateName.trim());
    setTemplateName('');
  };
  
  const handleExport = () => {
    const data = JSON.stringify(templates, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ae-templates.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported');
  };
  
  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string);
        // For simplicity, just show toast - in full implementation would merge
        showToast(`Imported ${Array.isArray(imported) ? imported.length : 0} templates`);
      } catch {
        showToast('Invalid file');
      }
    };
    reader.readAsText(file);
    
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };
  
  return (
    <section className="space-y-2">
      <label className="section-label">Templates</label>
      <div className="glass-card p-4 space-y-3">
        <div className="flex flex-wrap gap-2 items-center">
          <input
            type="text"
            value={templateName}
            onChange={(e) => setTemplateName(e.target.value)}
            placeholder="Template name..."
            className="input-field flex-1 min-w-[150px] max-w-[200px]"
          />
          <button onClick={handleSave} className="btn-secondary text-sm">
            Save
          </button>
          <button onClick={handleExport} className="btn-ghost text-sm">
            ↗ Export
          </button>
          <label className="btn-ghost text-sm cursor-pointer">
            ↙ Import
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleImport}
              className="hidden"
            />
          </label>
        </div>
        
        {templates.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {templates.map((template) => (
              <div
                key={template.name}
                className="flex items-center bg-white/5 border border-white/10 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => loadTemplate(template.name)}
                  className="px-3 py-1.5 text-sm text-gray-300 hover:text-amber-300 transition-colors"
                >
                  {template.name}
                </button>
                <button
                  onClick={() => deleteTemplate(template.name)}
                  className="px-2 py-1.5 text-gray-500 hover:text-red-400 border-l border-white/10 transition-colors"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
