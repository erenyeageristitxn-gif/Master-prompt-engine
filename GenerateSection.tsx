import { useApp } from '../context/AppContext';
import { HASHTAGS, CAMERA_STYLES, MOODS } from '../data/topics';
import type { GeneratedOutput } from '../types';

export function GenerateSection() {
  const {
    apiKey,
    platform,
    view,
    topic,
    hook,
    cameraStyle,
    mood,
    promptParts,
    vegetation,
    cameraAngle,
    weather,
    setOutput,
    isGenerating,
    setIsGenerating,
    showToast
  } = useApp();
  
  const buildFullPrompt = (): string => {
    const parts: string[] = [];
    
    if (hook) parts.push(hook);
    
    if (view === 'Overgrown Exterior') {
      parts.push(`Abandoned ${topic}`);
      parts.push('View FROM grass looking AT building, wild vegetation in extreme foreground with shallow focus, full building facade visible behind, ground-level perspective with immersive presence, nature physically reclaiming every surface of the structure');
      if (vegetation) parts.push(vegetation);
      if (cameraAngle) parts.push(cameraAngle);
      if (weather) parts.push(weather);
    } else {
      parts.push(`Abandoned ${topic}, interior ${view} view`);
    }
    
    // Add camera style
    const camStyle = CAMERA_STYLES.find(c => c.id === cameraStyle);
    if (camStyle) parts.push(`Camera style: ${camStyle.desc}`);
    
    // Add mood
    const moodStyle = MOODS.find(m => m.id === mood);
    if (moodStyle) parts.push(`Mood: ${moodStyle.desc}`);
    
    promptParts.filter(p => p.enabled && p.content.trim()).forEach(p => {
      parts.push(p.content.replace(/\[TOPIC\]/gi, topic));
    });
    
    return parts.filter(Boolean).join(', ');
  };
  
  const generateManual = () => {
    const prompt = buildFullPrompt();
    
    const output: GeneratedOutput = {
      videoPrompt: prompt,
      thumbnailPrompt: `Hyper-realistic photograph of abandoned ${topic.toLowerCase()}, ${view === 'Overgrown Exterior' ? 'exterior view with extreme overgrowth, vines and moss covering facade' : `${view} interior`}, dramatic ${weather?.split(',')[0] || 'natural'} lighting, cinematic composition, 4K ultra-detailed, photorealistic, no AI artifacts, National Geographic quality, decay and beauty in perfect balance`,
      voiceoverScript: generateVoiceoverScript(),
      title: `Inside the Abandoned ${topic} — Nature Has Taken Back What Was Hers`,
      description: `Step inside this hauntingly beautiful abandoned ${topic.toLowerCase()}. For decades, nature has been slowly and methodically reclaiming every inch of this forgotten space — vines threading through cracked walls, moss swallowing floorboards, silence where there was once life.\n\nCaptured in breathtaking AI-generated footage, this video reveals the extraordinary beauty hidden within abandonment and decay. Every frame is a meditation on time, memory, and the unstoppable force of the natural world.\n\n🔔 Subscribe for more abandoned places content\n❤️ Like if you love urban exploration\n💬 Comment which room was most haunting`,
      fbHashtags: HASHTAGS.facebook,
      ytHashtags: HASHTAGS.youtube,
      scenes: [
        { sceneNumber: 1, duration: '0:00-0:05', description: `Establishing shot of abandoned ${topic}`, cameraDirection: 'Slow push forward through vegetation', audioNotes: 'Wind, distant birds, eerie silence' },
        { sceneNumber: 2, duration: '0:05-0:15', description: 'Entering the structure', cameraDirection: 'POV walking through entrance', audioNotes: 'Footsteps on debris, creaking wood' },
        { sceneNumber: 3, duration: '0:15-0:30', description: 'Main area reveal', cameraDirection: 'Wide pan revealing full decay', audioNotes: 'Building settling sounds, wind through broken windows' },
        { sceneNumber: 4, duration: '0:30-0:45', description: 'Detail shots', cameraDirection: 'Slow dolly on decay details', audioNotes: 'Subtle tension music builds' },
        { sceneNumber: 5, duration: '0:45-0:60', description: 'Final reveal and exit', cameraDirection: 'Pull back wide shot', audioNotes: 'Music swells, fade to silence' },
      ]
    };
    
    setOutput(output);
    showToast('✓ Prompt generated');
  };
  
  const generateVoiceoverScript = (): string => {
    return `[SCENE 1 - Opening]
${hook || `Nobody has entered this ${topic.toLowerCase()} in decades.`}

[SCENE 2 - Entering]
As we step through what remains of the entrance, the weight of abandonment is immediate. Every surface tells a story of time's relentless march forward.

[SCENE 3 - Main Reveal]
Look at this. ${view === 'Overgrown Exterior' ? 'Nature has begun its slow conquest, vines threading through every crack, moss blanketing what humans once built.' : `The ${view.toLowerCase()} stands frozen in time, artifacts of daily life scattered exactly where they were left.`}

[SCENE 4 - Details]
Notice the details — the way light filters through broken glass, how dust particles dance in the air, the textures of decay that no artist could replicate.

[SCENE 5 - Closing]
Places like this remind us that everything we build, everything we create, will one day return to nature. But there's a haunting beauty in that truth.

Follow for more abandoned explorations.`;
  };
  
  const generateWithAI = async () => {
    const key = apiKey;
    if (!key) {
      showToast('Add your API key first');
      return;
    }
    
    setIsGenerating(true);
    const basePrompt = buildFullPrompt();
    
    const systemPrompt = `You are an expert AI video prompt engineer specializing in hyper-realistic abandoned places content for viral Facebook and YouTube Shorts.

Your prompts make AI video generators produce footage that looks genuinely real — photographic, cinematic, not artificial.

CRITICAL REALISM REQUIREMENTS:
- Include natural imperfections: camera shake, lens dust, lighting inconsistencies
- Describe environmental details: dust particles, decay textures, sound cues
- Make it feel like "a real person went there and recorded this"
- Avoid any "AI-generated" or artificial look

Return ONLY a valid JSON object. No markdown. No explanation. Just the JSON.

Keys required:
- prompt: Enhanced hyper-realistic video prompt for ${platform}. 120-150 words. Maximum realism.
- thumbnailPrompt: Photorealistic thumbnail image prompt. 60-80 words. National Geographic quality.
- voiceoverScript: Documentary-style English voiceover script. 5 scenes with [SCENE X] markers. Natural storytelling tone. 150-200 words total.
- scenes: Array of 5 objects with { sceneNumber, duration, description, cameraDirection, audioNotes }
- title: Emotional viral title max 80 chars. Creates curiosity and clicks.
- description: 150-180 word SEO description for Facebook/YouTube. Include emojis and CTA.
- fb_hashtags: 20 relevant Facebook hashtags as single string
- yt_hashtags: 15 YouTube-optimized hashtags including #shorts #viral #fyp

Platform-specific rules for ${platform}:
${platform === 'Sora' ? 'Sora: specify cinematic camera movement clearly, describe the world in spatial terms, use film-language (dolly, rack focus, depth of field)' :
  platform === 'Kling' ? 'Kling: strong on consistency and motion — describe physics clearly, specify motion speed, material weight' :
  platform === 'Veo 3' ? 'Veo 3: Google model — describe scenes with high sensory detail, lighting is critical, specify sound design as it generates audio too (distant wind, crumbling material, birdsong, silence)' :
  platform === 'Runway' ? 'Runway Gen-3: frame-level image quality focus, describe composition like a photograph first, then add motion as secondary descriptor' :
  'Grok Aurora: describe scenes with high contrast visual drama, strong emphasis on color and texture detail'}`;

    const userMessage = `Topic: ${topic}
View: ${view}
Camera Style: ${cameraStyle}
Mood: ${mood}
Platform: ${platform}
${hook ? `Hook: ${hook}` : ''}
Base prompt: ${basePrompt}

Generate an enhanced hyper-realistic version optimized for viral abandoned places content.`;

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': key,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true'
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 2000,
          system: systemPrompt,
          messages: [{ role: 'user', content: userMessage }]
        })
      });
      
      const data = await res.json();
      
      if (data.error) {
        showToast('API Error: ' + data.error.message);
        setIsGenerating(false);
        return;
      }
      
      const rawText = data.content?.[0]?.text || '{}';
      const cleanJson = rawText.replace(/```json|```/g, '').trim();
      const parsed = JSON.parse(cleanJson);
      
      const output: GeneratedOutput = {
        videoPrompt: parsed.prompt || basePrompt,
        thumbnailPrompt: parsed.thumbnailPrompt || `Hyper-realistic abandoned ${topic}`,
        voiceoverScript: parsed.voiceoverScript || generateVoiceoverScript(),
        title: parsed.title || `Abandoned ${topic}`,
        description: parsed.description || '',
        fbHashtags: parsed.fb_hashtags || HASHTAGS.facebook,
        ytHashtags: parsed.yt_hashtags || HASHTAGS.youtube,
        scenes: parsed.scenes || []
      };
      
      setOutput(output);
      showToast('⚡ AI Generated');
    } catch (e: unknown) {
      const errorMessage = e instanceof Error ? e.message : 'Unknown error';
      showToast('Error: ' + errorMessage);
    }
    
    setIsGenerating(false);
  };
  
  return (
    <div className="glass-card p-5 flex flex-wrap items-center gap-4">
      <button
        onClick={generateWithAI}
        disabled={isGenerating}
        className="btn-primary flex items-center gap-2 text-base px-6 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isGenerating ? (
          <>
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Generating...
          </>
        ) : (
          <>⚡ Generate with AI</>
        )}
      </button>
      
      <span className="text-gray-500 text-sm">or</span>
      
      <button
        onClick={generateManual}
        className="btn-secondary-green px-5 py-2.5"
      >
        Build Prompt Only
      </button>
      
      {isGenerating && (
        <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-amber-500 via-emerald-500 to-amber-500 animate-loading-bar" />
        </div>
      )}
    </div>
  );
}
