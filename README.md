# Monoframe

**A bilingual business-card site for a design and photography studio**

![Node 26](https://img.shields.io/badge/Node_26-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white) ![lit-html](https://img.shields.io/badge/lit--html-324FFF?style=flat-square&logo=lit&logoColor=white) ![no build step](https://img.shields.io/badge/no_build_step-555555?style=flat-square) [![Apache 2.0](https://img.shields.io/badge/licence-Apache_2.0-blue?style=flat-square)](LICENSE)

[What it does](#what-it-does) · [Features](#features) · [How it is built](#how-it-is-built) · [Run](#run) · [Security](#security) · [Credits](#credits-and-licence)

<img src="docs/screenshots/monoframe.png" width="900" alt="Monoframe">

## What it does

- One page: who, what, selected work and experience, in English and Dutch.
- Light and dark, save as vCard, and a clean A4 print.

### More screenshots

Wide screens: the same page at 1440 and 3840 wide.

<img src="docs/screenshots/monoframe-1440.png" width="900" alt="Monoframe">

<img src="docs/screenshots/monoframe-3840.png" width="900" alt="Monoframe">

## Features

| Feature | What you get |
| --- | --- |
| **Hero** | Name, roles, short bio, KvK number and place. |
| **Contact** | Copy buttons, WhatsApp, GitHub and a save as vCard (name, email, phone and registration number are blacked out in the screenshots). |
| **Experience and education** | A timeline with a Work / Education filter. |
| **Roots** | A short line on where the work comes from. |
| **Dock** | Theme, language, Contact and Save contact, always in reach. English and Dutch, light and dark, and a clean A4 page when printed. |

### Feature screenshots

**Hero**

<img src="docs/screenshots/f1-hero.png" width="524" alt="Hero">

<table>
<tr>
<td valign="top"><b>Experience and education</b><br><br><img src="docs/screenshots/f3-path.png" width="524" alt="Experience and education"></td>
<td valign="top"><b>Roots</b><br><br><img src="docs/screenshots/f4-roots.png" width="263" alt="Roots"></td>
</tr>
</table>

**Dock**

<img src="docs/screenshots/f5-dock.png" width="226" alt="Dock">

## How it is built

<img src="docs/diagrams/how-it-works.svg" width="900" alt="How Monoframe works">

| Layer | How |
| --- | --- |
| **Front end** | Static HTML, CSS and ES modules on the shared site kit; Trusted Types and a strict CSP |
| **Back end** | A small local Node static server; a static host needs the same headers (see Security) |
| **Data** | No database, no API, no user data: every text lives in `js/content.mjs` |
| **Speed** | Fingerprinted files cached for a year, ETag revalidation (304), gzip and brotli |
| **Safety** | Serves the page, its icon, `css/` and `js/` only; own strict CSP |
| **Quality** | Both languages are checked for the same keys |

### Coding notes

- **A static site, not an app.** No database, no API, no user data. Plain HTML, CSS and ES modules; no framework or build step. It replaced the earlier Next.js version.
- **Content is data.** `js/content.mjs` holds every text in English and Dutch; `js/site.mjs` lays out the page; the look and behaviour (bento grid, spotlight cards, dock, timeline, print CSS, theme, language, reveal on scroll, copy, vCard) come from the shared site kit: `shared/design/site.css` and `shared/js/site-kit.mjs`.
- **Served by the shared suite server** (`createSuite`) with the strict CSP and Trusted Types of every suite. `server.mjs` serves only page files (the allow-list in `allow.mjs`) and `/shared/`; pages carry fingerprinted `?v=` links and js/css with the current fingerprint are kept a year (`serveAppFile` in `shared/node/asset-links.mjs`); the page itself is `no-cache` (ETag, 304) and JS imports stay plain, so they revalidate. A static web server can host the same files with `/shared/` next to them, if it sends the security headers.
- **One test** checks that both languages have the same keys (`js/content.test.mjs`); the allow-list by `allow.test.mjs` and the server by `shared/node/suite-*.test.mjs`.
- Theme and language: the dock has a light/dark toggle (follows the OS until you choose) and an EN/NL toggle, both from the shared library (`shared/js/suite-config.mjs`, `i18n.mjs`, `site-kit.mjs`); all page text is in `js/content.mjs` in both languages, checked by `js/content.test.mjs`.

## Run

Needs **Node 26** and the [web apps checkout](https://github.com/or1n/or1ns-web-apps).

```powershell
node monoframe/server.mjs
```

Then open `http://localhost:<port>/`.

A Windows tray can start it: `shared\tray\publish.ps1 -Only monoframe`.

### Tray menu

Default ports are in `shared/apps.json`. A different port can be set from the tray menu "Port: ... (change...)" and is saved as `ports.json` in the user data folder. The Chrome extension only reaches the hub on the default port unless its `manifest.json` entries are edited; other trays need a restart after a change.

<img src="docs/screenshots/03-tray-menu.png" width="171" alt="Monoframe tray menu">

## Security

No database, forms, accounts or analytics. The site may be indexed by search engines, and `/shared/` gives out only the files the page needs. The browser keeps the menu position (localStorage `monoframe.dock`) and, once you choose them, theme and language (cookies `suite_theme` and `suite_lang`, also in localStorage). The server logs refused, failed and slow requests with their address path, and the IP address of a client that is refused repeatedly; log files are capped per day and removed after 30 days (checked when the server starts). `/metrics`, the log and health details answer only on this PC. The contact details on the page are public on purpose.

Hosting: behind a reverse proxy on the same PC, the proxy must send `X-Forwarded-For`, and `MSC_SECURITY` (or `shared/security.json`) needs `trustProxy: ["127.0.0.1"]` and `allowedHosts: ["<public name>"]`. Another web server must send the headers itself: `Content-Security-Policy` (see `allow.mjs`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: same-origin`, `Permissions-Policy` and, over HTTPS, `Strict-Transport-Security`.

Report a problem privately through this repository's GitHub security advisories.

## Related

[All repositories](https://github.com/or1n/or1ns-web-apps) · [Shared UI library](https://github.com/or1n/or1ns-web-shared)

## Credits and licence

Code and design by or1n, under the [Apache License 2.0](LICENSE) ([NOTICE](NOTICE)). Third-party material is listed in [CREDITS.md](CREDITS.md) and keeps its own terms.

<!-- shared:begin -->
> [!NOTE]
> **How this is made.** I'm a software developer (or1n). I build and learn in the open and use AI coding assistants, mainly Claude (Anthropic), to draft, review and explain code. I design, test and decide every change myself.
<!-- shared:end -->
