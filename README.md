# Monoframe (or1ns-web-monoframe)

**A bilingual business-card site for a design and photography studio**

<!-- showcase:begin -->

[![Open repo](https://img.shields.io/badge/Open%20repo-or1ns--web--monoframe-2ea043?style=for-the-badge&logo=github)](https://github.com/or1n/or1ns-web-monoframe)

**MSClassic:** [Hub (Wiki)](https://github.com/or1n/or1ns-web-msclassic-hub) · [Sin Builder](https://github.com/or1n/or1ns-web-msclassic-sin-builder) · [Scroll Lab](https://github.com/or1n/or1ns-web-msclassic-scroll-lab) · [Market](https://github.com/or1n/or1ns-web-msclassic-market) · [NX Portfolio](https://github.com/or1n/or1ns-web-msclassic-nx-portfolio) · [Chrome extension](https://github.com/or1n/or1ns-web-msclassic-market-chromium-extension) · [Tray](https://github.com/or1n/or1ns-web-msclassic-tray)  
**Personal:** [Planner](https://github.com/or1n/or1ns-web-personal-planner) · [Resume Builder](https://github.com/or1n/or1ns-web-personal-resume) · [Invoices](https://github.com/or1n/or1ns-web-personal-invoices) · [Expense Splitter](https://github.com/or1n/or1ns-web-personal-splitter) · [App Inventory](https://github.com/or1n/or1ns-web-personal-app-inventory) · [Tray](https://github.com/or1n/or1ns-web-personal-tray)  
**Monoframe:** [Monoframe site](https://github.com/or1n/or1ns-web-monoframe)  
**Shared base:** [Shared UI/UX library](https://github.com/or1n/or1ns-web-shared)

**Theme.** A flat, non-pixel theme with its own loading screen. The pixel-art style is only for the MapleStory Classic web apps, MWatch and the Chrome extension.

### How Monoframe works

![How Monoframe works](docs/diagrams/how-it-works.svg)

### Screenshots

**Stack.** Front end: static HTML, CSS and ES modules, flat non-pixel theme, bilingual. Back end: a small Node 26 static server on port 8790 (any static host works too).

#### Hero block

The top of the studio site: name, tagline and contact line, in the Dutch and English versions.

<img src="docs/screenshots/01-hero.png" width="745" alt="Hero block">

#### Selected work

The work section: project cards with a title and a one-line description each.

<img src="docs/screenshots/02-work.png" width="900" alt="Selected work">

#### Light theme

The same site in the light theme.

<img src="docs/screenshots/99-light.png" width="745" alt="Light theme">

Dark theme, transparent PNG, one isolated element, rounded corners, tight crop; one light-theme shot per repo.

<!-- showcase:end -->

The front page of Monoframe: a digital business card and short resume of Orin Nickolay Mons, in English and Dutch.

| Part | What |
|---|---|
| Hero | Name, roles, short bio, KvK and place |
| Contact | Email and phone (with copy), WhatsApp, GitHub, save as vCard |
| What I do | Six capabilities with their tools |
| Selected work | Projects with their stack |
| Experience and education | Timeline with a Work / Education filter, and the long-term roots |

A floating dock holds light/dark, EN/NL, Contact and Save contact. Printing gives a clean A4 page.

## Features

### Page
- Hero with name, roles, short bio, KvK and place.
- Contact with copy buttons, WhatsApp, GitHub and a save as vCard.
- Six capabilities with their tools, and selected work with each project's stack.
- Experience and education timeline with a Work / Education filter.

### Comfort
- English and Dutch.
- Light and dark theme.
- A floating dock with theme, language, Contact and Save contact.
- A clean A4 page when printed.

## Tray

The Monoframe tray starts, stops and watches the site on port 8790.

![Monoframe tray menu](docs/screenshots/03-tray-menu.png)

## Run
```
node server.mjs
```
Then open http://127.0.0.1:8790/. Needs Node 22 or newer; no packages.

## How it works and how it is coded
- **A static site, not an app.** No database, no API, no user data. Plain HTML, CSS and ES modules; no framework or build step. It replaced the earlier Next.js version.
- **Content is data.** `js/content.mjs` holds every text in English and Dutch; `js/site.mjs` lays out the page; the look and behaviour (bento grid, spotlight cards, dock, timeline, print CSS, theme, language, reveal on scroll, copy, vCard) come from the shared site kit: `shared/design/site.css` and `shared/js/site-kit.mjs`.
- **Served by the shared suite server** (`createSuite`, port 8790) with the strict CSP and Trusted Types of every suite. `server.mjs` serves only page files (allow-list by extension, `server.mjs`, `tray` and `data` refused) and `/shared/`; pages carry fingerprinted `?v=` links and js/css with the current fingerprint are kept a year (`serveAppFile` in `shared/node/asset-links.mjs`); the page itself is `no-cache` (ETag, 304) and JS imports stay plain, so they revalidate. Any static web server can host the same files with `/shared/` next to them.
- **No tests of its own**; its server logic is the shared suite server, covered by `shared/node/suite-server.test.mjs`.

## Security and licence

- Your data stays on your computer: the data folder, databases, logs, tokens and exports are git-ignored and never committed. Report a problem privately through GitHub security advisories.
- Code is (c) or1n under the Attribution License in [LICENSE](LICENSE).
