# Veno Foundry

Veno Foundry is Veno's project portfolio for desktop applications, developer tools, web platforms, and game prototypes. It presents each project with source-backed capabilities, current delivery status, technology choices, and authentic project imagery where available.

## Stack

- Next.js 16 App Router
- React 19 and TypeScript
- Tailwind CSS 4
- Framer Motion
- Lucide icons

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Next.js. If port `3000` is already occupied, Next.js selects the next available port.

## Validate

```bash
npm run lint
npm run build
```

## Project Content

Project cards and detail pages are driven by [`src/data/projects.ts`](src/data/projects.ts). The source and presentation audit for each portfolio entry is maintained in [`docs/project-card-sources.md`](docs/project-card-sources.md).

Local visual assets live in [`public/images`](public/images). Card, featured-project, and project-detail components are in [`src/components/projects`](src/components/projects) and [`src/app/projects`](src/app/projects).

## License

All rights reserved. Source code and project assets may not be reused or redistributed without permission.
