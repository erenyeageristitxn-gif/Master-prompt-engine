import { useState, useEffect, useCallback } from 'react';

// ═══════════════════════════════════════════════════════════════
// MASTER DATA
// ═══════════════════════════════════════════════════════════════

const TOPICS: Record<string, string[]> = {
  "Hospital": ["General Hospital", "Children's Hospital", "Psychiatric Hospital", "Military Field Hospital", "Tuberculosis Sanatorium", "Polio Treatment Center", "Surgical Ward", "Emergency Room", "Operating Theatre", "Hospital Chapel", "Morgue", "X-Ray Room", "Hospital Cafeteria", "Nurse's Station", "Hospital Pharmacy", "Isolation Ward", "Burn Unit", "ICU Ward", "Maternity Ward", "Autopsy Room"],
  "House / Home": ["Victorian Mansion", "Colonial Farmhouse", "Tudor Revival Home", "Craftsman Bungalow", "Georgian Estate", "Mid-Century Modern Home", "Art Deco Villa", "Gothic Revival Cottage", "Plantation House", "Mountain Cabin", "Beach House", "Suburban Family Home", "Stone Cottage", "Brick Townhouse", "Wine Cellar Manor", "Log Cabin", "Lake House", "Hunting Lodge", "Country Estate", "Manor House"],
  "School / College": ["Elementary School", "High School Gymnasium", "College Dormitory", "University Library", "School Cafeteria", "Boarding School", "Military Academy", "Science Laboratory", "Art School Studio", "Music Conservatory", "School Auditorium", "Swimming Pool", "School Basement", "Headmaster's Office", "Classroom Block"],
  "Church / Cathedral": ["Gothic Cathedral", "Country Parish Church", "Wooden Chapel", "Monastery", "Convent", "Byzantine Church", "Stone Abbey", "Cathedral Bell Tower", "Church Crypt", "Baptistery", "Vestry Room", "Church Library", "Organ Loft"],
  "Prison / Jail": ["Maximum Security Prison", "County Jail", "Island Prison", "Death Row Block", "Prison Chapel", "Prison Cafeteria", "Solitary Confinement Cell", "Execution Chamber", "Watchtower", "Exercise Yard", "Warden's Office", "Prison Hospital Wing", "Cell Block"],
  "Factory / Industrial": ["Steel Mill", "Textile Factory", "Paper Mill", "Coal Processing Plant", "Cement Factory", "Power Station", "Auto Manufacturing Plant", "Shipyard", "Printing Press Factory", "Glass Factory", "Foundry", "Warehouse Complex"],
  "Hotel / Motel": ["Grand Ballroom Hotel", "Roadside Motel", "Mountain Resort", "Beach Hotel", "Art Deco Hotel Lobby", "Hotel Swimming Pool", "Hotel Restaurant", "Presidential Suite", "Hotel Rooftop", "Honeymoon Suite", "Hotel Basement"],
  "Theatre / Cinema": ["Grand Opera House", "Art Deco Cinema", "Drive-In Theater", "Community Playhouse", "Cinema Projection Room", "Theater Dressing Room", "Concert Hall", "Backstage Area", "Orchestra Pit"],
  "Asylum / Mental Institute": ["Victorian Lunatic Asylum", "Psychiatric Institute", "Electroshock Therapy Room", "Patient Dormitory", "Padded Cell", "Hydrotherapy Room", "Solitary Room", "Asylum Chapel", "Staff Quarters", "Recreation Hall", "Lobotomy Operating Room"],
  "Military Base": ["Cold War Bunker", "Missile Silo", "Army Barracks", "Naval Base", "Radar Station", "Air Force Hangar", "Command Center", "Underground War Room", "Ammunition Depot", "Nuclear Fallout Shelter"],
  "Theme Park": ["Abandoned Roller Coaster", "Haunted House Ride", "Carousel", "Ferris Wheel", "Water Park", "Bumper Cars Arena", "Theme Park Hotel", "Park Entrance Gates", "Gift Shop"],
  "Mall / Shopping": ["Dead Shopping Mall", "Food Court", "Department Store", "Mall Fountain Atrium", "Escalator Hall", "Arcade Game Room", "Movie Theater"],
  "Mansion / Estate": ["French Chateau", "English Country House", "Italian Villa", "Scottish Castle", "Plantation Mansion", "Gilded Age Estate", "Grand Library", "Trophy Room", "Wine Cellar", "Conservatory"],
  "Lighthouse": ["Coastal Lighthouse", "Keeper's Cottage", "Lantern Room", "Spiral Staircase Lighthouse", "Island Lighthouse"],
  "Mine / Cave": ["Coal Mine Shaft", "Gold Mine", "Crystal Cavern", "Underground Mining Camp", "Mine Cart Tunnel", "Cave System"]
};

const PLATFORMS = ["Sora", "Kling", "Veo 3", "Runway", "Grok"];

const VIEWS = [
  { id: "exterior", name: "🌿 Overgrown Exterior", icon: "🌿" },
  { id: "entrance", name: "🚪 Entrance Hall", icon: "🚪" },
  { id: "living", name: "🛋️ Living Room", icon: "🛋️" },
  { id: "kitchen", name: "🍳 Kitchen", icon: "🍳" },
  { id: "bedroom", name: "🛏️ Bedroom", icon: "🛏️" },
  { id: "bathroom", name: "🛁 Bathroom", icon: "🛁" },
  { id: "basement", name: "🪜 Basement", icon: "🪜" },
  { id: "attic", name: "📦 Attic", icon: "📦" },
  { id: "hallway", name: "🚶 Hallway", icon: "🚶" }
];

const CAMERA_STYLES = [
  { id: "spielberg", name: "Spielberg Dolly", desc: "Smooth tracking push-in, face-level, emotional revelation style — the camera discovers WITH the viewer" },
  { id: "fincher", name: "Fincher Precision", desc: "Calculated, cold, symmetric framing — slow methodical push through space, unsettling perfection" },
  { id: "pov", name: "Found Footage POV", desc: "First-person explorer cam, subtle breathing motion, flashlight in frame, you ARE the explorer" },
  { id: "drone", name: "Cinematic Drone", desc: "Sweeping aerial reveal, rising over treeline to discover structure, epic scale establishment" },
  { id: "handheld", name: "Documentary Handheld", desc: "Organic human movement, weighted camera presence, real explorer authenticity" },
  { id: "kubrick", name: "Kubrick Steadicam", desc: "Hypnotic floating follow, symmetrical corridors, The Shining hallway energy" },
  { id: "static", name: "Locked Tripod", desc: "Zero movement, let the scene breathe, details emerge over time — patience builds dread" }
];

const MOOD_STYLES = [
  { id: "suspense", name: "Building Suspense", desc: "Something is about to happen — tension rises with each frame, dread accumulates" },
  { id: "mystery", name: "Deep Mystery", desc: "Questions multiply — who lived here? What happened? The unknown pulls you deeper" },
  { id: "horror", name: "Creeping Horror", desc: "Wrong. Something is deeply wrong here. You shouldn't be here. But you can't leave." },
  { id: "melancholy", name: "Beautiful Decay", desc: "Sad beauty — time's poetry written in rust and dust, nostalgic ache" },
  { id: "discovery", name: "Explorer's Thrill", desc: "Adventure and curiosity — what's around the next corner? The excitement of the unknown" }
];

// US/UK AUDIENCE TARGETING
const AUDIENCE_STYLES = [
  { id: "us", name: "🇺🇸 American", desc: "US audience — Hollywood style, direct, punchy" },
  { id: "uk", name: "🇬🇧 British", desc: "UK audience — understated, atmospheric, cerebral" }
];

// SUSPENSE HOOKS - These create "WHAT HAPPENS NEXT?!" energy
const SUSPENSE_HOOKS = [
  "But here's where things get weird...",
  "And then we saw something that made us freeze.",
  "What we found in the next room changed everything.",
  "We weren't prepared for what was waiting inside.",
  "That's when we heard it. And we weren't alone.",
  "But the basement? That's a whole different story.",
  "Wait until you see what's behind this door.",
  "This is the part nobody was supposed to see.",
  "And right here... is where things got real.",
  "We almost turned back. We should have turned back."
];

// CLIFFHANGER ENDINGS - Make people BEG for Part 2
const CLIFFHANGER_ENDINGS = [
  "But that's not even the creepiest part. Part 2 drops tomorrow.",
  "And what we found upstairs? You're not ready. Part 2 coming soon.",
  "Comment 'MORE' if you want to see the basement.",
  "Should we go deeper? Comment below.",
  "Part 2 will show you what was in that room. Follow so you don't miss it.",
  "The real discovery is in Part 2. You're gonna want to see this.",
  "We had to stop filming here. Part 2 explains why.",
  "Comment 'PART 2' and I'll post it tonight.",
  "This was just the beginning. Hit follow for what comes next.",
  "What happened next? Let's just say... Part 2 is gonna break the internet."
];

// COMMENT BAIT PHRASES
const COMMENT_BAITS = [
  "What do you think happened here? Wrong answers only 👇",
  "Would you go inside? Be honest 👇",
  "What would you do if you heard footsteps? 👇",
  "Name this place. Best comment gets pinned 📌",
  "Rate this exploration 1-10 👇",
  "What room should we explore next? 👇",
  "Creepiest thing you noticed? Drop it below 👇",
  "Who's watching at 3AM? 👀",
  "Tag someone who would NEVER go here 😂",
  "POV: You hear a door slam. What do you do? 👇"
];

const FB_HASHTAGS = "#AbandonedPlaces #UrbanExploration #ForgottenPlaces #Urbex #AbandonedBuilding #LostPlaces #DecayingBeauty #AbandonedWorld #ExploringAbandoned #HiddenPlaces #ForgottenHistory #AbandonedAmerica #UrbanDecay #CreepyPlaces #AbandonedPhotography #NatureReclaims #TimeCapsule #Exploration #ViralVideo #MustSee";

const YT_HASHTAGS = "#abandoned #urbex #exploration #scary #creepy #haunted #fyp #viral #shorts #urbanexploration #abandonedplaces #lostplaces #exploring #adventure #mystery";

// ═══════════════════════════════════════════════════════════════
// PRESETS
// ═══════════════════════════════════════════════════════════════

const PRESETS: Record<string, { name: string; camera: string; mood: string; desc: string }> = {
  viral: { name: "🔥 Viral Formula", camera: "pov", mood: "suspense", desc: "Maximum engagement — hooks, cliffhangers, comment bait" },
  cinematic: { name: "🎬 Cinematic", camera: "spielberg", mood: "mystery", desc: "Hollywood quality — sweeping, emotional, epic" },
  horror: { name: "👻 Horror", camera: "fincher", mood: "horror", desc: "Pure dread — something is very wrong here" },
  documentary: { name: "📹 Documentary", camera: "handheld", mood: "discovery", desc: "Authentic exploration — real and raw" },
  aesthetic: { name: "✨ Aesthetic", camera: "kubrick", mood: "melancholy", desc: "Beautiful decay — nostalgic and poetic" },
  series: { name: "📺 Series Format", camera: "pov", mood: "suspense", desc: "Built for multi-part content — cliffhanger endings" }
};

// ═══════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════

export default function App() {
  // State
  const [apiKey, setApiKey] = useState("");
  const [apiStatus, setApiStatus] = useState<"idle" | "saved" | "error">("idle");
  const [platform, setPlatform] = useState("Veo 3");
  const [view, setView] = useState("exterior");
  const [category, setCategory] = useState("");
  const [topic, setTopic] = useState("");
  const [cameraStyle, setCameraStyle] = useState("spielberg");
  const [moodStyle, setMoodStyle] = useState("suspense");
  const [audience, setAudience] = useState("us");
  const [selectedHook, setSelectedHook] = useState("");
  const [selectedCliffhanger, setSelectedCliffhanger] = useState("");
  const [commentBait, setCommentBait] = useState("");
  const [seriesMode, setSeriesMode] = useState(true);
  const [partNumber, setPartNumber] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activePreset, setActivePreset] = useState("viral");
  const [output, setOutput] = useState<{
    videoPrompt: string;
    thumbnailPrompt: string;
    sceneBreakdown: string;
    voiceoverScript: string;
    title: string;
    description: string;
    fbHashtags: string;
    ytHashtags: string;
  } | null>(null);

  // Toast
  const [toast, setToast] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  // Load API key
  useEffect(() => {
    const saved = localStorage.getItem("ae_api_key");
    if (saved) {
      setApiKey(saved);
      setApiStatus("saved");
    }
  }, []);

  // Get topics based on category
  const getTopics = useCallback(() => {
    if (category && TOPICS[category]) {
      return TOPICS[category];
    }
    return Object.values(TOPICS).flat().sort();
  }, [category]);

  // Set initial topic
  useEffect(() => {
    const topics = getTopics();
    if (topics.length > 0 && !topic) {
      setTopic(topics[0]);
    }
  }, [category, getTopics, topic]);

  // Save API Key
  const saveApiKey = () => {
    if (!apiKey.trim()) {
      showToast("Enter your API key");
      return;
    }
    localStorage.setItem("ae_api_key", apiKey);
    setApiStatus("saved");
    showToast("✓ API Key saved");
  };

  // Random topic
  const randomizeTopic = () => {
    const topics = getTopics();
    const randomTopic = topics[Math.floor(Math.random() * topics.length)];
    setTopic(randomTopic);
    showToast(`🎲 ${randomTopic}`);
  };

  // Randomize everything
  const randomizeAll = () => {
    const allTopics = Object.values(TOPICS).flat();
    setTopic(allTopics[Math.floor(Math.random() * allTopics.length)]);
    setView(VIEWS[Math.floor(Math.random() * VIEWS.length)].id);
    setCameraStyle(CAMERA_STYLES[Math.floor(Math.random() * CAMERA_STYLES.length)].id);
    setMoodStyle(MOOD_STYLES[Math.floor(Math.random() * MOOD_STYLES.length)].id);
    setSelectedHook(SUSPENSE_HOOKS[Math.floor(Math.random() * SUSPENSE_HOOKS.length)]);
    setSelectedCliffhanger(CLIFFHANGER_ENDINGS[Math.floor(Math.random() * CLIFFHANGER_ENDINGS.length)]);
    setCommentBait(COMMENT_BAITS[Math.floor(Math.random() * COMMENT_BAITS.length)]);
    showToast("🎲 Randomized everything!");
  };

  // Apply preset
  const applyPreset = (presetId: string) => {
    const preset = PRESETS[presetId];
    if (preset) {
      setCameraStyle(preset.camera);
      setMoodStyle(preset.mood);
      setActivePreset(presetId);
      if (presetId === "series") {
        setSeriesMode(true);
      }
      showToast(`Applied: ${preset.name}`);
    }
  };

  // Get camera description
  const getCameraDesc = () => {
    return CAMERA_STYLES.find(c => c.id === cameraStyle)?.desc || "";
  };

  // Get mood description
  const getMoodDesc = () => {
    return MOOD_STYLES.find(m => m.id === moodStyle)?.desc || "";
  };

  // Get view name
  const getViewName = () => {
    return VIEWS.find(v => v.id === view)?.name || "Exterior";
  };

  // ═══════════════════════════════════════════════════════════════
  // BUILD PROMPTS (Manual Generation)
  // ═══════════════════════════════════════════════════════════════

  const buildManualOutput = () => {
    const isUS = audience === "us";
    const viewName = getViewName().replace(/^[^\s]+\s/, ""); // Remove emoji
    const cameraDesc = getCameraDesc();
    const moodDesc = getMoodDesc();
    const hook = selectedHook || SUSPENSE_HOOKS[0];
    const cliffhanger = selectedCliffhanger || CLIFFHANGER_ENDINGS[0];
    const bait = commentBait || COMMENT_BAITS[0];
    const partText = seriesMode ? ` (Part ${partNumber})` : "";

    // VIDEO PROMPT - Ultra detailed for realism
    const videoPrompt = `HYPER-REALISTIC ABANDONED ${topic.toUpperCase()} EXPLORATION${partText}

[SCENE SETUP]
Interior/Exterior: ${viewName} of abandoned ${topic}
Location Feel: ${isUS ? "Somewhere in rural America — could be Ohio, Pennsylvania, or upstate New York" : "Remote British countryside — could be Wales, Yorkshire, or Scottish Highlands"}
Time Period Frozen: ${isUS ? "Left untouched since the early 1990s" : "Abandoned since the late 1980s"}
Decay Level: 30+ years of nature slowly reclaiming every surface

[CAMERA DIRECTION — ${CAMERA_STYLES.find(c => c.id === cameraStyle)?.name.toUpperCase()}]
${cameraDesc}
Movement Speed: Slow, deliberate — 0.3 meters per second maximum
Perspective: ${isUS ? "American urban explorer discovering this place for the first time" : "British documentary filmmaker uncovering hidden history"}
Key Technique: Camera DISCOVERS details naturally — pan to interesting elements as if noticing them in real-time

[ATMOSPHERE & MOOD — ${MOOD_STYLES.find(m => m.id === moodStyle)?.name.toUpperCase()}]
${moodDesc}
Tension Level: Building throughout — each frame adds to the unease
Audio Design: ${isUS ? "Dead silence broken only by distant highway traffic, creaking floorboards, wind through broken windows" : "Complete rural silence, occasional crow calls, wind whistling through gaps, distant church bells"}

[PHOTOREALISTIC DETAILS — THIS IS CRITICAL]
Lighting: Single-source natural light from broken windows, dust particles visible in light shafts, deep shadows in corners
Decay Details: Peeling wallpaper in thick curling sheets, water stains ceiling to floor, black mold patterns, rust bleeding from metal fixtures
Texture: Floorboards warped and soft, plaster fallen exposing brick/lath, ceiling partially collapsed, paint chips everywhere
Found Objects: ${isUS ? "Old newspapers from 1992, rotary phone, vintage TV with wood paneling, family photos in broken frames" : "Vintage wireless radio, tea cups still on table, handwritten letters, moth-eaten curtains"}
Nature Intrusion: Vines through window frames, moss on floor, mushrooms in corners, bird nests in rafters, saplings growing from floor cracks

[REALISM REQUIREMENTS — NOT OPTIONAL]
- Must look like REAL exploration footage, NOT AI generated
- Include subtle camera imperfections: micro-adjustments, slight breathing motion, natural focus pulls
- Lens characteristics: occasional dust motes, subtle chromatic aberration at frame edges
- Environmental authenticity: cobwebs catch the light, dust disturbed by movement settles slowly
- Sound reactive: camera pauses when "hearing" something, adds to tension

[PLATFORM: ${platform}]
Render at maximum photorealism. This should be indistinguishable from real footage shot on a Sony A7S III or Canon C70.`;

    // THUMBNAIL PROMPT
    const thumbnailPrompt = `VIRAL THUMBNAIL — Abandoned ${topic}${partText}

COMPOSITION:
- POV shot from doorway looking INTO the most dramatic room
- ${isUS ? "Flashlight beam cutting through dusty darkness" : "Single shaft of grey daylight through broken window"}
- Extreme detail: peeling walls, debris on floor, one STRIKING focal element (old wheelchair, piano, hospital bed, etc.)
- Slight fish-eye distortion for immersion
- ${seriesMode ? `"PART ${partNumber}" text overlay position in top right corner` : ""}

MOOD:
- ${moodStyle === "horror" ? "Deep shadows, something barely visible in background corner — is that a figure?" : "Hauntingly beautiful decay, nature and architecture in conflict"}
- Color grade: ${isUS ? "Desaturated with teal shadows and amber highlights" : "Cold blue-grey with isolated warm spots"}

STYLE: Photorealistic, 8K detail, looks like real exploration photography, NOT AI generated
ASPECT: 16:9 YouTube thumbnail or 9:16 for Shorts/Reels`;

    // SCENE BREAKDOWN - 5 Scenes with TENSION CURVE
    const sceneBreakdown = `═══════════════════════════════════════════════════════════════
📽️ SCENE-BY-SCENE BREAKDOWN — ${topic.toUpperCase()}${partText}
═══════════════════════════════════════════════════════════════

SCENE 1: THE HOOK (0:00 - 0:08)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📹 VISUAL: ${view === "exterior" ? "Slow push through overgrown vegetation toward building facade" : "Door creaks open, camera pushes into darkness, flashlight flickers on"}
🎥 CAMERA: ${cameraDesc.split(",")[0]} — immediate immersion, viewer IS the explorer
🔊 AUDIO: ${isUS ? "Crunching gravel/leaves, heavy breathing, distant dog bark" : "Wind through trees, footsteps on wet ground, crow caws"}
💡 TENSION: LOW → MEDIUM (curiosity building)
⏱️ PACING: Slow reveal — don't show everything yet

SCENE 2: ESTABLISHING THE SPACE (0:08 - 0:20)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📹 VISUAL: Wide reveal of main room — scope of decay becomes clear, light shafts illuminate floating dust
🎥 CAMERA: Slow 180° pan OR steady push through space, taking it all in
🔊 AUDIO: ${isUS ? "Floorboards groaning under weight, wind through broken windows, maybe distant traffic" : "Complete silence except footsteps, occasional creak, wind whistling"}
💡 TENSION: MEDIUM (the scale of abandonment sinks in)
⏱️ PACING: Let the environment breathe — silence is powerful

SCENE 3: THE DISCOVERY (0:20 - 0:35)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📹 VISUAL: Camera finds something specific — ${isUS ? "family photos, children's toys, personal belongings left behind" : "handwritten diary, vintage possessions, signs of hasty departure"}
🎥 CAMERA: Push in to detail shot, rack focus to reveal texture, hold on emotional details
🔊 AUDIO: Music swell (subtle), camera breathing intensifies, maybe a sudden CREAK
💡 TENSION: MEDIUM → HIGH (emotional connection + what happened here?)
⏱️ PACING: Slow zoom, let viewer process what they're seeing

SCENE 4: THE ESCALATION (0:35 - 0:50)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📹 VISUAL: ${moodStyle === "horror" ? "Camera catches something in peripheral vision — did something move? Quick pan to dark corner, nothing there... or is it?" : "Deeper into the structure, more dramatic decay, stakes feel higher"}
🎥 CAMERA: ${moodStyle === "horror" ? "Sudden reactive movement, as if startled, then cautious continuation" : "Steady progression but pace quickens slightly"}
🔊 AUDIO: ${moodStyle === "horror" ? "Sudden sound — footstep? door? — then dead silence. Heart pounds." : "Building atmospheric tension, wind increases, structure groans"}
💡 TENSION: HIGH → PEAK (this is where viewers lean in)
⏱️ PACING: Quick cut potential, tension peaks here

SCENE 5: THE CLIFFHANGER (0:50 - 0:60)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📹 VISUAL: ${seriesMode ? "Camera approaches closed door/stairs leading down — doesn't go through yet. Flashlight illuminates what's ahead. Cut to black." : "Final sweeping shot of the space, camera slowly backs out the way it came"}
🎥 CAMERA: ${seriesMode ? "Slow push toward the unknown, STOPS just before revealing — maximum suspense" : "Reverent pull-back, taking one last look"}
🔊 AUDIO: ${seriesMode ? "Music cuts, single sound effect (door creak, footstep from inside), SILENCE" : "Ambient fade, gentle resolution"}
💡 TENSION: ${seriesMode ? "PEAK → CLIFFHANGER (people NEED Part 2)" : "RESOLUTION (satisfying conclusion)"}
⏱️ PACING: ${seriesMode ? "Hard cut to black at maximum suspense point — leave them wanting more" : "Slow fade, contemplative ending"}

═══════════════════════════════════════════════════════════════`;

    // VOICEOVER SCRIPT - Ready to record, US/UK style
    const voiceoverScript = `═══════════════════════════════════════════════════════════════
🎙️ VOICEOVER SCRIPT — ${topic.toUpperCase()}${partText}
Ready to Record • ${isUS ? "American" : "British"} Narration Style
═══════════════════════════════════════════════════════════════

SCENE 1: THE HOOK (0:00 - 0:08)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${isUS ? 
`[Speak directly, slightly hushed, like sharing a secret]

"${hook}"

[Pause 1 second — let it land]

"This ${topic.toLowerCase()}... nobody's been inside for over thirty years."` 
: 
`[Measured, atmospheric, documentary tone]

"${hook.replace(/\.\.\./g, "...")}"

[Pause 1 second — weight of the moment]

"This ${topic.toLowerCase()} has sat untouched for three decades. Until now."`}

SCENE 2: ESTABLISHING THE SPACE (0:08 - 0:20)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${isUS ?
`[Wonder mixed with unease — you're seeing this for the first time]

"Look at this place, man. Everything's still here. 

It's like everyone just... vanished. One day they were living their lives, and the next... gone.

Thirty years of silence. Thirty years of decay."`
:
`[Contemplative, observational — letting the visuals speak]

"Remarkable, isn't it? 

Every surface tells a story. Every shadow holds a memory.

Three decades of abandonment... and yet, it feels like someone only just left."`}

SCENE 3: THE DISCOVERY (0:20 - 0:35)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${isUS ?
`[Emotional beat — this is the human connection moment]

"Wait... look at this.

[Pause — examining the object]

Family photos. Kids' toys. Somebody's whole life, just... abandoned.

What happened here? Why'd they leave everything behind?

Something doesn't add up."`
:
`[Quiet revelation — profound and measured]

"And here... this is what stops you in your tracks.

[Pause — absorbing the significance]

Personal belongings. Photographs. Letters.

Someone lived here. Someone loved here. And one day... they simply left it all behind.

The question is... why?"`}

SCENE 4: THE ESCALATION (0:35 - 0:50)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${isUS ?
`[Tension rising — you've noticed something off]

${moodStyle === "horror" ? 
`"Hold up. Did you hear that?

[Silence — listening]

Nah... probably nothing. This place is just getting to me.

But I swear something moved back there."` 
:
`"The deeper you go, the more questions you have.

Every room has a story. Every corner has a secret.

And I haven't even shown you the ${view === "basement" ? "attic" : "basement"} yet."`}`
:
`[Building atmosphere — controlled tension]

${moodStyle === "horror" ?
`"There's something about this place. Can you feel it?

[Pause — acknowledging the tension]

It's not quite right. As if the walls themselves are... watching."` 
:
`"Layer upon layer of history reveals itself.

Each step takes us deeper into the unknown.

What other secrets does this ${topic.toLowerCase()} hold?"`}`}

SCENE 5: THE CLIFFHANGER (0:50 - 0:60)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${seriesMode ? 
(isUS ?
`[Maximum suspense — stopping right before the reveal]

"Okay... this is where it gets crazy.

You see that door? Nobody's opened it in thirty years.

${cliffhanger}

[END — cut to black at peak tension]"`
:
`[Building to an unresolved conclusion]

"Beyond that door lies something extraordinary.

Something that explains everything about this place.

${cliffhanger.replace("Comment", "Leave a comment").replace("drops tomorrow", "follows shortly")}

[END — fade to black, leaving them wanting more]"`)
:
(isUS ?
`[Reflective conclusion — bringing it home]

"Places like this... they remind you that nothing lasts forever.

One day we're all here. The next... we're a memory.

Thanks for exploring with me. Hit that follow button — you don't wanna miss what's next."`
:
`[Contemplative ending — philosophical closure]

"In the end, these walls teach us something profound.

Time waits for no one. Memory fades. But the stories... the stories remain.

Thank you for joining me on this journey."`)}

═══════════════════════════════════════════════════════════════
📋 VOICEOVER NOTES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Total Duration: ~60 seconds
• Pace: ${isUS ? "Conversational but measured — like telling a friend a creepy story" : "Slow, deliberate — let silences breathe"}
• Tone: ${isUS ? "Casual authenticity — you're a real person exploring" : "Documentary gravitas — BBC/Channel 4 style"}
• Energy: Start calm, build tension through middle, ${seriesMode ? "peak at cliffhanger" : "resolve at end"}
• KEY: Sync with visuals — pause when camera pauses, speed up during reveals
═══════════════════════════════════════════════════════════════`;

    // TITLE - Viral optimized
    const title = seriesMode 
      ? `${isUS ? "We Found" : "Discovered"} An Abandoned ${topic} — ${isUS ? "You Won't Believe What's Inside" : "What We Found Inside Was Extraordinary"} (Part ${partNumber})`
      : `Inside the Abandoned ${topic} — ${isUS ? "30 Years of Secrets" : "Untouched for Three Decades"}`;

    // DESCRIPTION - SEO optimized
    const description = `${isUS 
      ? `We finally got inside this abandoned ${topic.toLowerCase()} that's been sealed for over 30 years. What we found inside was absolutely insane — everything was left behind like people just vanished overnight.` 
      : `An extraordinary exploration of this abandoned ${topic.toLowerCase()}, untouched for over three decades. Every room tells a story, every surface reveals the passage of time.`}

${seriesMode ? `This is Part ${partNumber} of our exploration series.` : ""}

${isUS ? `🔔 Follow for Part ${partNumber + 1} — you do NOT want to miss what we found in the ${view === "basement" ? "attic" : "basement"}!` : `📺 Subscribe for the continuation of this remarkable journey.`}

${bait}

${isUS 
  ? `Filmed using professional exploration techniques. No location data shared to protect these places.`
  : `Captured with respect for history and heritage. Location undisclosed for preservation purposes.`}

━━━━━━━━━━━━━━━━
${isUS ? "#abandoned #urbex #exploring #creepy #scary #haunted #viral #fyp #trending #america" : "#abandoned #urbex #exploration #derelict #history #heritage #forgotten #uk #britain #decay"}`;

    setOutput({
      videoPrompt,
      thumbnailPrompt,
      sceneBreakdown,
      voiceoverScript,
      title,
      description,
      fbHashtags: FB_HASHTAGS,
      ytHashtags: YT_HASHTAGS
    });
    showToast("✓ Prompt built successfully!");
  };

  // ═══════════════════════════════════════════════════════════════
  // AI GENERATION
  // ═══════════════════════════════════════════════════════════════

  const generateWithAI = async () => {
    const key = apiKey || localStorage.getItem("ae_api_key");
    if (!key) {
      showToast("⚠️ Add your API key first");
      return;
    }

    setIsGenerating(true);
    const isUS = audience === "us";
    const viewName = getViewName().replace(/^[^\s]+\s/, "");
    const cameraDesc = getCameraDesc();
    const moodDesc = getMoodDesc();
    const partText = seriesMode ? ` (Part ${partNumber})` : "";

    const systemPrompt = `You are an elite AI video prompt engineer specializing in VIRAL abandoned places content for US/UK audiences on TikTok, YouTube Shorts, and Facebook Reels.

Your prompts create footage that is:
1. HYPER-REALISTIC — looks like real exploration footage, NOT AI generated
2. VIRAL — hooks viewers in 0.5 seconds, creates "WHAT HAPPENS NEXT?!" energy  
3. SERIES-READY — every video ends on a cliffhanger that demands Part 2
4. COMMENT-DRIVING — people MUST engage to find out more

TARGET AUDIENCE: ${isUS ? "American viewers (US English, direct/punchy style, Hollywood references)" : "British viewers (UK English, measured/atmospheric, documentary style)"}

CRITICAL REQUIREMENTS:
- Include natural camera imperfections (micro-adjustments, breathing motion)
- Describe physical environment in extreme detail (textures, decay patterns, lighting)  
- Build TENSION through the scene (escalating suspense curve)
- ${seriesMode ? "END ON A CLIFFHANGER — viewers must need Part 2" : "Provide satisfying conclusion"}
- Include specific ${isUS ? "American" : "British"} cultural details (objects, architecture, atmosphere)

Return ONLY valid JSON. No markdown. No explanation. Just the JSON object.

Required keys:
- videoPrompt: 250-350 word hyper-detailed video generation prompt for ${platform}
- thumbnailPrompt: 80-100 word thumbnail image prompt  
- sceneBreakdown: 5 scenes with VISUAL/CAMERA/AUDIO/TENSION for each (detailed breakdown)
- voiceoverScript: Full script with ${isUS ? "American" : "British"} narration style, scene-by-scene, ready to record
- title: Viral title max 85 chars with curiosity gap${seriesMode ? " and (Part X)" : ""}
- description: 120-150 word SEO description with emojis and ${isUS ? "American" : "British"} style
- fbHashtags: 20 relevant hashtags for Facebook
- ytHashtags: 15 relevant hashtags for YouTube including #shorts`;

    const userMessage = `Generate viral abandoned exploration content:

TOPIC: ${topic}
VIEW: ${viewName}
CAMERA STYLE: ${cameraDesc}
MOOD: ${moodDesc}
AUDIENCE: ${isUS ? "American (US)" : "British (UK)"}
PLATFORM: ${platform}
${seriesMode ? `SERIES: Part ${partNumber} of ongoing series — MUST end on cliffhanger` : "STANDALONE: Complete video with resolution"}
${selectedHook ? `HOOK: "${selectedHook}"` : ""}
${selectedCliffhanger && seriesMode ? `CLIFFHANGER: "${selectedCliffhanger}"` : ""}
${commentBait ? `COMMENT BAIT: "${commentBait}"` : ""}

Generate the complete output package. Make it VIRAL. Make it REALISTIC. Make people NEED to see Part ${partNumber + 1}.`;

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": key,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true"
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 4000,
          system: systemPrompt,
          messages: [{ role: "user", content: userMessage }]
        })
      });

      const data = await res.json();
      
      if (data.error) {
        showToast(`API Error: ${data.error.message}`);
        setIsGenerating(false);
        return;
      }

      const raw = data.content?.[0]?.text || "{}";
      const parsed = JSON.parse(raw.replace(/```json|```/g, "").trim());

      setOutput({
        videoPrompt: parsed.videoPrompt || "",
        thumbnailPrompt: parsed.thumbnailPrompt || "",
        sceneBreakdown: parsed.sceneBreakdown || "",
        voiceoverScript: parsed.voiceoverScript || "",
        title: parsed.title || `Abandoned ${topic}${partText}`,
        description: parsed.description || "",
        fbHashtags: parsed.fbHashtags || FB_HASHTAGS,
        ytHashtags: parsed.ytHashtags || YT_HASHTAGS
      });

      showToast("⚡ AI Generation complete!");
    } catch (e) {
      showToast(`Error: ${e instanceof Error ? e.message : "Unknown error"}`);
    }

    setIsGenerating(false);
  };

  // ═══════════════════════════════════════════════════════════════
  // COPY & DOWNLOAD
  // ═══════════════════════════════════════════════════════════════

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      showToast(`✓ ${label} copied!`);
    });
  };

  const copyAll = () => {
    if (!output) return;
    const fullText = `
═══════════════════════════════════════════════════════════════
ABANDONED EXPLORER PRO — PROMPT ENGINE OUTPUT
═══════════════════════════════════════════════════════════════

PART 1: 🎬 VIDEO GENERATION PROMPT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${output.videoPrompt}

PART 2: 🖼️ THUMBNAIL IMAGE PROMPT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${output.thumbnailPrompt}

PART 3: 🎞️ SCENE-BY-SCENE BREAKDOWN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${output.sceneBreakdown}

PART 4: 🎙️ VOICEOVER SCRIPT (Ready to Record)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${output.voiceoverScript}

PART 5: 📌 VIRAL TITLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${output.title}

PART 6: 📝 SEO DESCRIPTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${output.description}

PART 7: 📘 FACEBOOK HASHTAGS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${output.fbHashtags}

PART 8: ▶️ YOUTUBE HASHTAGS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${output.ytHashtags}

═══════════════════════════════════════════════════════════════
Generated by Abandoned Explorer Pro — Prompt Engine
═══════════════════════════════════════════════════════════════
`.trim();
    
    navigator.clipboard.writeText(fullText).then(() => {
      showToast("✓ All content copied!");
    });
  };

  const downloadTxt = () => {
    if (!output) return;
    const fullText = `ABANDONED EXPLORER PRO — OUTPUT\n${"═".repeat(50)}\n\nPART 1: VIDEO PROMPT\n${output.videoPrompt}\n\nPART 2: THUMBNAIL PROMPT\n${output.thumbnailPrompt}\n\nPART 3: SCENE BREAKDOWN\n${output.sceneBreakdown}\n\nPART 4: VOICEOVER SCRIPT\n${output.voiceoverScript}\n\nPART 5: TITLE\n${output.title}\n\nPART 6: DESCRIPTION\n${output.description}\n\nPART 7: FB HASHTAGS\n${output.fbHashtags}\n\nPART 8: YT HASHTAGS\n${output.ytHashtags}`;
    
    const blob = new Blob([fullText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `abandoned-explorer-${topic.toLowerCase().replace(/\s+/g, "-")}-part${partNumber}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("✓ Downloaded!");
  };

  // ═══════════════════════════════════════════════════════════════
  // RENDER
  // ═══════════════════════════════════════════════════════════════

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-gray-100">
      {/* Ambient background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">
            <span className="text-gray-100">Abandoned</span>
            <span className="text-amber-400 italic ml-2">Explorer</span>
            <span className="text-gray-400 text-2xl ml-2">Pro</span>
          </h1>
          <p className="text-gray-500 text-sm">Viral-Ready AI Video Prompts for US/UK Audiences</p>
          <div className="flex justify-center gap-2 mt-4 flex-wrap">
            <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 rounded-full text-amber-400 text-xs font-medium">500+ Topics</span>
            <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-400 text-xs font-medium">🇺🇸 🇬🇧 Targeted</span>
            <span className="px-3 py-1 bg-purple-500/10 border border-purple-500/30 rounded-full text-purple-400 text-xs font-medium">Series Ready</span>
          </div>
        </header>

        {/* API Key */}
        <section className="bg-[#111113] border border-gray-800 rounded-xl p-4 mb-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-gray-500 text-sm font-medium">Anthropic API Key</span>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-ant-api03-..."
              className="flex-1 min-w-[200px] bg-[#1a1a1d] border border-gray-700 rounded-lg px-4 py-2 text-sm text-gray-100 outline-none focus:border-amber-500 transition-colors"
            />
            <button onClick={saveApiKey} className="px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-sm font-medium transition-colors">
              Save
            </button>
            {apiStatus === "saved" && <span className="text-emerald-400 text-sm">● Active</span>}
          </div>
        </section>

        {/* Audience Targeting */}
        <section className="mb-6">
          <label className="block text-gray-500 text-xs font-semibold uppercase tracking-wider mb-2">Target Audience</label>
          <div className="flex gap-2">
            {AUDIENCE_STYLES.map((a) => (
              <button
                key={a.id}
                onClick={() => setAudience(a.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  audience === a.id
                    ? "bg-amber-500/20 border-amber-500/50 text-amber-400 border"
                    : "bg-[#111113] border border-gray-800 text-gray-400 hover:text-gray-200"
                }`}
              >
                {a.name}
              </button>
            ))}
          </div>
        </section>

        {/* Platform */}
        <section className="mb-6">
          <label className="block text-gray-500 text-xs font-semibold uppercase tracking-wider mb-2">Platform</label>
          <div className="flex gap-2 flex-wrap">
            {PLATFORMS.map((p) => (
              <button
                key={p}
                onClick={() => setPlatform(p)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  platform === p
                    ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400 border"
                    : "bg-[#111113] border border-gray-800 text-gray-400 hover:text-gray-200"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </section>

        {/* Series Mode */}
        <section className="bg-[#111113] border border-gray-800 rounded-xl p-4 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSeriesMode(!seriesMode)}
                className={`w-12 h-6 rounded-full relative transition-colors ${seriesMode ? "bg-amber-500" : "bg-gray-700"}`}
              >
                <span className={`absolute w-5 h-5 bg-white rounded-full top-0.5 transition-all ${seriesMode ? "left-6" : "left-0.5"}`}></span>
              </button>
              <span className="text-gray-300 font-medium">Series Mode</span>
              <span className="text-gray-500 text-sm">(Enables cliffhanger endings)</span>
            </div>
            {seriesMode && (
              <div className="flex items-center gap-2">
                <span className="text-gray-500 text-sm">Part</span>
                <select
                  value={partNumber}
                  onChange={(e) => setPartNumber(Number(e.target.value))}
                  className="bg-[#1a1a1d] border border-gray-700 rounded-lg px-3 py-1 text-sm text-gray-100 outline-none"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </section>

        {/* View/Room */}
        <section className="mb-6">
          <label className="block text-gray-500 text-xs font-semibold uppercase tracking-wider mb-2">View / Room</label>
          <div className="flex gap-2 flex-wrap">
            {VIEWS.map((v) => (
              <button
                key={v.id}
                onClick={() => setView(v.id)}
                className={`px-3 py-2 rounded-lg text-sm transition-all ${
                  view === v.id
                    ? "bg-amber-500/20 border-amber-500/50 text-amber-400 border"
                    : "bg-[#111113] border border-gray-800 text-gray-400 hover:text-gray-200"
                }`}
              >
                {v.name}
              </button>
            ))}
          </div>
        </section>

        {/* Topic */}
        <section className="bg-[#111113] border border-gray-800 rounded-xl p-4 mb-6">
          <label className="block text-gray-500 text-xs font-semibold uppercase tracking-wider mb-3">Topic</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <select
              value={category}
              onChange={(e) => { setCategory(e.target.value); setTopic(""); }}
              className="bg-[#1a1a1d] border border-gray-700 rounded-lg px-4 py-2 text-sm text-gray-100 outline-none focus:border-amber-500"
            >
              <option value="">All Categories</option>
              {Object.keys(TOPICS).map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="bg-[#1a1a1d] border border-gray-700 rounded-lg px-4 py-2 text-sm text-gray-100 outline-none focus:border-amber-500"
            >
              {getTopics().map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            <button onClick={randomizeTopic} className="px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-sm font-medium transition-colors">
              🎲 Random
            </button>
          </div>
        </section>

        {/* Camera Style */}
        <section className="mb-6">
          <label className="block text-gray-500 text-xs font-semibold uppercase tracking-wider mb-2">Camera Style (Hollywood)</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {CAMERA_STYLES.map((c) => (
              <button
                key={c.id}
                onClick={() => setCameraStyle(c.id)}
                className={`p-3 rounded-lg text-left transition-all ${
                  cameraStyle === c.id
                    ? "bg-amber-500/10 border-amber-500/50 border"
                    : "bg-[#111113] border border-gray-800 hover:border-gray-700"
                }`}
              >
                <div className={`font-medium text-sm ${cameraStyle === c.id ? "text-amber-400" : "text-gray-300"}`}>{c.name}</div>
                <div className="text-gray-500 text-xs mt-1">{c.desc}</div>
              </button>
            ))}
          </div>
        </section>

        {/* Mood */}
        <section className="mb-6">
          <label className="block text-gray-500 text-xs font-semibold uppercase tracking-wider mb-2">Mood & Atmosphere</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {MOOD_STYLES.map((m) => (
              <button
                key={m.id}
                onClick={() => setMoodStyle(m.id)}
                className={`p-3 rounded-lg text-left transition-all ${
                  moodStyle === m.id
                    ? "bg-emerald-500/10 border-emerald-500/50 border"
                    : "bg-[#111113] border border-gray-800 hover:border-gray-700"
                }`}
              >
                <div className={`font-medium text-sm ${moodStyle === m.id ? "text-emerald-400" : "text-gray-300"}`}>{m.name}</div>
                <div className="text-gray-500 text-xs mt-1">{m.desc}</div>
              </button>
            ))}
          </div>
        </section>

        {/* Presets */}
        <section className="mb-6">
          <label className="block text-gray-500 text-xs font-semibold uppercase tracking-wider mb-2">Quick Presets</label>
          <div className="flex gap-2 flex-wrap">
            {Object.entries(PRESETS).map(([id, preset]) => (
              <button
                key={id}
                onClick={() => applyPreset(id)}
                className={`px-4 py-2 rounded-lg text-sm transition-all ${
                  activePreset === id
                    ? "bg-purple-500/20 border-purple-500/50 text-purple-400 border"
                    : "bg-[#111113] border border-gray-800 text-gray-400 hover:text-gray-200"
                }`}
              >
                {preset.name}
              </button>
            ))}
          </div>
        </section>

        {/* Suspense Hooks */}
        <section className="bg-[#111113] border border-gray-800 rounded-xl p-4 mb-6">
          <label className="block text-gray-500 text-xs font-semibold uppercase tracking-wider mb-3">🎣 Suspense Hooks</label>
          <div className="flex flex-wrap gap-2 mb-3">
            {SUSPENSE_HOOKS.slice(0, 6).map((hook, i) => (
              <button
                key={i}
                onClick={() => setSelectedHook(hook)}
                className={`px-3 py-1 rounded-full text-xs transition-all ${
                  selectedHook === hook
                    ? "bg-amber-500/20 border-amber-500/50 text-amber-400 border"
                    : "bg-gray-800 border border-gray-700 text-gray-400 hover:text-gray-200"
                }`}
              >
                {hook.substring(0, 35)}...
              </button>
            ))}
          </div>
          <input
            type="text"
            value={selectedHook}
            onChange={(e) => setSelectedHook(e.target.value)}
            placeholder="Selected hook or type your own..."
            className="w-full bg-[#1a1a1d] border border-gray-700 rounded-lg px-4 py-2 text-sm text-gray-100 outline-none focus:border-amber-500"
          />
        </section>

        {/* Cliffhanger Endings (if series mode) */}
        {seriesMode && (
          <section className="bg-[#111113] border border-gray-800 rounded-xl p-4 mb-6">
            <label className="block text-gray-500 text-xs font-semibold uppercase tracking-wider mb-3">🔥 Cliffhanger Endings</label>
            <div className="flex flex-wrap gap-2 mb-3">
              {CLIFFHANGER_ENDINGS.slice(0, 5).map((cliff, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedCliffhanger(cliff)}
                  className={`px-3 py-1 rounded-full text-xs transition-all ${
                    selectedCliffhanger === cliff
                      ? "bg-red-500/20 border-red-500/50 text-red-400 border"
                      : "bg-gray-800 border border-gray-700 text-gray-400 hover:text-gray-200"
                  }`}
                >
                  {cliff.substring(0, 40)}...
                </button>
              ))}
            </div>
            <input
              type="text"
              value={selectedCliffhanger}
              onChange={(e) => setSelectedCliffhanger(e.target.value)}
              placeholder="Selected cliffhanger or type your own..."
              className="w-full bg-[#1a1a1d] border border-gray-700 rounded-lg px-4 py-2 text-sm text-gray-100 outline-none focus:border-red-500"
            />
          </section>
        )}

        {/* Comment Bait */}
        <section className="bg-[#111113] border border-gray-800 rounded-xl p-4 mb-6">
          <label className="block text-gray-500 text-xs font-semibold uppercase tracking-wider mb-3">💬 Comment Bait</label>
          <div className="flex flex-wrap gap-2 mb-3">
            {COMMENT_BAITS.slice(0, 5).map((bait, i) => (
              <button
                key={i}
                onClick={() => setCommentBait(bait)}
                className={`px-3 py-1 rounded-full text-xs transition-all ${
                  commentBait === bait
                    ? "bg-blue-500/20 border-blue-500/50 text-blue-400 border"
                    : "bg-gray-800 border border-gray-700 text-gray-400 hover:text-gray-200"
                }`}
              >
                {bait.substring(0, 35)}...
              </button>
            ))}
          </div>
          <input
            type="text"
            value={commentBait}
            onChange={(e) => setCommentBait(e.target.value)}
            placeholder="Selected comment bait or type your own..."
            className="w-full bg-[#1a1a1d] border border-gray-700 rounded-lg px-4 py-2 text-sm text-gray-100 outline-none focus:border-blue-500"
          />
        </section>

        {/* Generate Buttons */}
        <section className="bg-gradient-to-r from-amber-500/10 to-emerald-500/10 border border-gray-800 rounded-xl p-6 mb-8">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={generateWithAI}
              disabled={isGenerating}
              className="px-8 py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold rounded-xl text-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGenerating ? "⏳ Generating..." : "⚡ Generate with AI"}
            </button>
            <span className="text-gray-500">or</span>
            <button
              onClick={buildManualOutput}
              className="px-6 py-3 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/50 text-emerald-400 font-semibold rounded-xl transition-all"
            >
              Build Prompt Only
            </button>
            <button
              onClick={randomizeAll}
              className="px-6 py-3 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/50 text-purple-400 font-semibold rounded-xl transition-all"
            >
              🎲 Randomize All
            </button>
          </div>
          {isGenerating && (
            <div className="mt-4 h-1 bg-gray-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-amber-500 via-emerald-500 to-amber-500 animate-pulse" style={{ width: "100%" }}></div>
            </div>
          )}
        </section>

        {/* Output Section */}
        {output && (
          <section className="bg-[#111113] border border-gray-800 rounded-xl overflow-hidden mb-8">
            {/* Header */}
            <div className="bg-[#0d0d0f] border-b border-gray-800 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-xl font-bold">
                <span className="text-gray-100">Generated</span>
                <span className="text-amber-400 italic ml-2">Output</span>
              </h2>
              <div className="flex gap-2">
                <button onClick={copyAll} className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm font-medium transition-colors">
                  📋 Copy All
                </button>
                <button onClick={downloadTxt} className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm font-medium transition-colors">
                  ⬇️ Download
                </button>
              </div>
            </div>

            {/* Output Blocks */}
            <div className="p-4 space-y-4">
              {/* Part 1: Video Prompt */}
              <div className="border border-gray-800 rounded-lg overflow-hidden">
                <div className="bg-[#0d0d0f] px-4 py-2 flex items-center justify-between border-b border-gray-800">
                  <span className="text-amber-400 font-semibold text-sm">PART 1: 🎬 Video Generation Prompt</span>
                  <button onClick={() => copyToClipboard(output.videoPrompt, "Video Prompt")} className="text-gray-400 hover:text-white text-xs">Copy</button>
                </div>
                <pre className="p-4 text-sm text-gray-300 whitespace-pre-wrap bg-[#0a0a0c] max-h-64 overflow-y-auto">{output.videoPrompt}</pre>
              </div>

              {/* Part 2: Thumbnail Prompt */}
              <div className="border border-gray-800 rounded-lg overflow-hidden">
                <div className="bg-[#0d0d0f] px-4 py-2 flex items-center justify-between border-b border-gray-800">
                  <span className="text-emerald-400 font-semibold text-sm">PART 2: 🖼️ Thumbnail Image Prompt</span>
                  <button onClick={() => copyToClipboard(output.thumbnailPrompt, "Thumbnail Prompt")} className="text-gray-400 hover:text-white text-xs">Copy</button>
                </div>
                <pre className="p-4 text-sm text-gray-300 whitespace-pre-wrap bg-[#0a0a0c]">{output.thumbnailPrompt}</pre>
              </div>

              {/* Part 3: Scene Breakdown */}
              <div className="border border-gray-800 rounded-lg overflow-hidden">
                <div className="bg-[#0d0d0f] px-4 py-2 flex items-center justify-between border-b border-gray-800">
                  <span className="text-blue-400 font-semibold text-sm">PART 3: 🎞️ Scene-by-Scene Breakdown</span>
                  <button onClick={() => copyToClipboard(output.sceneBreakdown, "Scene Breakdown")} className="text-gray-400 hover:text-white text-xs">Copy</button>
                </div>
                <pre className="p-4 text-sm text-gray-300 whitespace-pre-wrap bg-[#0a0a0c] max-h-96 overflow-y-auto">{output.sceneBreakdown}</pre>
              </div>

              {/* Part 4: Voiceover Script */}
              <div className="border border-gray-800 rounded-lg overflow-hidden">
                <div className="bg-[#0d0d0f] px-4 py-2 flex items-center justify-between border-b border-gray-800">
                  <span className="text-purple-400 font-semibold text-sm">PART 4: 🎙️ Voiceover Script (Ready to Record)</span>
                  <button onClick={() => copyToClipboard(output.voiceoverScript, "Voiceover Script")} className="text-gray-400 hover:text-white text-xs">Copy</button>
                </div>
                <pre className="p-4 text-sm text-gray-300 whitespace-pre-wrap bg-[#0a0a0c] max-h-96 overflow-y-auto">{output.voiceoverScript}</pre>
              </div>

              {/* Part 5: Title */}
              <div className="border border-gray-800 rounded-lg overflow-hidden">
                <div className="bg-[#0d0d0f] px-4 py-2 flex items-center justify-between border-b border-gray-800">
                  <span className="text-pink-400 font-semibold text-sm">PART 5: 📌 Viral Title</span>
                  <button onClick={() => copyToClipboard(output.title, "Title")} className="text-gray-400 hover:text-white text-xs">Copy</button>
                </div>
                <div className="p-4 text-lg text-white font-medium bg-[#0a0a0c]">{output.title}</div>
              </div>

              {/* Part 6: Description */}
              <div className="border border-gray-800 rounded-lg overflow-hidden">
                <div className="bg-[#0d0d0f] px-4 py-2 flex items-center justify-between border-b border-gray-800">
                  <span className="text-cyan-400 font-semibold text-sm">PART 6: 📝 SEO Description</span>
                  <button onClick={() => copyToClipboard(output.description, "Description")} className="text-gray-400 hover:text-white text-xs">Copy</button>
                </div>
                <pre className="p-4 text-sm text-gray-300 whitespace-pre-wrap bg-[#0a0a0c]">{output.description}</pre>
              </div>

              {/* Part 7: FB Hashtags */}
              <div className="border border-gray-800 rounded-lg overflow-hidden">
                <div className="bg-[#0d0d0f] px-4 py-2 flex items-center justify-between border-b border-gray-800">
                  <span className="text-blue-500 font-semibold text-sm">PART 7: 📘 Facebook Hashtags</span>
                  <button onClick={() => copyToClipboard(output.fbHashtags, "FB Hashtags")} className="text-gray-400 hover:text-white text-xs">Copy</button>
                </div>
                <div className="p-4 text-sm text-blue-400 bg-[#0a0a0c]">{output.fbHashtags}</div>
              </div>

              {/* Part 8: YT Hashtags */}
              <div className="border border-gray-800 rounded-lg overflow-hidden">
                <div className="bg-[#0d0d0f] px-4 py-2 flex items-center justify-between border-b border-gray-800">
                  <span className="text-red-400 font-semibold text-sm">PART 8: ▶️ YouTube Hashtags</span>
                  <button onClick={() => copyToClipboard(output.ytHashtags, "YT Hashtags")} className="text-gray-400 hover:text-white text-xs">Copy</button>
                </div>
                <div className="p-4 text-sm text-red-400 bg-[#0a0a0c]">{output.ytHashtags}</div>
              </div>
            </div>
          </section>
        )}

        {/* How to Use */}
        <section className="bg-[#111113] border border-gray-800 rounded-xl p-6 mb-8">
          <h3 className="text-lg font-bold text-gray-100 mb-4">📘 How to Use</h3>
          <div className="grid md:grid-cols-2 gap-6 text-sm">
            <div>
              <h4 className="text-amber-400 font-semibold mb-2">Step 1: Configure</h4>
              <ul className="text-gray-400 space-y-1">
                <li>• Select 🇺🇸 US or 🇬🇧 UK audience</li>
                <li>• Choose your video platform (Veo 3, Sora, etc.)</li>
                <li>• Enable Series Mode for cliffhangers</li>
                <li>• Pick your location, camera style, and mood</li>
              </ul>
            </div>
            <div>
              <h4 className="text-amber-400 font-semibold mb-2">Step 2: Customize</h4>
              <ul className="text-gray-400 space-y-1">
                <li>• Select suspense hooks for opening</li>
                <li>• Choose cliffhanger ending (series mode)</li>
                <li>• Add comment bait for engagement</li>
                <li>• Or use Quick Presets for instant setup</li>
              </ul>
            </div>
            <div>
              <h4 className="text-emerald-400 font-semibold mb-2">Step 3: Generate</h4>
              <ul className="text-gray-400 space-y-1">
                <li>• Click "Generate with AI" for best results</li>
                <li>• Or "Build Prompt Only" for instant output</li>
                <li>• "Randomize All" for quick inspiration</li>
              </ul>
            </div>
            <div>
              <h4 className="text-emerald-400 font-semibold mb-2">Step 4: Use Output</h4>
              <ul className="text-gray-400 space-y-1">
                <li>• Part 1: Paste into Veo 3/Sora/Kling</li>
                <li>• Part 2: Paste into Midjourney/DALL-E</li>
                <li>• Part 4: Record voiceover directly</li>
                <li>• Parts 5-8: Copy to YouTube/Facebook</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center text-gray-600 text-xs">
          <p>Abandoned Explorer Pro — Viral-Ready Content Generator</p>
        </footer>
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white shadow-xl animate-fade-in">
          {toast}
        </div>
      )}
    </div>
  );
}
