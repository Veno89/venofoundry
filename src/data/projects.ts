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
      'Multi-format audio engine (FLAC, MP3, OGG, WAV, AAC, Opus) with gapless playback and ReplayGain normalization',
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
    shortDescription: 'A private, local-first Start menu replacement and Launchy-style quick launcher for 64-bit Windows 11 with multi-tier search.',
    longDescription: 'Vmenu is a private, local-first Start menu and keyboard launcher for 64-bit Windows 11. It integrates with Windows Explorer via a native taskbar hook without altering system files or replacing the shell. Built on Tauri and Rust, it features Win32/UWP discovery, Launchy-style fast app launching (Ctrl+Alt+Space), launch frequency ranking, and custom Place rails.',
    features: [
      'Native Windows Explorer taskbar integration via lightweight thread-specific hook DLL',
      'Deterministic multi-tier search with typo tolerance, acronym matching, and accent folding',
      'Launchy-style centered quick launcher alongside a full customizable Start menu',
      'Win32, Store, and UWP app discovery with nested folder trees and custom place rails',
      'Local privacy-first architecture with zero background telemetry or cloud dependencies'
    ],
    tags: ['Tauri', 'Rust', 'Next.js', 'Windows COM', 'Desktop Launcher'],
    platforms: ['Windows 11 (64-bit)'],
    techStack: ['Rust', 'Tauri', 'Next.js', 'React', 'TypeScript', 'Windows Shell COM APIs', 'Tailwind CSS'],
    links: {},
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
    shortDescription: 'A self-hosted single-node application platform for managing multi-service Git deployments, Docker builds, and managed PostgreSQL databases.',
    longDescription: 'Vcloudrunner is a self-hosted single-node application platform monorepo designed to deliver a modern PaaS experience on one server. It handles multi-service Git repositories, BullMQ-backed Docker container builds, live SSE deployment streaming, managed PostgreSQL provisioning with credential rotation, and custom domain routing via Caddy.',
    features: [
      'Multi-service project deployment (up to 12 services) from Git with live SSE build logs and rollbacks',
      'Managed PostgreSQL resource provisioning with runtime health checks and credential rotation',
      'Automatic reverse proxy and custom domain TLS lifecycle management via Caddy',
      'Encrypted environment variable storage with bulk .env import and export capabilities'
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
    shortDescription: 'A private, client-side PDF manipulation tool and editor that merges, reorders, searches, and exports documents entirely in the browser.',
    longDescription: 'VViewer is a zero-telemetry, client-side PDF document editor built with React, TypeScript, pdf-lib, and pdfjs-dist. All document operations—merging, reordering thumbnails with drag-and-drop, rotating, page-range extraction, and in-document full-text search—run strictly locally in the browser with full offline PWA support.',
    features: [
      'Client-side PDF merging, page reordering, rotation, deletion, and typed range extraction',
      'In-browser full-text search across document pages with highlights and snippet previews',
      'Session restoration, timeline snapshots, and direct client-side PDF generation and printing',
      'Zero server uploads or telemetry for complete document privacy, installable as a PWA'
    ],
    tags: ['React 18', 'TypeScript', 'pdf-lib', 'pdfjs-dist', 'PWA', 'Client-Side'],
    platforms: ['Browser (Web / PWA)'],
    techStack: ['React 18', 'TypeScript', 'Vite', 'pdf-lib', 'pdfjs-dist', '@dnd-kit', 'Zustand', 'Tailwind CSS'],
    links: {
      github: 'https://github.com/Veno89/VViewer',
    },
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
    longDescription: 'Skolskribenten is a Next.js 14 SaaS application designed for Swedish teachers. It streamlines incident reports, learning logs, and curriculum checklist planning. Built with a defensive privacy architecture, all notes are scrubbed of Swedish personal names and PII in the browser before AI processing via Claude.',
    features: [
      'Client and server-side personal data scrubbing for Swedish names and identifiers prior to AI generation',
      'Curriculum checklist lesson planning with cloud synchronization and gap analysis',
      'Drafting station for incident reports, learning logs, Unikum-ready summaries, and weekly letters',
      'Supabase authentication, Stripe subscription billing, and teacher preference defaults'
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
    longDescription: 'Everlasting Oblivion: Limbo Trial is a browser-playable dark fantasy arena roguelite built with Phaser 3, TypeScript, and Vite. Players battle through an escalating 15-minute trial in Limbo, evolving 25 auto-weapons, gathering cursed relics, conquering elite waves and the multi-phase Limbo Warden, and submitting scores to a Supabase leaderboard.',
    features: [
      'Three playable condemned souls with distinct starter weapons and upgrade synergies',
      '25 auto-weapons with explicit level-7 evolutions and specialized upgrade branches',
      '16 enemy archetypes with adaptive threat scaling and a 3-phase Limbo Warden boss',
      'Run-only relics, blood shrines, deterministic balance lab, and online Supabase leaderboard'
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
    longDescription: 'Everlasting Oblivion: Descent is a dark-fantasy extraction deckbuilder built with TypeScript and Phaser 3. Centred on a vertical-slice Limbo expedition, it features pure TypeScript deterministic combat rules, dual-form transformations, Burden risk/reward management, skippable card/relic rewards, and persistent meta-progression across runs.',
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
