export interface PromptPart {
  id: number;
  name: string;
  enabled: boolean;
  content: string;
}

export interface GeneratedOutput {
  videoPrompt: string;
  thumbnailPrompt: string;
  voiceoverScript: string;
  title: string;
  description: string;
  fbHashtags: string;
  ytHashtags: string;
  scenes?: SceneBreakdown[];
}

export interface SceneBreakdown {
  sceneNumber: number;
  duration: string;
  description: string;
  cameraDirection: string;
  audioNotes: string;
}

export interface AppState {
  apiKey: string;
  platform: string;
  view: string;
  category: string;
  topic: string;
  hook: string;
  cameraStyle: string;
  mood: string;
  promptParts: PromptPart[];
  exteriorSettings: {
    vegetation: string;
    cameraAngle: string;
    weather: string;
  };
}

export interface Template {
  name: string;
  state: Partial<AppState>;
  createdAt: number;
}
