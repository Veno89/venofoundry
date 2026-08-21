export type ProjectType = 'App' | 'Game' | 'Tool';
export type ProjectStatus =
  | 'Released'
  | 'Public Beta'
  | 'Active Development'
  | 'In Development'
  | 'Tech Demo'
  | 'Prototype'
  | 'Concept';

export interface Project {
  id: string;
  name: string;
  type: ProjectType;
  category: string;
  status: ProjectStatus;
  shortDescription: string;
  longDescription: string;
  features: string[];
  tags: string[];
  platforms: string[];
  techStack: string[];
  links: {
    primary?: string;
    secondary?: string;
    github?: string;
    download?: string;
    demo?: string;
    store?: string;
  };
  featured: boolean;
  image?: string;
  imageAlt?: string;
  imageFit?: 'cover' | 'contain';
  accent?: string;
  sortOrder?: number;
}

export const projects: Project[] = [
  // --- APPS & TOOLS ---
  {
    id: 'vplayer',
    name: 'VPlayer',
    type: 'App',
    category: 'Windows Application',
    status: 'Public Beta',
    shortDescription: 'A fast, lightweight native desktop music player with gapless playback, 10-band EQ, smart playlists, and SQLite library management.',
    longDescription: 'VPlayer is a high-performance desktop music player and audio library manager built with Tauri 2, Rust, and React 19. It delivers gapless playback, crossfade, and EBU R128 ReplayGain normalization via Symphonia and Rodio. Features include a real-time FFT visualizer, 15 modular draggable windows, incremental folder scanning, MusicBrainz integration, and a flexible tag editor.',
    features: [
      'Multi-format audio engine (FLAC, MP3, OGG, WAV, AAC, Opus, M4A) with gapless playback and ReplayGain normalization',
      '10-band equalizer with real-time DSP effects pipeline (reverb, echo, bass boost)',
      '15 modular draggable/resizable desktop windows, 8 layout presets, and custom theme editor',
      'Automated filesystem watching, incremental scanning, and SQLite library metadata indexing',
      'Rules-based smart playlists, queue history, and M3U/PLS playlist import and export'
    ],
    tags: ['Tauri 2', 'Rust', 'React 19', 'SQLite', 'Audio Engine', 'Windows'],
    platforms: ['Windows 10 / 11'],
    techStack: ['Rust', 'Tauri 2', 'React 19', 'Rodio', 'Symphonia', 'Lofty', 'SQLite', 'Zustand', 'Tailwind CSS', 'Vite'],
    links: {
      github: 'https://github.com/Veno89/Vplayer',
      download: 'https://github.com/Veno89/Vplayer/releases',
    },
    image: '/images/vplayer.png',
    imageAlt: 'VPlayer desktop audio player interface showing track list and spectrum visualizer',
    imageFit: 'contain',
    featured: true,
    accent: '#6366f1',
    sortOrder: 1,
  },
  {
    id: 'vmenu',
    name: 'Vmenu',
    type: 'App',
    category: 'Windows Application',
    status: 'Active Development',
    shortDescription: 'A private, local-first Start menu replacement for 64-bit Windows 11 with a Quick Launch window, multi-tier search, and optional floating web and Steam panels.',
    longDescription: 'Vmenu is a private, local-first Start menu and keyboard launcher for 64-bit Windows 11. It integrates with Windows Explorer via a native taskbar hook without altering system files or replacing the shell. Built on Tauri and Rust, it features Win32/UWP discovery, a centered Quick Launch window (Ctrl+Alt+Space), launch frequency ranking, custom Place rails, and optional floating web-search and Steam library panels.',
    features: [
      'Native Windows Explorer taskbar integration via lightweight thread-specific hook DLL',
      'Deterministic multi-tier search with typo tolerance, acronym matching, and accent folding',
      'Centered Quick Launch window with independent configurable shortcut alongside a full customizable Start menu',
      'Win32, Store, UWP, and packaged-app discovery with nested folder trees and user-managed shortcuts',
      'Optional floating web-search bar and Steam library sidebar, both disabled by default for new profiles',
      'Local privacy-first architecture with zero background telemetry or cloud dependencies'
    ],
    tags: ['Tauri', 'Rust', 'Next.js', 'Windows COM', 'Desktop Launcher'],
    platforms: ['Windows 11 (64-bit)'],
    techStack: ['Rust', 'Tauri', 'Next.js', 'React', 'TypeScript', 'Windows Shell COM APIs', 'Tailwind CSS'],
    links: {},
    image: '/images/vmenu.png',
    imageAlt: 'Vmenu application launcher showing the search bar, places rail, and launcher controls',
    imageFit: 'contain',
    featured: false,
    accent: '#3b82f6',
    sortOrder: 2,
  },
  {
    id: 'vcloudrunner',
    name: 'Vcloudrunner',
    type: 'Tool',
    category: 'Developer Tool',
    status: 'Active Development',
    shortDescription: 'A self-hosted, single-node application platform for deploying multi-service Git repositories to Docker with managed PostgreSQL, health controls, and an operations dashboard.',
    longDescription: 'Vcloudrunner is a self-hosted, single-node application platform monorepo designed to deliver a modern PaaS experience on one server. It handles multi-service Git repositories, BullMQ-backed Docker builds, live SSE deployment logs, managed PostgreSQL provisioning, and custom-domain routing via Caddy. The dashboard includes account sign-in, project membership, deployment lifecycle controls, encrypted environment variables, and managed database health and credential rotation.',
    features: [
      'Deploy up to 12 services per repository with live SSE logs, redeploy, and rollback controls',
      'Per-service Docker health checks, restart policies, resource settings, and API/worker status visibility',
      'Managed PostgreSQL with generated credentials, linked-service injection, runtime checks, rotation, and recovery tracking',
      'Session-backed account access, project membership, scoped API tokens, and encrypted .env import and export'
    ],
    tags: ['Fastify', 'Next.js', 'Docker', 'PostgreSQL', 'Redis', 'BullMQ', 'Caddy'],
    platforms: ['Linux / Docker (Self-Hosted)'],
    techStack: ['Fastify', 'Next.js', 'TypeScript', 'Docker Engine', 'BullMQ', 'Redis', 'PostgreSQL', 'Drizzle ORM', 'Caddy'],
    links: {
      github: 'https://github.com/Veno89/Vcloudrunner',
    },
    image: '/images/vcloudrunner.png',
    imageAlt: 'Vcloudrunner deployment dashboard and service architecture',
    featured: false,
    accent: '#06b6d4',
    sortOrder: 3,
  },
  {
    id: 'vviewer',
    name: 'VViewer',
    type: 'Tool',
    category: 'Web Application',
    status: 'Public Beta',
    shortDescription: 'A client-side PDF editor that merges, reorders, searches, and exports documents locally in the browser, with no uploads, accounts, or telemetry.',
    longDescription: 'VViewer is a browser-based PDF editor built with React, TypeScript, pdf-lib, and pdfjs-dist. All document processing happens locally in the browser: no uploads, accounts, or telemetry. It merges PDFs, reorders multi-selected thumbnails with drag-and-drop, rotates or deletes pages, extracts typed page ranges, searches embedded text, restores sessions, and exports or prints the resulting document with baseline PWA support.',
    features: [
      'Merge PDFs, reorder and multi-select page thumbnails, rotate or delete pages, and extract typed ranges',
      'Undo and redo page-structure changes, sort or dedupe pages, and extract odd or even pages',
      'Search, highlight, and copy embedded PDF text with result navigation and snippets',
      'Export profiles, printing, session restoration, timeline snapshots, privacy controls, and baseline PWA support'
    ],
    tags: ['React 18', 'TypeScript', 'pdf-lib', 'pdfjs-dist', 'PWA', 'Client-Side'],
    platforms: ['Browser (Web / PWA)'],
    techStack: ['React 18', 'TypeScript', 'Vite', 'pdf-lib', 'pdfjs-dist', '@dnd-kit', 'Zustand', 'Tailwind CSS'],
    links: {
      github: 'https://github.com/Veno89/VViewer',
      demo: 'https://vviewerpdf.netlify.app/',
    },
    image: '/images/vviewer.png',
    imageAlt: 'VViewer PDF editor showing document pages, search, and editing controls',
    imageFit: 'contain',
    featured: false,
    accent: '#10b981',
    sortOrder: 4,
  },
  {
    id: 'skolskribenten',
    name: 'Skolskribenten',
    type: 'App',
    category: 'Web Application',
    status: 'Active Development',
    shortDescription: 'A privacy-first workspace for Swedish educators to draft school documentation, plan curriculum-aligned lessons, and receive assisted AI drafting.',
    longDescription: 'Skolskribenten is a Next.js 14 SaaS workspace designed for Swedish teachers. It streamlines incident reports, learning logs, and curriculum checklist planning with browser-side name and identifier controls plus server-side sensitive-content checks before AI generation. Drafting source notes and generated output are intentionally not stored as generation history, while planning sync and support are explicit storage flows.',
    features: [
      'Browser-side name and identifier controls paired with server-side sensitive-content checks before AI drafting',
      'Curriculum checklist lesson planning with cloud synchronization, conflict handling, and gap analysis',
      'Drafting station for incident reports, learning logs, Unikum-ready summaries, weekly letters, and local draft recovery',
      'Supabase authentication, Stripe recurring and one-time billing, teacher preferences, and account-data controls'
    ],
    tags: ['Next.js 14', 'TypeScript', 'Supabase', 'Claude AI', 'Stripe', 'Tailwind CSS'],
    platforms: ['Web (SaaS)'],
    techStack: ['Next.js 14', 'TypeScript', 'Supabase (Auth & Postgres)', 'Anthropic Claude API', 'Stripe', 'Tailwind CSS'],
    links: {},
    image: '/images/skolskribenten.png',
    imageAlt: 'Skolskribenten teacher workspace and lesson planning interface',
    featured: false,
    accent: '#f59e0b',
    sortOrder: 5,
  },
  {
    id: 'kvarterio',
    name: 'Kvarterio',
    type: 'App',
    category: 'Web Application',
    status: 'In Development',
    shortDescription: 'A digital management and communication SaaS platform for Swedish housing cooperatives, joint-property associations, and property owners.',
    longDescription: 'Kvarterio is a modern SaaS platform tailored for Swedish housing associations (BRF) and property owners. It provides instant deployment of public association websites and secure member intranets for booking resources, managing errands, archiving board documents, and handling member communications.',
    features: [
      'Public association website and authenticated private resident intranet',
      'Resource booking calendar, board document archive, and errand ticket management',
      'Role-based access control with multi-tenant architecture and Stripe billing integration'
    ],
    tags: ['Next.js', 'Prisma', 'PostgreSQL', 'Stripe', 'SaaS', 'Tailwind CSS'],
    platforms: ['Web (SaaS)'],
    techStack: ['Next.js', 'TypeScript', 'Prisma ORM', 'PostgreSQL', 'Stripe', 'Tailwind CSS', 'Nodemailer'],
    links: {},
    image: '/images/kvarterio.png',
    imageAlt: 'Kvarterio housing association member portal and administration overview',
    featured: false,
    accent: '#0ea5e9',
    sortOrder: 6,
  },
  {
    id: 'vvoice',
    name: 'Vvoice',
    type: 'Tool',
    category: 'Desktop Application',
    status: 'Prototype',
    shortDescription: 'A low-latency voice chat application featuring WebRTC Opus audio, a Rust/Tauri desktop client, and a Node.js signaling server.',
    longDescription: 'Vvoice is an experimental voice communication app combining a lightweight Rust/Tauri desktop shell with WebRTC audio streaming. It uses the Opus codec, echo cancellation, and DTLS-SRTP encryption, with a dedicated Node.js signaling server and coturn TURN/STUN integration for cross-network connectivity.',
    features: [
      'High-quality low-latency Opus audio with noise suppression and echo cancellation',
      'Direct peer-to-peer and relayed streams via WebSocket signaling and TURN servers',
      'Desktop client shell with OS push-to-talk integration and system tray controls'
    ],
    tags: ['WebRTC', 'Rust', 'Tauri', 'React', 'Node.js', 'WebSocket'],
    platforms: ['Desktop (Windows, macOS, Linux)'],
    techStack: ['Tauri', 'Rust', 'React', 'TypeScript', 'WebRTC', 'Node.js', 'WebSocket', 'Docker'],
    links: {
      github: 'https://github.com/Veno89/Vvoice',
    },
    featured: false,
    accent: '#8b5cf6',
    sortOrder: 7,
  },

  // --- GAMES & TECH DEMOS ---
  {
    id: 'powersuit',
    name: 'PowerSuit',
    type: 'Game',
    category: '3D Action Game',
    status: 'Tech Demo',
    shortDescription: 'A playable single-player Unity 6 third-person combat and flight tech demo featuring a three-weapon tactical loadout and multi-zone encounters.',
    longDescription: 'PowerSuit is an original single-player third-person powered-suit action tech demo built in Unity 6 and C#. It integrates responsive ground locomotion, 28 m/s flight boosting, propulsion heat mechanics, a three-weapon loadout (Precision Rifle with actual optical scope, Assault Rifle, charged Heavy Plasma Cannon), suit abilities, and six enemy archetypes across a structured three-zone sandbox.',
    features: [
      'Fluid ground movement and 3D flight with shared propulsion heat resource management',
      'Tactical three-weapon arsenal: scoped Precision Rifle, Assault Rifle, and charged Heavy Plasma Cannon',
      'Suit combat abilities: shoulder micro-rockets, targeted lightning strike, and void-orb ultimate',
      'Six data-driven enemy archetypes with pooled combat entities across a three-zone combat sandbox',
      'In-game development console for runtime parameter tuning, spawning, and diagnostics'
    ],
    tags: ['Unity 6', 'C#', '3D Combat', 'Flight Mechanics', 'Tech Demo'],
    platforms: ['Windows (Desktop / Unity 6)'],
    techStack: ['Unity 6', 'C#', 'HLSL Shaders', 'Blender', 'Data-Driven Architecture'],
    links: {
      github: 'https://github.com/Veno89/powersuit',
    },
    image: '/images/powersuit.png',
    imageAlt: 'PowerSuit tactical combat render featuring the powered armor suit and precision rifle',
    featured: true,
    accent: '#f97316',
    sortOrder: 8,
  },
  {
    id: 'limbo-trials',
    name: 'Everlasting Oblivion: Limbo Trial',
    type: 'Game',
    category: 'Browser Game',
    status: 'Prototype',
    shortDescription: 'A fast-paced browser arena survival roguelite featuring 25 auto-weapons with evolutions, 16 enemy types, and an escalating 15-minute trial.',
    longDescription: 'Everlasting Oblivion: Limbo Trial is a browser-playable dark fantasy arena roguelite built with Phaser 3, TypeScript, and Vite. Players battle through an escalating 15-minute trial in Limbo, assemble a five-weapon build from 25 evolving auto-weapons, gather cursed relics, conquer elite waves and the multi-phase Limbo Warden, then carry browser-local permanent progression into later runs.',
    features: [
      'Three playable condemned souls with distinct starter weapons and upgrade synergies',
      '25 auto-weapons with explicit level-7 evolutions and specialized upgrade branches',
      '16 enemy archetypes with adaptive threat scaling and a 3-phase Limbo Warden boss',
      'Five-weapon builds, run-only relics, blood shrines, local permanent progression, and online Supabase leaderboard'
    ],
    tags: ['Phaser 3', 'TypeScript', 'Vite', 'Roguelite', 'Arena Survival', 'Supabase'],
    platforms: ['Browser (Web)'],
    techStack: ['Phaser 3', 'TypeScript', 'Vite', 'Vitest', 'Supabase', 'Netlify Functions', 'Tailwind CSS'],
    links: {
      github: 'https://github.com/Veno89/limbotrials',
    },
    image: '/images/limbo-trials.png',
    imageAlt: 'Everlasting Oblivion Limbo Trial arena gameplay showing weapon evolutions and enemy hordes',
    featured: false,
    accent: '#dc2626',
    sortOrder: 9,
  },
  {
    id: 'everlasting-oblivion-descent',
    name: 'Everlasting Oblivion: Descent',
    type: 'Game',
    category: 'Roguelike Deckbuilder',
    status: 'In Development',
    shortDescription: 'A dark-fantasy extraction deckbuilder about carrying dangerous, valuable Burdens deeper through the nine circles of Hell.',
    longDescription: 'Everlasting Oblivion: Descent is a system-complete, content-bounded vertical-slice demo of a dark-fantasy extraction deckbuilder. Players conduct a Limbo expedition using a deterministic pure TypeScript combat kernel with Phaser 3 presentation, making deliberate choices around dual forms, Damnation, Burdens, skippable rewards, and what to extract. Reliquary extraction is the first release endpoint; future circles are inspectable but intentionally unavailable until their content exists.',
    features: [
      'Deterministic pure TypeScript combat kernel strictly separated from Phaser presentation',
      'Expedition route planning with visible threat scaling, typed events, and Fading Names circle law',
      'Burden synergy system balancing carried valuable relics against severe gameplay drawbacks',
      'Persistent profile progression with Memories, Remnants, Souls, and sanctuary recovery'
    ],
    tags: ['TypeScript', 'Phaser 3', 'Deckbuilder', 'Extraction', 'Dark Fantasy', 'Zod'],
    platforms: ['Browser (Web / itch.io)'],
    techStack: ['TypeScript', 'Phaser 3', 'Vite', 'Vitest', 'Zod', 'Tailwind CSS'],
    links: {},
    image: '/images/everlasting-oblivion.png',
    imageAlt: 'Everlasting Oblivion Descent dark fantasy extraction deckbuilder interface',
    featured: false,
    accent: '#8a0303',
    sortOrder: 10,
  },
  {
    id: 'everlasting-oblivion-phaser',
    name: 'Everlasting Oblivion',
    type: 'Game',
    category: 'Action Roguelike',
    status: 'In Development',
    shortDescription: 'A dark-fantasy top-down action roguelike extraction game with a persistent hub-to-dungeon loop and 10 Dante-inspired dungeon floors.',
    longDescription: 'Everlasting Oblivion is a top-down dark-fantasy action roguelike built with TypeScript and Phaser 3. It features a hub-to-dungeon gameplay loop with persistent building construction, 10 procedurally generated Dante-inspired floors (Limbo to Pandemonium), 10 canonical floor bosses with phase-driven AI, and class mastery combat paths.',
    features: [
      'Hub-to-dungeon loop with town building construction and class meta-progression',
      'Procedural dungeon generation across 10 Dante-inspired biomes with 10 unique floor bosses',
      'Real-time melee, ranged, and magic combat with 5 status effects and consumable buffs',
      'Procedural item generation with 5 rarity tiers and affix rolling'
    ],
    tags: ['Phaser 3', 'TypeScript', 'Action Roguelike', 'Dungeon Crawler', 'Extraction'],
    platforms: ['Browser (Web)'],
    techStack: ['TypeScript', 'Phaser 3', 'Vite', 'Vitest', 'Playwright', 'Tailwind CSS'],
    links: {},
    image: '/images/everlasting-oblivion-hub.png',
    imageAlt: 'Everlasting Oblivion gothic town hub and dungeon crawler environment',
    featured: false,
    accent: '#991b1b',
    sortOrder: 11,
  },
  {
    id: 'the-descent',
    name: 'The Descent',
    type: 'Game',
    category: 'Roguelike Deckbuilder',
    status: 'In Development',
    shortDescription: 'A turn-based deckbuilding roguelike inspired by Slay the Spire with 184 unique cards, 3 distinct classes, and 71 passive relics.',
    longDescription: 'The Descent is a turn-based deck-building roguelike built with React 19, TypeScript, and Tailwind CSS. It offers deep tactical card combat featuring 184 unique cards across 3 character classes (Wrathborn, Soulreaper, Oathbound), 71 relics, 15 potions, 63 random story events, procedural maps, and persistent run statistics.',
    features: [
      'Three playable classes with custom mechanics: Wrathborn (self-damage), Soulreaper (poison), Oathbound (defense)',
      '184 unique cards, 71 passive relics, and 15 consumable potions',
      'Procedural map generation with combat, elite, merchant, rest site, and event nodes',
      'Persistent collection browser, unlock system, and multi-slot save game management'
    ],
    tags: ['React 19', 'TypeScript', 'Deckbuilder', 'Turn-Based', 'Zustand'],
    platforms: ['Browser (Web)'],
    techStack: ['React 19', 'TypeScript', 'Zustand', 'Tailwind CSS', 'Vite', 'Vitest'],
    links: {},
    featured: false,
    accent: '#b91c1c',
    sortOrder: 12,
  },
];

export const getApps = () => projects.filter((p) => p.type === 'App' || p.type === 'Tool');
export const getGames = () => projects.filter((p) => p.type === 'Game');
export const getFeatured = () => projects.filter((p) => p.featured);
