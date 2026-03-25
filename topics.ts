export const TOPICS: Record<string, string[]> = {
  "Hospital": ["General Hospital", "Children's Hospital", "Psychiatric Hospital", "Military Field Hospital", "Tuberculosis Sanatorium", "Polio Treatment Center", "Surgical Ward", "Emergency Room", "Operating Theatre", "Hospital Chapel", "Morgue", "X-Ray Room", "Hospital Cafeteria", "Nurse's Station", "Hospital Pharmacy", "Isolation Ward", "Burn Unit", "ICU Ward", "Maternity Ward", "Blood Bank", "Dialysis Center", "Hospital Laundry", "Boiler Room", "Hospital Rooftop", "Medical Records Room", "Autopsy Room", "Patient Recovery Ward", "Physiotherapy Room", "Pediatric Ward", "Radiation Therapy Room"],
  "House / Home": ["Victorian Mansion", "Colonial Farmhouse", "Tudor Revival Home", "Craftsman Bungalow", "Georgian Estate", "Mid-Century Modern Home", "Art Deco Villa", "Prairie Style House", "Gothic Revival Cottage", "Plantation House", "Mountain Cabin", "Beach House", "Suburban Family Home", "Rural Homestead", "Stone Cottage", "Brick Townhouse", "Ballroom Mansion", "Carriage House", "Wine Cellar Manor", "Underground Bunker Home", "Log Cabin", "Hillside Villa", "Lake House", "Hunting Lodge", "Country Estate", "Stately Home", "Manor House", "Servants Quarters", "Greenhouse Mansion", "Glass House"],
  "School / College": ["Elementary School", "High School Gymnasium", "College Dormitory", "University Library", "School Cafeteria", "Boarding School", "Military Academy", "Science Laboratory", "Art School Studio", "Music Conservatory", "School Auditorium", "Swimming Pool", "School Basement", "Headmaster's Office", "Classroom Block", "School Chapel", "Sports Hall", "Chemistry Lab", "Boiler Room", "Library Archive Room", "Student Union Hall", "Lecture Theatre", "School Rooftop", "Detention Room"],
  "Church / Cathedral": ["Gothic Cathedral", "Country Parish Church", "Wooden Chapel", "Monastery", "Convent", "Byzantine Church", "Stone Abbey", "Cathedral Bell Tower", "Church Crypt", "Baptistery", "Vestry Room", "Church Library", "Organ Loft", "Church Garden", "Seminary", "Orthodox Church", "Ruined Basilica", "Chapel of Rest", "Mission Church", "Cathedral Nave", "Priest's Residence", "Church Staircase"],
  "Prison / Jail": ["Maximum Security Prison", "County Jail", "Island Prison", "Death Row Block", "Prison Chapel", "Prison Cafeteria", "Solitary Confinement Cell", "Execution Chamber", "Watchtower", "Exercise Yard", "Warden's Office", "Prison Hospital Wing", "Prison Library", "Cell Block", "Boiler Room", "Guard Station", "Processing Room", "Prison Kitchen", "Visitation Room", "Prison Workshop"],
  "Factory / Industrial": ["Steel Mill", "Textile Factory", "Paper Mill", "Coal Processing Plant", "Cement Factory", "Power Station", "Auto Manufacturing Plant", "Shipyard", "Printing Press Factory", "Glass Factory", "Tannery", "Slaughterhouse", "Grain Silo", "Oil Refinery", "Chemical Plant", "Foundry", "Rubber Factory", "Bottling Plant", "Warehouse Complex", "Train Maintenance Depot", "Aircraft Hangar", "Locomotive Shed"],
  "Hotel / Motel": ["Grand Ballroom Hotel", "Roadside Motel", "Mountain Resort", "Beach Hotel", "Art Deco Hotel Lobby", "Hotel Swimming Pool", "Hotel Restaurant", "Hotel Kitchen", "Presidential Suite", "Hotel Rooftop", "Honeymoon Suite", "Hotel Basement", "Hotel Ballroom", "Hotel Spa", "Concierge Desk", "Hotel Laundry", "Hotel Garden", "Boutique Hotel", "Casino Hotel", "Hotel Elevator Shaft"],
  "Theatre / Cinema": ["Grand Opera House", "Art Deco Cinema", "Drive-In Theater", "Community Playhouse", "Cinema Projection Room", "Theater Dressing Room", "Cinema Lobby", "Concert Hall", "Music Hall Stage", "Backstage Area", "Orchestra Pit", "Cinema Screening Room", "Theater Box Seats", "Vaudeville Theater", "Puppet Theater"],
  "Asylum / Mental Institute": ["Victorian Lunatic Asylum", "Psychiatric Institute", "Electroshock Therapy Room", "Patient Dormitory", "Padded Cell", "Hydrotherapy Room", "Solitary Room", "Asylum Chapel", "Staff Quarters", "Intake Processing Room", "Recreation Hall", "Lobotomy Operating Room", "Asylum Rooftop", "Asylum Garden", "Underground Tunnels", "Observation Room"],
  "Military Base": ["Cold War Bunker", "Missile Silo", "Army Barracks", "Naval Base", "Radar Station", "Air Force Hangar", "Command Center", "Underground War Room", "Ammunition Depot", "Military Hospital", "Submarine Base", "Coastal Gun Battery", "Officers Mess Hall", "Military Prison", "Tank Depot", "Airstrip Control Tower", "Nuclear Fallout Shelter", "Military Training Ground"],
  "Theme Park": ["Abandoned Roller Coaster", "Haunted House Ride", "Carousel", "Ferris Wheel", "Water Park", "Bumper Cars Arena", "Theme Park Hotel", "Park Entrance Gates", "Gift Shop", "Park Restaurant", "Kiddie Ride Area", "Funhouse Mirrors", "Log Flume Ride", "Scenic Railway", "Dark Ride", "Park Maintenance Area"],
  "Mall / Shopping": ["Dead Shopping Mall", "Food Court", "Department Store", "Mall Fountain Atrium", "Escalator Hall", "Mall Rooftop", "Arcade Game Room", "Movie Theater", "Fashion Store", "Mall Security Office", "Loading Dock", "Mall Basement", "Luxury Brand Store", "Sports Store", "Bookstore"],
  "Train Station": ["Grand Victorian Station", "Underground Metro", "Rural Halt", "Station Waiting Room", "Steam Engine Platform", "Signal Box", "Station Master's Office", "Locomotive Roundhouse", "Goods Yard", "Ticket Hall", "Station Cafe", "Parcels Office"],
  "Airport": ["Abandoned Terminal", "Airport Control Tower", "Aircraft Graveyard", "Departure Lounge", "Airport Hotel", "Duty Free Area", "Old Plane Hangar", "Airport Runway", "Baggage Claim Hall", "Airport Restaurant", "VIP Lounge"],
  "Mansion / Estate": ["French Chateau", "English Country House", "Italian Villa", "Scottish Castle", "Plantation Mansion", "Gilded Age Estate", "Ballroom", "Grand Library", "Trophy Room", "Wine Cellar", "Conservatory", "Servants Hall", "Stables", "Walled Garden", "Orangery", "Billiard Room", "Drawing Room"],
  "Farmhouse / Barn": ["Hay Barn", "Dairy Farm", "Tobacco Barn", "Rural Farmhouse", "Farmhouse Kitchen", "Old Silo", "Farm Equipment Shed", "Chicken Coop", "Horse Stable", "Pig Pen", "Grain Store", "Farmhouse Cellar", "Orchard"],
  "Lighthouse": ["Coastal Lighthouse", "Keeper's Cottage", "Lantern Room", "Spiral Staircase Lighthouse", "Cliff-top Lighthouse", "Island Lighthouse", "Foghorn Station", "Lighthouse Basement"],
  "Mine / Cave": ["Coal Mine Shaft", "Gold Mine", "Crystal Cavern", "Underground Mining Camp", "Mine Cart Tunnel", "Mineshaft Elevator", "Underground Lake", "Cave System", "Ghost Town Mine", "Salt Mine"],
  "Laboratory": ["Cold War Research Lab", "Nuclear Physics Lab", "Chemical Research Lab", "Biology Laboratory", "Pharmaceutical Lab", "Secret Government Lab", "Tesla Experiment Room", "Clean Room", "Cryogenic Storage"],
  "Castle / Fort": ["Medieval Castle", "Coastal Fort", "Hilltop Citadel", "Castle Dungeon", "Castle Battlements", "Great Hall", "Castle Chapel", "Castle Kitchen", "Drawbridge", "Castle Tower", "Underground Vaults"]
};

export const VIEWS = [
  { id: 'exterior', name: 'Overgrown Exterior', icon: '🌿', isExterior: true },
  { id: 'exterior-clean', name: 'Exterior View', icon: '🏠', isExterior: false },
  { id: 'entrance', name: 'Entrance Hall', icon: '🚪', isExterior: false },
  { id: 'living', name: 'Living Room', icon: '🛋', isExterior: false },
  { id: 'kitchen', name: 'Kitchen', icon: '🍳', isExterior: false },
  { id: 'bedroom', name: 'Master Bedroom', icon: '🛏', isExterior: false },
  { id: 'bathroom', name: 'Bathroom', icon: '🛁', isExterior: false },
  { id: 'basement', name: 'Basement', icon: '🪜', isExterior: false },
  { id: 'attic', name: 'Attic', icon: '📦', isExterior: false },
];

export const PLATFORMS = ['Sora', 'Kling', 'Veo 3', 'Runway', 'Grok'];

export const CAMERA_STYLES = [
  { id: 'cinematic', name: 'Cinematic', desc: 'Smooth dolly, crane shots, film-like movement' },
  { id: 'handheld', name: 'Handheld', desc: 'Natural shake, documentary feel, human presence' },
  { id: 'pov', name: 'POV Explorer', desc: 'First-person perspective, immersive exploration' },
  { id: 'drone', name: 'Drone/Aerial', desc: 'Sweeping aerial reveals, bird\'s eye view' },
  { id: 'static', name: 'Static Locked', desc: 'Tripod locked, contemplative, no movement' },
];

export const MOODS = [
  { id: 'melancholic', name: 'Melancholic', desc: 'Sad beauty, nostalgia, peaceful decay', color: 'blue' },
  { id: 'horror', name: 'Horror', desc: 'Dread, tension, something is wrong', color: 'red' },
  { id: 'mysterious', name: 'Mysterious', desc: 'Secrets, curiosity, what happened here', color: 'purple' },
  { id: 'peaceful', name: 'Peaceful', desc: 'Serene, nature healing, quiet beauty', color: 'green' },
  { id: 'dramatic', name: 'Dramatic', desc: 'Epic scale, powerful visuals, cinematic', color: 'orange' },
];

export const HOOKS = {
  opening: [
    "Nobody has entered this in 40 years...",
    "They left everything overnight. No one knows why.",
    "Frozen in time since [YEAR].",
    "Nature has been reclaiming this for 50 years.",
    "The last person to leave never returned.",
    "Hidden for decades. Now nature owns it.",
    "Overgrown. Forgotten. Still standing.",
    "Time stopped here. But life found a way.",
    "What you're about to see cannot be unseen.",
    "This place holds secrets no one wants to remember.",
  ],
  question: [
    "What happened here?",
    "Who left this all behind?",
    "Would you dare go inside?",
    "Can you hear the silence?",
    "What stories do these walls hold?",
    "Why did they never come back?",
    "What's hiding in the shadows?",
    "Could you spend a night here alone?",
  ]
};

export const PRESETS = {
  Standard: {
    pt1: "Abandoned [TOPIC], structural decay — plaster fallen exposing bare brick, warped rotting floorboards, peeling paint in sheets, dust thick on every surface, everything left as it was",
    pt2: "Slow deliberate dolly push at 0.3 m/s, ultra-smooth, camera at mid-height with slight downward tilt",
    pt3: "Single natural window light shaft with millions of suspended dust particles, deep shadow pools in corners, photorealistic light behavior",
    pt4: "Moss blanketing floor and walls, vines growing through cracks, mushrooms at wall bases, nature beginning its reclaim",
    pt5: "Desaturated natural palette, greens slightly boosted, subtle film grain 6%, slight vignette, no filter look — raw photographic realism",
    pt6: "Shot on full-frame sensor, 35mm f/1.8 rendering, shallow depth of field, 24fps cinematic, physically accurate material textures",
    pt7: "Profound silence, the weight of abandonment, time collapsed, deeply melancholic and meditative"
  },
  Cinematic: {
    pt1: "Architecturally magnificent abandoned [TOPIC] in epic decay — grand scale revealed, ornate details crumbling, the scale of time evident in every surface",
    pt2: "Sweeping crane shot descending from high angle to ground level, majestic reveal, anamorphic aspect ratio 2.39:1",
    pt3: "God rays cutting through multiple broken windows in parallel shafts, dramatic Rembrandt-style chiaroscuro, Hollywood-grade lighting design",
    pt4: "Lush aggressive overgrowth consuming the structure, full-grown trees erupting from floors, dramatic nature vs architecture conflict",
    pt5: "Orange and teal LUT, anamorphic oval bokeh, horizontal lens flares, 2.39:1 aspect ratio, 35mm film texture",
    pt6: "IMAX-grade rendering, 24fps, anamorphic 2x squeeze lens look, extreme depth of field range",
    pt7: "Awe and wonder at the scale of time, cinematic grandeur, humanity's impermanence made monumental"
  },
  Horror: {
    pt1: "Deeply sinister abandoned [TOPIC], something violent happened here — dark stains, overturned furniture, desperate scratch marks, time stopped in terror",
    pt2: "Slow predatory creeping push, camera hunting through darkness, sudden rack focus to disturbing details",
    pt3: "Single cold flickering light source failing, absolute impenetrable darkness in corners, strobing shadows, the light is not reliable",
    pt4: "Black toxic mold spreading in patterns up walls, dead twisted plants, organic decay oozing from surfaces",
    pt5: "Crushed blacks, desaturated to near monochrome, single red-orange tint in shadows, extreme grain 15%",
    pt6: "28mm lens slight distortion giving unease, deep depth of field — nothing escapes focus, 24fps",
    pt7: "Pure primal dread, the certainty you are being watched, something is here with you, run"
  },
  Documentary: {
    pt1: "Historically significant abandoned [TOPIC], authentic untouched — a genuine time capsule, photographed exactly as discovered with nothing staged or moved",
    pt2: "Naturalistic handheld, the weight of a real camera in real hands, observer's perspective moving through space as an explorer would",
    pt3: "Available natural light only — whatever the building offers, no enhancement, raw and authentic",
    pt4: "Whatever overgrowth naturally exists, not exaggerated, real world entropy",
    pt5: "Neutral journalistic color science, minimal grade, what a documentary DP would deliver",
    pt6: "4K handheld documentary aesthetic, 25fps, realistic rolling shutter, authentic DSLR rendering",
    pt7: "Respectful documentation, historical gravity, the privilege of witnessing what time has done"
  },
  Ultra: {
    pt1: "Impossibly detailed abandoned [TOPIC] — every surface rendered at microscopic precision, photorealism beyond what any camera can achieve, a god's-eye truth",
    pt2: "Physically impossible camera movement, gliding through walls at zero inertia, reality slightly bent, dream logic",
    pt3: "Multiple light sources interacting in physically accurate raytracing, caustics, subsurface scattering in decayed organic material",
    pt4: "Hyper-extreme overgrowth beyond nature, vegetation evolved beyond earthly bounds, alien ecosystem",
    pt5: "Neutral maximum dynamic range, pure image science, no grade applied — a perfect document of light",
    pt6: "Beyond 8K, infinite depth of field if desired, zero motion blur, AI-native rendering beyond physical cameras",
    pt7: "The sublime — beauty so extreme it causes physical emotion, the full weight of time, transcendent experience"
  },
  Vintage: {
    pt1: "Nostalgic abandoned [TOPIC] — mid-century to 1970s artifacts left in place, wallpaper patterns, rotary phones, old furniture, time capsule from another era",
    pt2: "Slow respectful approach, the pace of a mourner visiting, deliberate and unhurried",
    pt3: "Warm amber window light, slight haze and diffusion, golden tones, soft and gentle illumination",
    pt4: "Light gentle overgrowth, ivy slowly creeping, wildflowers in window frames, nature tender not violent",
    pt5: "Faded Kodachrome-inspired palette, warm amber bias, soft halation, fine film grain, slight vignette",
    pt6: "16mm film aesthetic, 24fps, warm flicker, characteristic 16mm grain structure and softness",
    pt7: "Deep nostalgia for a world that no longer exists, bittersweet beauty, the ache of memory"
  }
};

export const HASHTAGS = {
  facebook: "#AbandonedPlaces #ForgottenWorld #AbandonedHome #LostPlaces #AbandonedBeauty #DecayedWorld #ForgottenHistory #AbandonedLife #RuinedPlaces #GhostHouse #AbandonedPhotography #UrbanDecay #AbandonedHospital #ForgottenPlaces #AbandonedBuilding #NatureReclaims #AbandonedEverywhere #DecayedBeauty #UrbanExploration #Urbex",
  youtube: "#abandoned #abandonedhospital #urbexvideo #AIvideo #veo3 #abandonedplaces #forgottenworld #urbanexploration #AIgenerated #viral #shorts #trending #fyp #explore #discovery"
};

export const QUICK_TAGS = {
  scene: [
    { label: 'belongings', text: 'scattered personal belongings left behind' },
    { label: 'broken glass', text: 'broken windows with jagged glass edges' },
    { label: 'water stains', text: 'water damage staining walls floor to ceiling' },
    { label: 'rust', text: 'rusted metal fixtures and fittings' },
    { label: 'graffiti', text: 'graffiti on lower walls' },
    { label: 'birds', text: 'birds nesting in rafters' },
  ],
  camera: [
    { label: 'pan', text: 'slow 180° pan revealing full room' },
    { label: 'crane', text: 'creeping overhead crane descent' },
    { label: 'static', text: 'locked static shot, nothing moving' },
    { label: 'orbit', text: 'slow orbit around central subject' },
    { label: 'track through', text: 'forward tracking through doorway into next room' },
  ],
  lighting: [
    { label: 'overcast', text: 'soft diffused overcast light, no shadows' },
    { label: 'multi shafts', text: 'multiple broken windows casting parallel light shafts' },
    { label: 'green haze', text: 'green atmospheric haze from overgrowth outside' },
    { label: 'moonlight', text: 'moonlight silver through holes in ceiling' },
    { label: 'ember glow', text: 'fire ember glow warm light source' },
  ],
  vegetation: [
    { label: 'window ivy', text: 'ivy completely swallowing window openings' },
    { label: 'tree roots', text: 'tree roots lifting and cracking concrete floor' },
    { label: 'wildflowers', text: 'wildflowers growing from floor cracks' },
    { label: 'lichen', text: 'lichen patterns on stone walls' },
    { label: 'wall ferns', text: 'ferns growing from wall mortar' },
  ],
  color: [
    { label: 'cold blue', text: 'cold blue-grey tones, clinical horror feel' },
    { label: 'sepia warm', text: 'warm sepia amber, nostalgic tone' },
    { label: 'B&W', text: 'high contrast black and white' },
    { label: 'teal-orange', text: 'teal and orange Hollywood grade' },
    { label: 'flat doc', text: 'flat muted documentary grade' },
  ],
  tech: [
    { label: '16mm wide', text: 'wide 16mm lens, slight distortion' },
    { label: '50mm natural', text: '50mm natural perspective, no distortion' },
    { label: '85mm tele', text: '85mm compressed telephoto look' },
    { label: 'slow-mo', text: '48fps slow motion key moments' },
    { label: 'macro', text: 'extreme macro detail shots of decay' },
  ],
  mood: [
    { label: 'dread', text: 'creeping dread, something is wrong here' },
    { label: 'peaceful', text: 'peaceful surrender to time, beauty in impermanence' },
    { label: 'scale', text: 'overwhelming scale, human smallness' },
    { label: 'reverence', text: 'reverence for history, witnessing the past' },
  ],
};
