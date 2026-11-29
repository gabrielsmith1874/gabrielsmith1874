# danielnikitin.ca: full content capture for a redesign

Captured 2026-11-29. The site's robots.txt allows all crawlers. It is a small static site on Vercel: 2 HTML templates plus `data.js`, and the pages are built with JavaScript.

## What's here

| Path | What it is |
|---|---|
| `raw/danielnikitin.ca/` | The original source files: `index.html`, `publication.html` (one template for every paper; `?paper=slug` picks the paper), `styles.css`, `data.js`, `brain.js`, `posthog-init.js`, `profile_picture.png`, `website_cv.pdf` |
| `rendered/*.txt` | The visible text of each page after JavaScript ran. **This is the actual content.** |
| `rendered/*.html` | The DOM of each page after JavaScript ran |
| `screenshots/*-desktop.png`, `*-mobile.png` | Full-page captures at 1440px and 390px wide |
| `cv.txt` | Text extracted from the 5-page CV PDF |
| `urls.txt` | Every page in the sitemap |

## Site map
- **Home** (`/`): a single scrolling page with 3 sections:
  - **Hero:** tagline "Studying how the brain responds to *reward*." plus a bio, a round portrait and links to email, LinkedIn, Google Scholar and ResearchGate.
  - **Publications:** 6 papers and 3 talks. One talk has a YouTube recording (`FDjVxhMY8vQ`).
  - **Background:** education, 4 research roles, and a link to the CV.
- **Publication breakdowns** (`/publication?paper=…`):
  - Live, with interactive charts written in plain language: `spine-mortality-80` and `dcm-mental-health`.
  - "Coming soon" stubs: `fooled-by-frequency` and `thoracolumbar-infection`.

## Where to edit content
`data.js` holds the `PUBLICATIONS` and `TALKS` arrays, and both pages render from it. The two live breakdowns have their content (charts, numbers, prose) hardcoded inside `publication.html`.

## Current design system (from `styles.css`)
- **Theme:** dark only. Background `#0A0B14`; surfaces `#12131F` and `#171827`; text `#EDEAE3`, muted text `#8D90A3`.
- **Accents:** amber `--signal #E8A33D` and periwinkle `--synapse #7C8CFF`.
- **Type:** Fraunces for display, IBM Plex Sans for body, JetBrains Mono for labels and nav. All three load from Google Fonts.
- **Signature element:** `brain.js` draws an animated canvas of neuron nodes and links behind every page, with a brain-shaped cluster around the portrait. It respects `prefers-reduced-motion`.
- **Layout:** max width 1120px; sticky blurred header with pill navigation.
- **Analytics:** PostHog with session replay, proxied through `/ingest`.

## Things to note for the redesign
- **Year mismatch:** the CV dates the Spine Open paper 2025; the website says 2026.
- **CV-only content:** the CV has more than the site shows: volunteering, posters, awards, teaching and certifications. The site only links to the CV for these.
- **Broken link:** the "Surgical Decision-Making…" paper links to the JAAOS journal homepage, not to the paper itself.
- **Large photo:** `profile_picture.png` is 1.7 MB and should be compressed.
- **Long publication list:** it's one flat list. The neuroscience thesis work and the spine-surgery papers could be grouped or filtered separately.
