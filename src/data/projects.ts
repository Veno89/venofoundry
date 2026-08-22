export type ProjectType = 'App' | 'Game' | 'Tool';
export type ProjectStatus =
  | 'Released'
  | 'Public Beta'
  | 'Active Development'
  | 'In Development'
  | 'Tech Demo'
  | 'Prototype'
  | 'Concept';

export type ProjectAvailability =
  | 'Download public beta'
  | 'Open live application'
  | 'Source available'
  | 'Private development build'
  | 'Development case study'
  | 'Not publicly available';

export type ProjectMediaKind =
  | 'Product screenshot'
  | 'Development capture'
  | 'Gameplay capture'
  | 'Promotional render';

export interface ProjectMedia {
  src: string;
  alt: string;
  kind: ProjectMediaKind;
  caption: string;
  fit?: 'cover' | 'contain';
}

export interface Project {
  id: string;
  name: string;
  type: ProjectType;
  category: string;
  status: ProjectStatus;
  availability: ProjectAvailability;
  availabilityDetail: string;
  primaryAudience: string;
  role: string;
  lastVerified: string;
  shortDescription: string;
  longDescription: string;
  features: string[];
  limitations?: string[];
  nextMilestone?: string;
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
  media?: ProjectMedia[];
  projectFamily?: 'Everlasting Oblivion';
  relationship?: string;
  accent?: string;
  sortOrder?: number;
}

const lastVerified = '2026-08-22';

export const projects: Project[] = [
  // --- APPS & TOOLS ---
  {
    id: 'vplayer',
    name: 'VPlayer',
    type: 'App',
    category: 'Windows Application',
    status: 'Public Beta',
    availability: 'Download public beta',
    availabilityDetail: 'Windows installers are published on GitHub Releases.',
    primaryAudience: 'People who want a local desktop music library and player.',
    role: 'Independent builder',
    lastVerified,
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
    media: [
      {
        src: '/images/vplayer.png',
        alt: 'VPlayer desktop interface with an album grid, track list, playback controls, and spectrum visualizer.',
        kind: 'Product screenshot',
        caption: 'VPlayer desktop interface showing the local library and visualizer.',
        fit: 'contain',
      },
    ],
    nextMilestone: 'Continue refining the public beta and release workflow.',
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
    availability: 'Download public beta',
    availabilityDetail: 'The unsigned Vmenu 1.2.0-beta.1-r9 Windows 11 x64 preview installer is available directly from this portfolio.',
    primaryAudience: 'Windows 11 users who prefer a local, keyboard-first launcher.',
    role: 'Independent builder',
    lastVerified,
    shortDescription: 'A local-first Start menu replacement for 64-bit Windows 11 with a Quick Launch window, multi-tier search, and optional floating web and Steam panels.',
    longDescription: 'Vmenu is a local-first Start menu and keyboard launcher for 64-bit Windows 11. It integrates with Windows Explorer via a native taskbar hook without altering system files or replacing the shell. Built on Tauri and Rust, it features Win32/UWP discovery, a centered Quick Launch window (Ctrl+Alt+Space), launch frequency ranking, custom Place rails, and optional floating web-search and Steam library panels.',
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
    links: {
      download: '/downloads/vmenu-1.2.0-beta.1-r9-windows-x64-setup.exe',
    },
    image: '/images/vmenu.png',
    imageAlt: 'Vmenu application launcher showing the search bar, places rail, and launcher controls',
    imageFit: 'contain',
    media: [
      {
        src: '/images/vmenu.png',
        alt: 'Vmenu development interface showing the launcher search field, app tiles, and a places rail.',
        kind: 'Development capture',
        caption: 'Development capture of the Vmenu launcher interface.',
        fit: 'contain',
      },
    ],
    limitations: ['The preview installer is not digitally signed yet, so Windows may show a Microsoft Defender SmartScreen warning.'],
    nextMilestone: 'Complete release validation and code signing before promoting the preview to a signed release.',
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
    availability: 'Source available',
    availabilityDetail: 'The public repository documents a self-hosted setup; no hosted instance is offered.',
    primaryAudience: 'Developers operating a small self-hosted application platform.',
    role: 'Independent builder',
    lastVerified,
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
    image: '/images/vcloudrunner.jpg',
    imageAlt: 'Vcloudrunner deployment dashboard and service architecture',
    media: [
      {
        src: '/images/vcloudrunner.jpg',
        alt: 'Vcloudrunner development dashboard showing deployment and service information.',
        kind: 'Development capture',
        caption: 'Development capture of the Vcloudrunner operations dashboard.',
        fit: 'contain',
      },
    ],
    limitations: [
      'The platform is intentionally single-node and not a polished hosted SaaS.',
      'Automated backup execution and restore execution remain manual operational work.',
    ],
    nextMilestone: 'Validate the single-node operating model with real projects before considering multi-node work.',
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
    availability: 'Open live application',
    availabilityDetail: 'The public app runs in the browser with document processing kept local.',
    primaryAudience: 'People who need to edit or reorganize PDFs without uploading them to a service.',
    role: 'Independent builder',
    lastVerified,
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
    media: [
      {
        src: '/images/vviewer.png',
        alt: 'VViewer browser editor showing PDF thumbnails, a document preview, search results, and editing controls.',
        kind: 'Product screenshot',
        caption: 'VViewer editing workflow with page thumbnails, preview, and search controls.',
        fit: 'contain',
      },
    ],
    limitations: ['OCR is not implemented; search and text copy require PDFs with embedded selectable text.'],
    nextMilestone: 'Continue beta hardening through the documented quality plan.',
    featured: true,
    accent: '#10b981',
    sortOrder: 4,
  },
  {
    id: 'skolskribenten',
    name: 'Skolskribenten',
    type: 'App',
    category: 'Web Application',
    status: 'Active Development',
    availability: 'Open live application',
    availabilityDetail: 'The public site and account entry are available at skolskribenten.com while the product remains in active development.',
    primaryAudience: 'Swedish teachers planning lessons and drafting school documentation.',
    role: 'Independent builder',
    lastVerified,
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
    links: {
      demo: 'https://skolskribenten.com/',
    },
    image: '/images/skolskribenten.png',
    imageAlt: 'Skolskribenten teacher workspace and lesson planning interface',
    media: [
      {
        src: '/images/skolskribenten.png',
        alt: 'Skolskribenten development workspace showing Swedish lesson-planning content and controls.',
        kind: 'Development capture',
        caption: 'Development capture of the lesson-planning workspace.',
        fit: 'contain',
      },
    ],
    limitations: ['The product is not yet production-ready; planning sync is not collaboration-grade real-time editing.'],
    nextMilestone: 'Finish the production-readiness work tracked in the project roadmap.',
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
    availability: 'Open live application',
    availabilityDetail: 'The public Kvarterio website and interactive product demo are available at kvarterio.com.',
    primaryAudience: 'Swedish housing associations, joint-property associations, and property owners.',
    role: 'Independent builder',
    lastVerified,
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
    links: {
      demo: 'https://kvarterio.com/',
    },
    image: '/images/kvarterio.png',
    imageAlt: 'Kvarterio housing association member portal and administration overview',
    media: [
      {
        src: '/images/kvarterio.png',
        alt: 'Kvarterio development dashboard showing a housing association member and administration interface.',
        kind: 'Development capture',
        caption: 'Development capture of the Kvarterio administration interface.',
        fit: 'contain',
      },
    ],
    nextMilestone: 'Continue the product and operational work documented in the roadmap.',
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
    availability: 'Source available',
    availabilityDetail: 'The public source includes a desktop client and signaling-server setup; no hosted public service is listed.',
    primaryAudience: 'Developers exploring a self-hosted WebRTC voice-chat stack.',
    role: 'Independent builder',
    lastVerified,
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
    availability: 'Source available',
    availabilityDetail: 'The Unity project is public; no standalone public download is listed.',
    primaryAudience: 'Players and developers interested in third-person combat, flight, and technical game systems.',
    role: 'Independent builder',
    lastVerified,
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
    media: [
      {
        src: '/images/powersuit.png',
        alt: 'Promotional render of the PowerSuit armored character holding a precision rifle.',
        kind: 'Promotional render',
        caption: 'Promotional render, not an in-game gameplay screenshot.',
      },
    ],
    limitations: [
      'The current environments, enemies, effects, and audio are tech-demo content rather than final production art.',
      'The scope explicitly excludes multiplayer, progression systems, and a commercial-store release.',
    ],
    nextMilestone: 'Complete the remaining manual feel, GPU, lifecycle, and visual-production validation gates.',
    featured: false,
    accent: '#f97316',
    sortOrder: 8,
  },
  {
    id: 'limbo-trials',
    name: 'Everlasting Oblivion: Limbo Trial',
    type: 'Game',
    category: 'Browser Game',
    status: 'Prototype',
    availability: 'Open live application',
    availabilityDetail: 'The browser game is playable at limbotrials.netlify.app, with its source also available publicly.',
    primaryAudience: 'Players and developers interested in dark-fantasy arena-survival roguelites.',
    role: 'Independent builder',
    lastVerified,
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
      demo: 'https://limbotrials.netlify.app/',
      github: 'https://github.com/Veno89/limbotrials',
    },
    image: '/images/limbo-trials.png',
    imageAlt: 'Everlasting Oblivion Limbo Trial arena gameplay showing weapon evolutions and enemy hordes',
    media: [
      {
        src: '/images/limbo-trials.png',
        alt: 'Limbo Trial gameplay showing the player character, enemies, status HUD, and weapon effects in an arena.',
        kind: 'Gameplay capture',
        caption: 'Gameplay capture from a local Limbo Trial build.',
        fit: 'contain',
      },
    ],
    projectFamily: 'Everlasting Oblivion',
    relationship: 'The arena-survival prototype in the Everlasting Oblivion collection.',
    nextMilestone: 'Follow the documented progress and combat-expansion work for the prototype.',
    featured: true,
    accent: '#dc2626',
    sortOrder: 9,
  },
  {
    id: 'everlasting-oblivion-descent',
    name: 'Everlasting Oblivion: Descent',
    type: 'Game',
    category: 'Roguelike Deckbuilder',
    status: 'In Development',
    availability: 'Private development build',
    availabilityDetail: 'The Limbo vertical-slice build is under private development; a future itch.io browser demo is planned but not published.',
    primaryAudience: 'Players interested in deliberate deckbuilding, extraction choices, and dark-fantasy systems.',
    role: 'Independent builder',
    lastVerified,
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
    media: [
      {
        src: '/images/everlasting-oblivion.png',
        alt: 'Descent development interface showing a dark-fantasy route, cards, and game information.',
        kind: 'Development capture',
        caption: 'Development capture from the private Descent vertical-slice build.',
        fit: 'contain',
      },
    ],
    projectFamily: 'Everlasting Oblivion',
    relationship: 'The extraction deckbuilder vertical slice in the Everlasting Oblivion collection.',
    limitations: [
      'The current release target is Limbo only; later circles, additional classes, and several long-term systems are post-demo.',
      'Public release browser-matrix and owner acceptance work remain open.',
    ],
    nextMilestone: 'Complete the release-readiness work for the planned browser demo.',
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
    availability: 'Private development build',
    availabilityDetail: 'No public build or repository is published for the main action-roguelike project.',
    primaryAudience: 'Players interested in top-down action roguelikes with a persistent hub-to-dungeon loop.',
    role: 'Independent builder',
    lastVerified,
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
    media: [
      {
        src: '/images/everlasting-oblivion-hub.png',
        alt: 'Everlasting Oblivion development capture showing a gothic town hub and game interface.',
        kind: 'Development capture',
        caption: 'Development capture from the main Everlasting Oblivion action-roguelike build.',
        fit: 'contain',
      },
    ],
    projectFamily: 'Everlasting Oblivion',
    relationship: 'The main top-down action roguelike in the Everlasting Oblivion collection.',
    limitations: [
      'Audio and animation assets are currently placeholders while the architecture remains ready for owned production assets.',
      'The project is private and still under active architecture hardening.',
    ],
    nextMilestone: 'Continue the documented quality-gated architecture and gameplay roadmap.',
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
    availability: 'Private development build',
    availabilityDetail: 'No public build, demo, or repository is published for this project.',
    primaryAudience: 'Players interested in turn-based deckbuilding roguelikes.',
    role: 'Independent builder',
    lastVerified,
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

export const projectFamilies = {
  'Everlasting Oblivion': {
    name: 'Everlasting Oblivion',
    description: 'A set of distinct dark-fantasy game experiments: the main action roguelike, an arena-survival prototype, and an extraction deckbuilder vertical slice.',
  },
} as const;

export function getProjectDetailHref(project: Pick<Project, 'id' | 'type'>) {
  return project.type === 'Game' ? `/games/${project.id}` : `/projects/${project.id}`;
}

export function getPrimaryMedia(project: Project) {
  return project.media?.[0];
}

export function getProjectExternalActions(project: Project) {
  const actions: Array<{ href: string; label: string; kind: 'download' | 'demo' | 'source' | 'site' }> = [];

  if (project.links.download) {
    actions.push({ href: project.links.download, label: 'Download beta', kind: 'download' });
  }

  if (project.links.demo) {
    actions.push({ href: project.links.demo, label: 'Open live app', kind: 'demo' });
  }

  if (project.links.primary) {
    actions.push({ href: project.links.primary, label: 'Visit project site', kind: 'site' });
  }

  if (project.links.github) {
    actions.push({ href: project.links.github, label: 'View source', kind: 'source' });
  }

  return actions;
}

export function getProjectPrimaryAction(project: Project) {
  return getProjectExternalActions(project)[0] ?? null;
}

export function getAvailableNow() {
  return projects.filter(
    (project) => project.availability === 'Download public beta' || project.availability === 'Open live application',
  );
}

export function getSourceAvailable() {
  return projects.filter((project) => project.availability === 'Source available');
}

export function getInTheForge() {
  return projects.filter((project) => project.availability === 'Private development build');
}

export function getRelatedProjects(project: Project) {
  if (!project.projectFamily) {
    return [];
  }

  return projects.filter(
    (candidate) => candidate.projectFamily === project.projectFamily && candidate.id !== project.id,
  );
}

function isHttpUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}

function isSiteLocalDownload(value: string) {
  return /^\/downloads\/[a-z0-9][a-z0-9._-]*$/i.test(value);
}

export function validateProjectData(data: readonly Project[] = projects) {
  const errors: string[] = [];
  const ids = new Set<string>();
  const sortOrders = new Set<number>();
  const validStatuses = new Set<ProjectStatus>([
    'Released',
    'Public Beta',
    'Active Development',
    'In Development',
    'Tech Demo',
    'Prototype',
    'Concept',
  ]);
  const validAvailability = new Set<ProjectAvailability>([
    'Download public beta',
    'Open live application',
    'Source available',
    'Private development build',
    'Development case study',
    'Not publicly available',
  ]);
  const requiredDestinations: Partial<Record<ProjectAvailability, keyof Project['links']>> = {
    'Download public beta': 'download',
    'Open live application': 'demo',
    'Source available': 'github',
  };

  for (const project of data) {
    if (!project.id.trim() || ids.has(project.id)) {
      errors.push(`Project IDs must be unique and non-empty: ${project.id || '(empty)'}.`);
    }
    ids.add(project.id);

    if (!project.name.trim() || !project.shortDescription.trim() || !project.longDescription.trim()) {
      errors.push(`Project ${project.id} requires a name, short description, and long description.`);
    }

    if (!validStatuses.has(project.status)) {
      errors.push(`Project ${project.id} has an invalid status: ${project.status}.`);
    }

    if (!validAvailability.has(project.availability)) {
      errors.push(`Project ${project.id} has an invalid availability: ${project.availability}.`);
    }

    if (!project.availabilityDetail.trim() || !project.primaryAudience.trim() || !project.role.trim() || !project.lastVerified.trim()) {
      errors.push(`Project ${project.id} requires availability context, audience, role, and last-verified date.`);
    }

    if (!project.features.length) {
      errors.push(`Project ${project.id} requires at least one implemented feature.`);
    }

    if (typeof project.sortOrder !== 'number' || sortOrders.has(project.sortOrder)) {
      errors.push(`Project ${project.id} requires a unique numeric sort order.`);
    }
    if (typeof project.sortOrder === 'number') {
      sortOrders.add(project.sortOrder);
    }

    const requiredDestination = requiredDestinations[project.availability];
    if (requiredDestination && !project.links[requiredDestination]) {
      errors.push(`Project ${project.id} claims "${project.availability}" but has no ${requiredDestination} destination.`);
    }

    for (const [label, link] of Object.entries(project.links)) {
      const isValidLocalDownload = label === 'download' && Boolean(link && isSiteLocalDownload(link));
      if (link && !isHttpUrl(link) && !isValidLocalDownload) {
        errors.push(`Project ${project.id} has an invalid ${label} link.`);
      }
    }

    if (project.image && !project.image.startsWith('/images/')) {
      errors.push(`Project ${project.id} image must use a local /images/ path.`);
    }

    for (const media of project.media ?? []) {
      if (!media.src.startsWith('/images/')) {
        errors.push(`Project ${project.id} media must use a local /images/ path.`);
      }
      if (!media.alt.trim() || !media.caption.trim()) {
        errors.push(`Project ${project.id} media requires non-empty alt text and a caption.`);
      }
    }

    if (project.image && project.media?.[0] && project.image !== project.media[0].src) {
      errors.push(`Project ${project.id} primary image and first media item must match.`);
    }
  }

  if (data.filter((project) => project.featured).length > 3) {
    errors.push('No more than three projects may be featured.');
  }

  if (errors.length > 0) {
    throw new Error(`Project data validation failed:\n- ${errors.join('\n- ')}`);
  }
}

validateProjectData();
