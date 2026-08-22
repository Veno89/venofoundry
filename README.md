# Veno Foundry

Veno Foundry is Veno's project portfolio for desktop applications, developer tools, web platforms, and game prototypes. It presents each project with source-backed capabilities, current delivery status, technology choices, and authentic project imagery where available.

## Stack

- Next.js 16 App Router
- React 19 and TypeScript
- Tailwind CSS 4
- Lucide icons

## Run Locally

```bash
npm ci
npm run dev
```

Open the local URL printed by Next.js. If port `3000` is already occupied, Next.js selects the next available port.

## Validate

```bash
npm run validate:data
npm run typecheck
npm run lint
npm run build
```

`npm run build` runs the project-data and local-media validator first. It verifies IDs, statuses, availability claims, public CTA destinations, media descriptions, sort order, featured-project limits, image paths, file formats, and intrinsic dimensions under `public/images`.

After building, start the production server and run the HTTP smoke suite in another terminal:

```bash
npm run start
npm run test:smoke
```

Set `SMOKE_BASE_URL` when the server is not available at `http://127.0.0.1:3000`. The suite checks every project route, unique metadata, structured data, internal links, security headers, SEO endpoints, the custom 404, homepage landmarks, and contact/skip-link safety.

## Project Content

Project cards and detail pages are driven by [`src/data/projects.ts`](src/data/projects.ts). The source and presentation audit for each portfolio entry is maintained in [`docs/project-card-sources.md`](docs/project-card-sources.md).

Local visual assets live in [`public/images`](public/images). For every new image, add a matching `media` entry with concise, descriptive alt text, a provenance-aware media kind, and an honest caption. Keep the `image` field aligned with the first media item. The open capture backlog is in [`docs/media-audit.md`](docs/media-audit.md).

Card, featured-project, and project-detail components are in [`src/components/projects`](src/components/projects) and [`src/app/projects`](src/app/projects). Public availability is intentionally separate from development status: do not add a download, demo, or repository CTA unless the public destination has been verified.

## Contact

The site intentionally uses email and GitHub links instead of a contact form. It does not collect, store, or relay message content, and requires no email-service credentials.

## Deployment

The site is configured for Netlify and defaults its canonical URL to `https://venofoundry.netlify.app`. Set `NEXT_PUBLIC_SITE_URL` to the final public origin during a production build when a controlled custom domain is available. This value is used for canonical URLs, Open Graph URLs, structured data, `robots.txt`, and `sitemap.xml`.

Do not set the variable to a preview URL. After changing it, run `npm run build` and verify `sitemap.xml` on the deployed site.

## License

All rights reserved. Source code and project assets may not be reused or redistributed without permission.
