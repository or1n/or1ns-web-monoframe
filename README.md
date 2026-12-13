# Monoframe (or1ns-web-monoframe)

The front page of Monoframe: a digital business card and short resume of Orin Nickolay Mons. One page in English and Dutch:

| Part | What |
|---|---|
| Hero | Name, roles, short bio, KvK and place |
| Contact | Email and phone (with copy), WhatsApp, GitHub, save as vCard |
| What I do | Six capabilities with their tools |
| Selected work | Projects with their stack |
| Experience and education | Timeline with a Work / Education filter, and the long-term roots |

A floating dock at the bottom holds light/dark, EN/NL, Contact and Save contact. Printing gives a clean A4 page.

## Run

```bash
node server.mjs
```

Then open http://127.0.0.1:8790/. Needs Node 22 or newer; no packages to install.

## How it is built

- Plain HTML, CSS and JavaScript modules; no framework or build step.
- The look and behaviour come from the site kit in [or1ns-web-shared](https://github.com/or1n/or1ns-web-shared): `design/site.css` (bento grid, cards with a cursor spotlight, chips, dock, timeline, print) and `js/site-kit.mjs` (theme, language, reveal on scroll, copy, vCard).
- This repo holds only the content (`js/content.mjs`, English and Dutch), the layout of this page (`js/site.mjs`) and a few page styles.
- `server.mjs` serves the site and `/shared/` with a strict Content Security Policy. Any static web server can host the same files instead.

Replaces the earlier Next.js version (monoframe-app).
