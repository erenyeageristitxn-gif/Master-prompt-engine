import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { TOPICS, PRESETS } from '../data/topics';
import type { PromptPart, GeneratedOutput, Template } from '../types';

interface AppContextType {
  // API
  apiKey: string;
  setApiKey: (key: string) => void;
  
  // Selections
  platform: string;
  setPlatform: (p: string) => void;
  view: string;
  setView: (v: string) => void;
  category: string;
  setCategory: (c: string) => void;
  topic: string;
  setTopic: (t: string) => void;
  hook: string;
  setHook: (h: string) => void;
  cameraStyle: string;
  setCameraStyle: (c: string) => void;
  mood: string;
  setMood: (m: string) => void;
  
  // Exterior Settings
  vegetation: string;
  setVegetation: (v: string) => void;
  cameraAngle: string;
  setCameraAngle: (c: string) => void;
  weather: string;
  setWeather: (w: string) => void;
  
  // Prompt Parts
  promptParts: PromptPart[];
  togglePart: (id: number) => void;
  updatePartContent: (id: number, content: string) => void;
  addTagTopart: (id: number, tag: string) => void;
  
  // Output
  output: GeneratedOutput | null;
  setOutput: (o: GeneratedOutput | null) => void;
  isGenerating: boolean;
  setIsGenerating: (b: boolean) => void;
  
  // Templates
  templates: Template[];
  saveTemplate: (name: string) => void;
  loadTemplate: (name: string) => void;
  deleteTemplate: (name: string) => void;
  
  // Actions
  applyPreset: (name: string) => void;
  randomizeTopic: () => void;
  randomizeAll: () => void;
  buildPreview: () => string;
  
  // Toast
  toast: string;
  showToast: (msg: string) => void;
}

const defaultParts: PromptPart[] = [
  { id: 1, name: 'Scene & Location', enabled: true, content: 'Abandoned [TOPIC], total structural decay — plaster fallen from walls exposing bare brick, floorboards warped and rotting, ceiling partially collapsed, peeling paint in thick curling sheets, everything exactly as it was left, dust thick on every surface' },
  { id: 2, name: 'Camera Movement', enabled: true, content: 'Slow deliberate dolly push forward at 0.3 m/s, ultra-smooth motion, no shake, camera at mid-height, slight downward tilt to reveal floor decay and ceiling at once as it moves through the space' },
  { id: 3, name: 'Lighting & Atmosphere', enabled: true, content: 'Single source natural window light cutting diagonally across the room, millions of suspended dust particles catching the light beam, deep shadow pools in corners, high contrast chiaroscuro, no artificial lighting, photorealistic light behavior' },
  { id: 4, name: 'Vegetation & Decay', enabled: true, content: 'Thick vines penetrating through every window frame and crack, tree saplings rooted in the floor growing toward the light, mushroom colonies at wall bases, emerald green moss blanketing the floor, nature aggressively reclaiming every inch' },
  { id: 5, name: 'Color Grade & Film Style', enabled: true, content: 'Desaturated natural color palette with greens slightly boosted, deep lifted shadows retaining detail, warm mid-tones, subtle film grain at 6%, slight vignette, no preset filter look — raw photographic realism' },
  { id: 6, name: 'Technical Specs', enabled: true, content: 'Shot on full-frame sensor, 35mm f/1.8 lens rendering, shallow depth of field with creamy bokeh, 24fps cinematic motion cadence, 4K resolution minimum, physically accurate materials — concrete, rust, glass, wood all rendered with true micro-texture detail' },
  { id: 7, name: 'Mood & Atmosphere', enabled: true, content: 'Profound silence made visible, an unshakeable feeling that people were here until recently — their absence more powerful than their presence, time collapsed, the building breathing but no longer alive, deeply meditative and melancholic' },
];

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  // Persistent state
  const [apiKey, setApiKey] = useLocalStorage('ae_apikey', '');
  const [templates, setTemplates] = useLocalStorage<Template[]>('ae_templates', []);
  
  // UI state
  const [platform, setPlatform] = useState('Sora');
  const [view, setView] = useState('Overgrown Exterior');
  const [category, setCategory] = useState('');
  const [topic, setTopic] = useState('Victorian Mansion');
  const [hook, setHook] = useState('');
  const [cameraStyle, setCameraStyle] = useState('cinematic');
  const [mood, setMood] = useState('melancholic');
  
  // Exterior settings
  const [vegetation, setVegetation] = useState('extreme overgrowth — vines have consumed the entire facade, roots splitting concrete, ivy blanket wall-to-wall');
  const [cameraAngle, setCameraAngle] = useState('extreme ground-level, lens at grass height, blades of grass in extreme foreground bokeh, building looming behind');
  const [weather, setWeather] = useState('heavy overcast sky, flat diffused grey light, no harsh shadows, moody atmospheric depth');
  
  // Prompt parts
  const [promptParts, setPromptParts] = useState<PromptPart[]>(defaultParts);
  
  // Output
  const [output, setOutput] = useState<GeneratedOutput | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  
  // Toast
  const [toast, setToast] = useState('');
  
  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  }, []);
  
  const togglePart = useCallback((id: number) => {
    setPromptParts(prev => prev.map(p => p.id === id ? { ...p, enabled: !p.enabled } : p));
  }, []);
  
  const updatePartContent = useCallback((id: number, content: string) => {
    setPromptParts(prev => prev.map(p => p.id === id ? { ...p, content } : p));
  }, []);
  
  const addTagTopart = useCallback((id: number, tag: string) => {
    setPromptParts(prev => prev.map(p => {
      if (p.id === id) {
        const newContent = p.content ? `${p.content}, ${tag}` : tag;
        return { ...p, content: newContent };
      }
      return p;
    }));
  }, []);
  
  const applyPreset = useCallback((name: string) => {
    const preset = PRESETS[name as keyof typeof PRESETS];
    if (!preset) return;
    
    setPromptParts(prev => prev.map((p, i) => ({
      ...p,
      enabled: true,
      content: preset[`pt${i + 1}` as keyof typeof preset]?.replace(/\[TOPIC\]/gi, topic) || p.content
    })));
    
    showToast(`Preset: ${name}`);
  }, [topic, showToast]);
  
  const randomizeTopic = useCallback(() => {
    const allTopics = Object.values(TOPICS).flat();
    const randomTopic = allTopics[Math.floor(Math.random() * allTopics.length)];
    setTopic(randomTopic);
    showToast(`🎲 ${randomTopic}`);
  }, [showToast]);
  
  const randomizeAll = useCallback(() => {
    // Random topic
    const allTopics = Object.values(TOPICS).flat();
    const randomTopic = allTopics[Math.floor(Math.random() * allTopics.length)];
    setTopic(randomTopic);
    
    // Random preset
    const presetNames = Object.keys(PRESETS);
    const randomPreset = presetNames[Math.floor(Math.random() * presetNames.length)];
    
    const preset = PRESETS[randomPreset as keyof typeof PRESETS];
    setPromptParts(prev => prev.map((p, i) => ({
      ...p,
      enabled: true,
      content: preset[`pt${i + 1}` as keyof typeof preset]?.replace(/\[TOPIC\]/gi, randomTopic) || p.content
    })));
    
    showToast(`🎲 Randomized: ${randomTopic} + ${randomPreset}`);
  }, [showToast]);
  
  const buildPreview = useCallback(() => {
    const lines: string[] = [];
    
    if (hook) lines.push(hook);
    
    if (view === 'Overgrown Exterior') {
      lines.push(`Abandoned ${topic}`);
      lines.push('View from grass looking at building — wild vegetation in extreme foreground, full facade visible behind, ground-level perspective, nature reclaiming structure');
      if (vegetation) lines.push(vegetation);
      if (cameraAngle) lines.push(cameraAngle);
      if (weather) lines.push(weather);
    } else {
      lines.push(`Abandoned ${topic} — ${view}`);
    }
    
    promptParts.filter(p => p.enabled && p.content.trim()).forEach(p => {
      lines.push(p.content.replace(/\[TOPIC\]/gi, topic));
    });
    
    lines.push(`[${platform}]`);
    
    return lines.join(' · ');
  }, [hook, view, topic, vegetation, cameraAngle, weather, promptParts, platform]);
  
  const saveTemplate = useCallback((name: string) => {
    const template: Template = {
      name,
      state: {
        platform,
        view,
        category,
        topic,
        hook,
        cameraStyle,
        mood,
        promptParts,
      },
      createdAt: Date.now()
    };
    
    setTemplates(prev => {
      const filtered = prev.filter(t => t.name !== name);
      return [...filtered, template];
    });
    
    showToast(`Saved: ${name}`);
  }, [platform, view, category, topic, hook, cameraStyle, mood, promptParts, setTemplates, showToast]);
  
  const loadTemplate = useCallback((name: string) => {
    const template = templates.find(t => t.name === name);
    if (!template) return;
    
    const { state } = template;
    if (state.platform) setPlatform(state.platform);
    if (state.view) setView(state.view);
    if (state.category) setCategory(state.category);
    if (state.topic) setTopic(state.topic);
    if (state.hook) setHook(state.hook);
    if (state.cameraStyle) setCameraStyle(state.cameraStyle);
    if (state.mood) setMood(state.mood);
    if (state.promptParts) setPromptParts(state.promptParts);
    
    showToast(`Loaded: ${name}`);
  }, [templates, showToast]);
  
  const deleteTemplate = useCallback((name: string) => {
    setTemplates(prev => prev.filter(t => t.name !== name));
    showToast(`Deleted: ${name}`);
  }, [setTemplates, showToast]);
  
  return (
    <AppContext.Provider value={{
      apiKey, setApiKey,
      platform, setPlatform,
      view, setView,
      category, setCategory,
      topic, setTopic,
      hook, setHook,
      cameraStyle, setCameraStyle,
      mood, setMood,
      vegetation, setVegetation,
      cameraAngle, setCameraAngle,
      weather, setWeather,
      promptParts, togglePart, updatePartContent, addTagTopart,
      output, setOutput,
      isGenerating, setIsGenerating,
      templates, saveTemplate, loadTemplate, deleteTemplate,
      applyPreset, randomizeTopic, randomizeAll, buildPreview,
      toast, showToast
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
