# Monoframe

The website of Monoframe, design and photography. Rebuilt on the shared UI of my other web apps, so it has the same header, layout options, light and dark mode and English/Dutch switch.

| Page | What |
|---|---|
| Home | Name and tagline |
| Photo, Design, Maker | Placeholders for the portfolio and the about page |
| Contact | Email, phone and WhatsApp |

## Run

```bash
node server.mjs
```

Then open http://127.0.0.1:8790/. Needs Node 22 or newer; no packages to install.

## How it is built

- Plain HTML, CSS and JavaScript modules; no framework or build step.
- Design, header and translations come from [or1ns-web-shared](https://github.com/or1n/or1ns-web-shared): `ui-monoframe.css` (black and white with one accent), `shell.mjs`, `i18n-dom.mjs`.
- The visitor can pick the accent colour; it is remembered in the browser.
- `server.mjs` serves the site and `/shared/` with a strict Content Security Policy. Any static web server can host the same files instead.

Replaces the earlier Next.js version (monoframe-app).
