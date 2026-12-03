// Each entry is one disc / series in the library.
// `why` is the thinking behind each project (shown as "Why I made this").
// These are drafts written from what each project does: rewrite them in your own words.
// `url`: the built project inside site/games/ — powers the Preview button.
// `note`: optional line shown in the preview bar (e.g. features that need a server).
window.SERIES = [
  {
    slug: 'alpine-peak',
    disc: 'ALPINE PEAK',
    name: 'Alpine Peak',
    kind: 'Tycoon · Pixel art',
    focus: 'World building', since: '2026', scope: 'Isometric sim',
    motif: 'mountains', accent: '#2f7fb3', tint: '#d8ecf6',
    description: 'A procedural 2:1 isometric pixel-art ski resort and alpine town tycoon. Grow a village across five elevations, string up lifts, and watch hundreds of skiers, balloons and paragliders fill the slopes.',
    stack: ['Vite', 'Canvas 2D', 'Sprite atlases'],
    tracks: ['174+ craftable varieties across 5 elevations', 'Winter Festival & Ferris Wheel', 'Night Mode 2.0', 'Mountain Coaster', '10 lift types & waterfalls', '247+ skiers, balloons & paragliders'],
    quotes: [['Behaviour', 'Every pixel has a job', 5], ['Method', 'Systems over scripts', 4.5]],
    why: {
      spark: "Tycoon games often hide their best moments inside menus and spreadsheets. I wanted a world you understand just by watching it.",
      question: "How might a busy simulation stay readable at a glance?",
      decisions: [
        "Isometric pixel art, so every building and skier reads even at tiny sizes.",
        "Five elevations, so growth has a direction: up the mountain.",
        "Night Mode and festivals, so returning to the same town still feels new."
      ],
      learned: "Readability is a design system. Every new sprite had to earn its place."
    },
    url: 'games/alpine-peak/index.html'
  },
  {
    slug: 'argon-tennis',
    disc: 'ARGON TENNIS',
    name: 'Argon Tennis',
    kind: '3D arcade · Sports',
    focus: 'Game feel', since: '2026', scope: 'Motion controls',
    motif: 'court', accent: '#6b3fd6', tint: '#e6defa',
    description: '3D arcade tennis with frantic racket kinematics, expressive characters, and webcam & phone motion controls — swing your actual arm and the racket follows.',
    stack: ['Three.js', 'Web Audio', 'Webcam pose'],
    tracks: ['Frantic racket kinematics', 'Expressive avatar faces & bodies', 'Webcam motion controls', 'Phone-as-racket companion', 'Swing VFX trails', 'Adaptive audio engine'],
    quotes: [['Feel', 'Swing first, think later', 5], ['Method', 'Juice in every hit', 5]],
    why: {
      spark: "The most social games I know get people standing up, swinging and laughing together. I wanted that feeling in a browser tab.",
      question: "Can a webcam or a phone make a swing feel as direct as holding a real racket?",
      decisions: [
        "Exaggerated racket motion, because believable beats realistic when tracking is fuzzy.",
        "Expressive characters, so a missed shot feels funny, not frustrating.",
        "Phone as racket, so no extra hardware stands between people and play."
      ],
      learned: "Strong feedback forgives imperfect input. Juicy hits made rough tracking feel fair."
    },
    url: 'games/argon-tennis/index.html',
    note: "Play against the AI right here. Phone-as-racket and online 1v1 need the project's relay server."
  },
  {
    slug: 'clockwork-sanctum',
    disc: 'CLOCKWORK',
    name: 'Clockwork Sanctum',
    kind: 'Puzzle-chase · Isometric',
    focus: 'Puzzle design', since: '2026', scope: 'Three.js',
    motif: 'gears', accent: '#c27a1c', tint: '#f7e6c6',
    description: 'A sunlit isometric clockwork puzzle-chase. Bounce golden sunbeams to shatter Stone Gargoyles, outsmart the stalking Shadow Rogue, and summon the Mage’s Astral Aid.',
    stack: ['Three.js', 'Vite', 'Custom HUD'],
    tracks: ['Sunbeam reflection puzzles', 'Stone Gargoyle encounters', 'The stalking Shadow Rogue', 'Mage’s Astral Aid', 'Contraption builder', 'Island world select'],
    quotes: [['Craft', 'Light is the key', 5], ['Method', 'Tension, then release', 4.5]],
    why: {
      spark: "I love puzzles where you can see the whole problem at once, but calm puzzles can lack tension.",
      question: "What if a sunlit logic puzzle also had something quietly hunting you?",
      decisions: [
        "Light as the core mechanic, so cause and effect are always visible.",
        "A Shadow Rogue that moves only when you move, so pressure never becomes a reflex test.",
        "One Astral Aid per island: a safety valve that still asks for a plan."
      ],
      learned: "Calm and tension can share one board when the rules are honest."
    },
    url: 'games/clockwork-sanctum/index.html'
  },
  {
    slug: 'koerner-hall',
    disc: 'KOERNER HALL',
    name: 'Koerner Hall — 1780 Fortepiano',
    kind: 'Acoustic simulation',
    focus: 'Spatial audio', since: '2026', scope: '1,135 seats',
    motif: 'hall', accent: '#9a5a2a', tint: '#efdcc9',
    description: 'An interactive 3D acoustic simulation of Toronto’s Koerner Hall with a CAD-reconstructed c. 1780 Stein-Schule fortepiano. Pick any of 1,135 seats and hear how the room changes the sound.',
    stack: ['Three.js', 'Web Audio', 'Baked lightmaps'],
    tracks: ['CAD-reconstructed 1780 fortepiano', '5 synchronized period recordings', 'Seat-dependent room acoustics', '1,135 selectable seats', 'Baked 4K oak lightmaps', 'HDR concert-hall lighting'],
    quotes: [['Listening', 'Every seat sounds different', 5], ['Method', 'Evidence over opinion', 5]],
    why: {
      spark: "Music online is a play button and a waveform. Where you sit changes what you hear, and that never shows up on screen.",
      question: "Can people hear the difference a seat makes before they ever buy a ticket?",
      decisions: [
        "A reconstructed hall and a period instrument, so the experiment is grounded in something real.",
        "Every one of 1,135 seats is selectable, because the choice is the interface.",
        "Baked oak lightmaps for warmth without a heavy rendering cost."
      ],
      learned: "The best explainer is a comparison people can make for themselves."
    },
    url: 'games/koerner-hall/index.html',
    note: "Large 3D hall and recordings: the first load can take a few seconds."
  },
  {
    slug: 'omni-product-studio',
    disc: 'OMNI STUDIO',
    name: 'Omni Product Studio',
    kind: 'AI tool · Video',
    focus: 'Creative tooling', since: '2026', scope: 'AI video',
    motif: 'studio', accent: '#d63f86', tint: '#f9dcea',
    description: 'Turn plain product photos into cinematic vibe reels. Upload a shot, choose a mood, and let the studio direct the camera, light and cut.',
    stack: ['React', 'Gemini', 'Node server'],
    tracks: ['Photo-to-reel pipeline', 'Mood & vibe presets', 'Image uploader with crop', 'Cinematic camera moves', 'Scrollable result rows', 'Video output player'],
    quotes: [['Craft', 'Photos that move', 4.5], ['Method', 'Taste, then tools', 5]],
    why: {
      spark: "Small sellers have great products but rarely the time or budget for video.",
      question: "How might one product photo become a reel that sells a mood, not just an object?",
      decisions: [
        "Mood presets instead of an empty prompt box, so people start from taste.",
        "One upload, one clear result, so the flow stays short.",
        "Results laid out side by side, because choosing is the real task."
      ],
      learned: "AI tools feel creative when they give people good defaults to react to."
    },
    url: 'games/omni-product-studio/index.html',
    note: "Interface preview. Generating reels needs the project's Node server and a Gemini API key."
  },
  {
    slug: 'parking-bench',
    disc: 'PARKING BENCH',
    name: 'Parking Bench Table Top Puzzle',
    kind: 'Puzzle · AI race',
    focus: 'Reasoning UX', since: '2026', scope: '6×6 puzzles',
    motif: 'grid', accent: '#e0482f', tint: '#f6ddd6',
    description: 'Race AI models across five solvable 6×6 3D sliding-car puzzles, with live visual thinking traces so you can watch each move being reasoned out.',
    stack: ['Three.js', 'Gemini', 'Solver'],
    tracks: ['5 solvable 6×6 levels', 'Race the AI', 'Live visual thinking traces', 'Built-in puzzle solver', 'Tabletop 3D world', 'Dual-bus adaptive audio'],
    quotes: [['Behaviour', 'Show the thinking', 5], ['Method', 'Every level solvable', 4.5]],
    why: {
      spark: "AI reasoning is mostly invisible: you get an answer, never the thinking behind it.",
      question: "How might people watch a model reason through a puzzle, move by move?",
      decisions: [
        "A small, familiar puzzle (sliding cars), so attention goes to the reasoning.",
        "Thinking traces drawn on the board itself, not hidden in a text log.",
        "Every level verified solvable, so a failure belongs to the solver, not the puzzle."
      ],
      learned: "Showing the process builds more trust than showing the score."
    },
    url: 'games/parking-bench/index.html',
    note: "Play the puzzles yourself. Racing the AI needs a Gemini API key."
  },
  {
    slug: 'pelican-campus-quest',
    disc: 'PELICAN QUEST',
    name: 'Pelican Campus Quest',
    kind: 'Open world · 3D',
    focus: 'Exploration', since: '2026', scope: 'Open world',
    motif: 'campus', accent: '#3d9a4f', tint: '#dcefd6',
    description: 'An open-world 3D bicycle game across a sunny Mountain View campus. Hunt 16 hidden chips, break out of the gym, free roam, or sit back on story auto-pilot.',
    stack: ['Three.js', 'GLB models', 'Web Audio'],
    tracks: ['16-chip treasure hunt', 'Gym Breakout', 'Free Roam mode', 'Story Auto-Pilot', 'Bikes & vehicles', 'Campus landmarks'],
    quotes: [['Behaviour', 'Curiosity is the map', 5], ['Method', 'Ride first, read later', 4.5]],
    why: {
      spark: "Campus maps tell you where things are, but not why they are worth visiting.",
      question: "Could exploring a place feel like a game you would choose to play?",
      decisions: [
        "A bicycle, because it moves at the speed you actually notice things.",
        "A hunt for 16 hidden chips, to give wandering a purpose.",
        "Story Auto-Pilot for people who want the tour without the controls."
      ],
      learned: "Give people a reason to wander and they find the details themselves."
    },
    url: 'games/pelican-campus-quest/index.html',
    note: "Big open world: the first load can take a while on slower machines."
  },
  {
    slug: 'pet-passport',
    disc: 'PET PASSPORT',
    name: 'Pet Passport Adventure',
    kind: 'AI story · Image',
    focus: 'Delight', since: '2026', scope: 'Image gen',
    motif: 'globe', accent: '#e07a9a', tint: '#fbe3ea',
    description: 'Send your pet on a global adventure. Upload a photo and get back a stamped passport of postcards from around the world, starring your pet.',
    stack: ['React', 'Gemini Image', 'Node server'],
    tracks: ['Upload your pet', 'Pick destinations', 'Generated postcards', 'Passport stamps', 'Shareable album', 'Playful onboarding'],
    quotes: [['Behaviour', 'Starts with people', 5], ['Feel', 'Pure joy, stamped', 5]],
    why: {
      spark: "People love their pets and love sharing them. I wanted a tiny tool built entirely around that joy.",
      question: "How might a single pet photo become a keepsake worth sharing?",
      decisions: [
        "A passport as the metaphor, because everyone knows stamps mean memories.",
        "Postcards as the output, a format made for sharing.",
        "A short, playful flow: upload, pick places, done."
      ],
      learned: "A familiar metaphor does half of the UX work for you."
    },
    url: 'games/pet-passport/index.html',
    note: "Interface preview. Creating postcards needs the project's server and a Gemini API key; its sample postcards are no longer hosted."
  },
  {
    slug: 'pocket-world',
    disc: 'POCKET WORLD',
    name: 'Pocket World Terrarium',
    kind: 'Cozy builder · 3D',
    focus: 'Cozy play', since: '2026', scope: 'Three.js',
    motif: 'orb', accent: '#2c8a74', tint: '#d6efe8',
    description: 'A cozy miniature world builder: a faceted terrarium planet suspended inside a glass orb on a walnut stand. Place tiny objects and watch your pocket world come alive.',
    stack: ['React', 'Three.js', 'Gemini'],
    tracks: ['Faceted planet terrain', 'Glass orb & walnut stand', 'Hundreds of miniatures', 'Room environment lighting', 'Procedural textures', 'AI world suggestions'],
    quotes: [['Feel', 'Small world, big calm', 5], ['Method', 'Detail at every scale', 4.5]],
    why: {
      spark: "Building games can feel like work, full of menus. I wanted one that feels like tending a plant on your desk.",
      question: "How small can a world be and still feel worth caring for?",
      decisions: [
        "A glass orb on a walnut stand, so the world feels like a precious object.",
        "Faceted low-poly terrain that reads cozy, not technical.",
        "AI suggestions as gentle nudges that never take over the build."
      ],
      learned: "Scale sets the mood. Making the world smaller made it feel more personal."
    },
    url: 'games/pocket-world/index.html',
    note: "Build your world freely. AI world suggestions need a Gemini API key."
  }
];

window.SKILLS = ['Game design', 'UX research', 'UI design', 'Three.js / WebGL', 'Creative coding', 'Prototyping'];

// The thinking behind the library itself (opened from "Thinking" in the menu).
window.THINKING = {
  intro: 'Every project here is an experiment I finished. This library is designed so you can feel how I think before you read a single case study.',
  points: [
    ['Why discs?', 'Each project is a complete piece, like an album. Discs make the work feel collectable: a shelf you can flip through instead of a grid you scroll past.'],
    ['Why the pen circle?', 'On paper I circle what matters. The site does the same, marking the one project you are looking at.'],
    ['Why a tracklist?', 'Every feature in a project was a deliberate choice. Listing them as tracks shows the work as a set of decisions, not a pile of screenshots.'],
    ['Why light and glass?', 'The projects are colourful and loud. A calm, frosted backdrop lets the work be the brightest thing on screen.'],
    ['Why the curtain?', 'Opening a series should feel like putting on a record: a short pause, the title, then the disc drops into place.']
  ]
};

window.ME = {
  name: 'Manisha Baroliya',
  role: 'Product & UX/UI Designer',
  bio: "I'm a Product & UX/UI Designer based in New Delhi, India, with 3+ years shipping end-to-end design across 10+ SaaS and B2B platforms: design systems, dashboards and accessible interfaces. This library is where I play. Every disc is a game or interactive experiment I designed and built to learn something new about motion, 3D and how people play.",
  links: [
    ['LinkedIn', 'https://www.linkedin.com/in/manisha-baroliya-488016265'],
    ['Behance', 'https://www.behance.net/manishabarol2023'],
    ['Dribbble', 'https://dribbble.com/manisha_baroliya'],
    ['Instagram', 'https://www.instagram.com/offical_manisha_baroliya'],
    ['GitHub', 'https://github.com/manisha22stylewithmini-spec'],
  ],
};
