# Media Audit

Last reviewed: 2026-08-22

The portfolio only labels screenshots and captures according to what they show. A promotional render is not presented as gameplay, and private-build captures are identified as development material.

## Asset Inventory

| Asset | Intrinsic size | Format | Served crop | Portfolio use |
|---|---:|---|---|---|
| `everlasting-oblivion.png` | 1440 × 900 | PNG | Contain | Private Descent development capture |
| `everlasting-oblivion-hub.png` | 1440 × 900 | PNG | Contain | Main Everlasting Oblivion development capture |
| `kvarterio.png` | 1440 × 900 | PNG | Contain | Private Kvarterio development capture |
| `limbo-trials.png` | 1440 × 900 | PNG | Contain | Limbo Trial gameplay capture |
| `powersuit.png` | 1280 × 720 | PNG | Cover | PowerSuit promotional render |
| `skolskribenten.png` | 1440 × 900 | PNG | Contain | Private Skolskribenten development capture |
| `vcloudrunner.jpg` | 1024 × 1024 | JPEG | Contain | Vcloudrunner development dashboard capture |
| `vmenu.png` | 1105 × 756 | PNG | Contain | Private Vmenu development capture |
| `vplayer.png` | 1363 × 958 | PNG | Contain | Public-beta VPlayer product screenshot |
| `vviewer.png` | 2090 × 1117 | PNG | Contain | Live VViewer product screenshot |

Cards and case studies render these local files through `next/image`, with responsive `sizes` and lazy loading below the fold. The validator checks that each referenced file exists, its extension matches its encoded format, and its intrinsic dimensions are readable.

## Current Gaps

- PowerSuit: capture actual in-game combat, flight, and precision-rifle aiming. Keep the existing armor render labeled as a promotional render until then.
- VViewer: capture an active document-editing state that clearly shows a concrete edit or reorder workflow.
- Vcloudrunner: confirm the existing dashboard image came from a development build and replace it if its provenance cannot be confirmed.
- Everlasting Oblivion: Descent: add a route, card-combat, or extraction-choice capture when one is ready for public presentation.

## Capture Standard

- Use an image from the product, game, or development environment rather than a generic substitute.
- Remove personal data, credentials, private documents, and unreleased third-party assets before adding a capture.
- Write descriptive alt text for the visible interface or gameplay state.
- Set the media kind to `Product screenshot`, `Development capture`, `Gameplay capture`, or `Promotional render`.
- Explain the source and state in the caption. Do not imply a public release, hosted demo, or gameplay state that the image does not prove.
- Place the file in `public/images`, add it to the corresponding project in `src/data/projects.ts`, and run `npm run validate:data`.
