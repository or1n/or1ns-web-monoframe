# Monoframe (or1ns-web-monoframe)



The front page of Monoframe: a digital business card and short resume of Orin Nickolay Mons, in English and Dutch.

| Part | What |
|---|---|
| Hero | Name, roles, short bio, KvK and place |
| Contact | Email and phone (with copy), WhatsApp, GitHub, save as vCard |
| What I do | Six capabilities with their tools |
| Selected work | Projects with their stack |
| Experience and education | Timeline with a Work / Education filter, and the long-term roots |

A floating dock holds light/dark, EN/NL, Contact and Save contact. Printing gives a clean A4 page.

## Run
```
node server.mjs
```
Then open http://127.0.0.1:8790/. Needs Node 22 or newer; no packages.

## What is different in this repo
- **A static site, not an app.** No database, no API, no user data. Plain HTML, CSS and ES modules; no framework or build step. It replaced the earlier Next.js version.
- **Content is data.** `js/content.mjs` holds every text in English and Dutch; `js/site.mjs` lays out the page; the look and behaviour (bento grid, spotlight cards, dock, timeline, print CSS, theme, language, reveal on scroll, copy, vCard) come from the shared site kit: `shared/design/site.css` and `shared/js/site-kit.mjs`.
- **Served by the shared suite server** (`createSuite`, port 8790) with the strict CSP and Trusted Types of every suite. `server.mjs` serves only page files (allow-list by extension, `server.mjs`, `tray` and `data` refused) and `/shared/`; pages carry fingerprinted `?v=` links and js/css with the current fingerprint are kept a year (`serveAppFile` in `shared/node/asset-links.mjs`); the page itself is `no-cache` (ETag, 304) and JS imports stay plain, so they revalidate. Any static web server can host the same files with `/shared/` next to them.
- **No tests of its own**; its server logic is the shared suite server, covered by `shared/node/suite-server.test.mjs`.

## Security and licence

- Your data stays on your computer: the data folder, databases, logs, tokens and exports are git-ignored and never committed. Report a problem privately through GitHub security advisories.
- Code is (c) or1n under the Attribution License in [LICENSE](LICENSE).
