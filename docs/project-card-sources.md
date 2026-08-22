# Project Card Sources & Repository Mapping Matrix

This document provides the authoritative source-of-truth mapping between Veno Foundry project repositories, documentation, technology stacks, and website project cards.

Last Verified: 2026-08-22

---

## 1. Inventory & Source Matrix

### VPlayer
* **Project Name**: VPlayer
* **Repository**: `https://github.com/Veno89/Vplayer` (Public)
* **Website Slug / ID**: `vplayer`
* **Category**: Windows Application (Desktop Audio Player)
* **Primary Source Documents**:
  - `README.md` (Architecture, Rodio/Symphonia audio engine, 15 windows layout)
  - `CHANGELOG.md`
  - `src-tauri/Cargo.toml` & `package.json` (v0.9.43, Tauri 2.9, React 19, SQLite, Lofty, Zustand, Tailwind CSS)
* **Status Source**: Active releases with Windows NSIS/MSI bundles on GitHub Releases (v0.9.x series). Standardized status: `Public Beta`.
* **Technology Source**: Tauri 2, Rust, Rodio 0.21, Symphonia 0.5, Lofty 0.18, SQLite (rusqlite 0.30), React 19, Zustand, Tailwind CSS, Vite.
* **Public Links**:
  - GitHub Repository: `https://github.com/Veno89/Vplayer`
  - Releases / Downloads: `https://github.com/Veno89/Vplayer/releases`
* **Visual Asset**: `public/images/vplayer.png` (User-supplied VPlayer application screenshot.)
* **Known Discrepancies**: The README title is "VPlayer" and package is `vplayer`; previously presented with generic placeholder text. Reconciled with factual audio engine and multi-window metadata.

---

### Vmenu
* **Project Name**: Vmenu
* **Repository**: `https://github.com/Veno89/Vmenu` (Private)
* **Website Slug / ID**: `vmenu`
* **Category**: Windows Application (Start Menu & Quick Launch Window)
* **Primary Source Documents**:
  - `README.md` (Detailed Windows 11 Explorer hook architecture, multi-tier search engine, Quick Launch window, optional web-search and Steam surfaces)
  - `docs/architecture.md`, `docs/runtime-and-security-hardening.md`, `docs/ROADMAP.md`
  - `package.json` (v1.1.0) & `src-tauri/Cargo.toml`
* **Status Source**: Under active development with native Explorer DLL hooks and internal validation suites. Standardized status: `Active Development`; availability: `Download public beta`.
* **Technology Source**: Rust, Tauri, Next.js, React, TypeScript, Windows Shell COM APIs (`IShellLinkW`, `IPersistFile`), Tailwind CSS.
* **Public Links**:
  - Windows x64 preview installer (`1.2.0-beta.1-r9`): `/downloads/vmenu-1.2.0-beta.1-r9-windows-x64-setup.exe`
  - SHA-256: `5D9E1D8DDBC5966165743ABD170F582AE4EAFE459A8DCEB04E03CE31CB732B4E`
* **Visual Asset**: `public/images/vmenu.png` (User-supplied Vmenu application screenshot.)
* **Known Discrepancies**: Previously listed as a generic "Prototype" with `#` dead links. Reconciled with detailed native integration and search provider architecture. The current preview installer is intentionally labeled unsigned until code signing is complete.

---

### Vcloudrunner
* **Project Name**: Vcloudrunner
* **Repository**: `https://github.com/Veno89/Vcloudrunner` (Public)
* **Website Slug / ID**: `vcloudrunner`
* **Category**: Developer Tool (Self-Hosted PaaS Monorepo)
* **Primary Source Documents**:
  - `README.md` (Single-node PaaS architecture, Fastify API, BullMQ worker, Docker runtime, managed Postgres)
  - `docs/progress.md`, `docs/roadmap.md`
  - `apps/api/package.json`, `apps/dashboard/package.json`, `apps/worker/package.json`
* **Status Source**: Phase 4 MVP complete; managed Postgres and custom domain TLS lifecycle matured. Standardized status: `Active Development`.
* **Technology Source**: Fastify, Next.js App Router, TypeScript, Docker Engine, BullMQ, Redis, PostgreSQL 16, Drizzle ORM, Caddy reverse proxy.
* **Public Links**:
  - GitHub Repository: `https://github.com/Veno89/Vcloudrunner`
* **Visual Asset**: `public/images/vcloudrunner.jpg`
* **Known Discrepancies**: Previously listed with status "Concept" and `#` placeholder links despite a fully implemented Fastify/Next.js/BullMQ/Docker monorepo with 57 API endpoints. Reconciled to `Active Development`.

---

### VViewer
* **Project Name**: VViewer
* **Repository**: `https://github.com/Veno89/VViewer` (Public)
* **Website Slug / ID**: `vviewer`
* **Category**: Web Application (Client-Side PDF Tool)
* **Primary Source Documents**:
  - `README.md` (Client-side PDF editor, zero telemetry, local processing)
  - `package.json` (React 18, Vite, pdf-lib, pdfjs-dist, @dnd-kit, Zustand)
  - `AI_AUDIT_IMPROVEMENT_PLAN.md`
* **Status Source**: Functional client-side PDF tool with search, drag-and-drop page reordering, and PWA manifest. Standardized status: `Public Beta`.
* **Technology Source**: React 18, TypeScript, Vite, `pdf-lib`, `pdfjs-dist`, `@dnd-kit/core`, `@dnd-kit/sortable`, Zustand, Tailwind CSS.
* **Public Links**:
  - GitHub Repository: `https://github.com/Veno89/VViewer`
  - Live App: `https://vviewerpdf.netlify.app/`
* **Visual Asset**: `public/images/vviewer.png` (User-supplied VViewer application screenshot.)
* **Known Discrepancies**: Was previously missing entirely from the website. Added as a verified public tool.

---

### Skolskribenten
* **Project Name**: Skolskribenten
* **Repository**: `https://github.com/Veno89/skolskribenten` (Private)
* **Website Slug / ID**: `skolskribenten`
* **Category**: Web Application (Educational Workflow SaaS)
* **Primary Source Documents**:
  - `README.md` (Swedish teacher workspace, browser-side name controls, server-side sensitive-content checks, lesson planning, Claude AI)
  - `package.json` (Next.js 14, Supabase, Stripe, Claude API)
  - `docs/roadmap.md`, `docs/ai-governance.md`, `docs/done.md`
* **Status Source**: Advanced MVP / controlled-pilot stage with live planning workspace and Supabase Auth. Standardized status: `Active Development`.
* **Technology Source**: Next.js 14 App Router, TypeScript, Tailwind CSS, Supabase (Auth & Postgres), Stripe, Anthropic Claude API, Zod.
* **Public Links**:
  - Live App: `https://skolskribenten.com/`
* **Visual Asset**: `public/images/skolskribenten.png` (Captured from the local Next.js application on 2026-08-20.)
* **Known Discrepancies**: Was previously missing from the website. Added as a verified SaaS project with a public site and private repository.

---

### Kvarterio
* **Project Name**: Kvarterio
* **Repository**: `https://github.com/Veno89/kvarterio` (Private)
* **Website Slug / ID**: `kvarterio`
* **Category**: Web Application (Housing Association SaaS)
* **Primary Source Documents**:
  - `README.md` (BRF communication and administration SaaS)
  - `docs/PROJECT_OVERVIEW.md`, `docs/ARCHITECTURE.md`, `docs/ROADMAP.md`
  - `package.json` (Next.js, Prisma, PostgreSQL, Stripe, Nodemailer)
* **Status Source**: Advanced MVP with multi-tenant architecture, booking, and document modules. Standardized status: `In Development`.
* **Technology Source**: Next.js, React, TypeScript, Prisma ORM, PostgreSQL, Stripe, Nodemailer, Tailwind CSS.
* **Public Links**:
  - Live App: `https://kvarterio.com/`
* **Visual Asset**: `public/images/kvarterio.png` (Captured from the local Next.js application on 2026-08-20.)
* **Known Discrepancies**: Was previously missing from the website. Added as an active SaaS project with a public site and private repository.

---

### Vvoice
* **Project Name**: Vvoice
* **Repository**: `https://github.com/Veno89/Vvoice` (Public)
* **Website Slug / ID**: `vvoice`
* **Category**: Desktop Application (Voice Communication)
* **Primary Source Documents**:
  - `README.md` (WebRTC voice chat, Rust/Tauri desktop client, Node.js signaling server)
  - `client/package.json`, `client/src-tauri/Cargo.toml`, `server/package.json`
* **Status Source**: Desktop client prototype and Docker signaling server. Standardized status: `Prototype`.
* **Technology Source**: WebRTC (Opus, DTLS-SRTP), Tauri, Rust, React, TypeScript, Node.js WebSocket server, Docker, coturn.
* **Public Links**:
  - GitHub Repository: `https://github.com/Veno89/Vvoice`
* **Visual Asset**: Neutral styled project fallback.
* **Known Discrepancies**: Previously listed as "Concept" with `#` links. Reconciled to `Prototype` with valid public GitHub link.

---

### PowerSuit
* **Project Name**: PowerSuit
* **Repository**: `https://github.com/Veno89/powersuit` (Public)
* **Website Slug / ID**: `powersuit`
* **Category**: 3D Action Game (Unity Combat Tech Demo)
* **Primary Source Documents**:
  - `README.md` (Unity 6 Feel-First Combat and Flight Tech Demo, three-weapon loadout, six enemy archetypes)
  - `ROADMAP.md`, `PERFORMANCE.md`
  - `ProjectSettings/ProjectVersion.txt` (Unity `6000.5.7f1`)
* **Status Source**: End-to-end playable 3-zone combat sandbox certified in Development Build. Standardized status: `Tech Demo`.
* **Technology Source**: Unity 6, C#, HLSL custom shaders, Blender, Data-Driven runtime architecture.
* **Public Links**:
  - GitHub Repository: `https://github.com/Veno89/powersuit`
* **Visual Asset**: `public/images/powersuit.png` (Authored project render of power suit with precision rifle)
* **Known Discrepancies**: Was previously missing from the website. Added as a verified Forge game project.

---

### Everlasting Oblivion: Limbo Trial
* **Project Name**: Everlasting Oblivion: Limbo Trial
* **Repository**: `https://github.com/Veno89/limbotrials` (Public)
* **Website Slug / ID**: `limbo-trials`
* **Category**: Browser Game (Arena Survival Roguelite)
* **Primary Source Documents**:
  - `README.md` (15-minute trial, 25 auto-weapons with evolutions, 16 enemies, Supabase leaderboard)
  - `docs/PROGRESS.md`, `docs/ARCHITECTURE.md`
  - `package.json` (Phaser 3, Vite, Supabase, Netlify Functions)
* **Status Source**: Complete browser-playable arena prototype with headless smoke test validation. Standardized status: `Prototype`; availability: `Open live application`.
* **Technology Source**: Phaser 3, TypeScript, Vite, Vitest, Supabase, Netlify Functions, Tailwind CSS.
* **Public Links**:
  - Live App: `https://limbotrials.netlify.app/`
  - GitHub Repository: `https://github.com/Veno89/limbotrials`
* **Visual Asset**: `public/images/limbo-trials.png` (Captured from the local Vite game on 2026-08-20.)
* **Known Discrepancies**: Previously confused under generic "Everlasting Oblivion" card. Disambiguated into its distinct arena survival product identity and selected for the Featured section.

---

### Everlasting Oblivion: Descent
* **Project Name**: Everlasting Oblivion: Descent
* **Repository**: `https://github.com/Veno89/EverlastingOblivionDescent` (Private)
* **Website Slug / ID**: `everlasting-oblivion-descent`
* **Category**: Roguelike Deckbuilder (Extraction Deckbuilder)
* **Primary Source Documents**:
  - `README.md` (System-complete Limbo vertical-slice demo, Burden synergy, pure TS kernel)
  - `docs/demo-strategy.md`, `docs/roadmap.md`, `design.md`
  - `package.json` (Phaser 3, Zod, Vite, Vitest)
* **Status Source**: Phases 0–14 have complete implementation checkpoints for the system-complete, content-bounded Limbo vertical-slice demo targeting itch.io release. Standardized status: `In Development`.
* **Technology Source**: TypeScript (pure domain kernel), Phaser 3 (presentation), Vite, Vitest, Zod.
* **Public Links**: None (Private repository).
* **Visual Asset**: `public/images/everlasting-oblivion.png` (Captured from the local Vite game on 2026-08-20.)
* **Known Discrepancies**: Previously conflated with other Everlasting Oblivion projects. Disambiguated into the dedicated extraction deckbuilder game.

---

### Everlasting Oblivion
* **Project Name**: Everlasting Oblivion
* **Repository**: `https://github.com/Veno89/everlastingoblivion_phaser` (Private)
* **Website Slug / ID**: `everlasting-oblivion-phaser`
* **Category**: Action Roguelike (Top-Down Dungeon Crawler)
* **Primary Source Documents**:
  - `README.md` (Hub ↔ Dungeon loop, 10 Dante-inspired biomes, 10 canonical floor bosses)
  - `CHANGELOG.md`, `docs/architecture-direction.md`
  - `package.json` (Phaser 3, Vite, Vitest, Playwright)
* **Status Source**: Phases 1–5 complete (floor routing, boss content, consumables, biome sound). Standardized status: `In Development`.
* **Technology Source**: Phaser 3, TypeScript, Vite, Vitest, Playwright, Tailwind CSS.
* **Public Links**: None (Private repository).
* **Visual Asset**: `public/images/everlasting-oblivion-hub.png` (Captured from the local Vite game on 2026-08-20.)
* **Known Discrepancies**: Reconciled as the full top-down action roguelike dungeon crawler with town hub.

---

### The Descent
* **Project Name**: The Descent
* **Repository**: `https://github.com/Veno89/thedescent` (Private)
* **Website Slug / ID**: `the-descent`
* **Category**: Roguelike Deckbuilder (Slay the Spire-inspired Card Game)
* **Primary Source Documents**:
  - `README.md` (Turn-based deckbuilder, 184 cards, 3 classes, 71 relics, 15 potions, 63 events)
  - `ARCHITECTURE.md`, `CARD_AUDIT.md`
  - `package.json` (React 19, TypeScript, Zustand, Tailwind CSS, Vite)
* **Status Source**: Completed Phases 0–11 (Act 1 system-complete prototype). Standardized status: `In Development`.
* **Technology Source**: React 19, TypeScript, Zustand, Tailwind CSS, Vite, Vitest.
* **Public Links**: None (Private repository).
* **Visual Asset**: Neutral styled project fallback.
* **Known Discrepancies**: Was previously missing from the website. Added as a standalone deckbuilder game distinct from the Everlasting Oblivion series.

---

## 2. Excluded Repositories & Editorial Rationale

| Repository | Visibility | Editorial Decision | Rationale |
|---|---|---|---|
| `Vcompanion` | Public | Excluded | Empty 1-line placeholder repository ("This is the Vcompanion project"). |
| `Vhandler` | Public | Excluded | Empty repository without code or documentation. |
| `Vbuilder` | Public | Excluded | Generic boilerplate / starter foundation template rather than a public product. |
| `Karinsbirthday` | Private | Excluded | Private personal milestone event website. |
| `TheUndercroft` | Private | Excluded | Empty Firebase Studio template initialization. |
| `grabobilvardscenter` | Private | Excluded | Bespoke client booking site for a local car care shop in Gråbo, not a Veno Foundry product. |
| `SubPicker` | Private | Excluded | 2024 single-page standalone HTML/JS utility script; superseded by Skolskribenten. |
| `BulletHell` | Private | Excluded | 2025 single-script HTML canvas exercise; superseded by Limbo Trial & Everlasting Oblivion. |
| `everlastingoblivion` (vanilla) | Private | Excluded | Historical 2025 vanilla JS codebase; superseded by `everlastingoblivion_phaser` and `limbotrials`. |
| `medlemsklart` | Public | Excluded / Merged | Sister template of Kvarterio with overlapping Swedish association codebase. Kept Kvarterio as the primary portfolio representation. |
| `Veno-s-Workshop` | Private | Excluded | Legacy 2025 personal blog workshop; superseded by Veno Foundry. |
