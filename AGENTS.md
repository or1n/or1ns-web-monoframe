# Agent rules: Monoframe (8790)

- Public site, `AUTH_MODE=none`: static pages only, no API data, no cookies, no private details beyond what the page already shows.
- First suite to go public: every change keeps the strict CSP, Trusted Types and the raw-HTML scan at 0.
- Text lives in `js/content.mjs`; drawing in `js/site.mjs` through `/shared/js/view.mjs`.
- Indexing (robots, `noindex`) is a per-suite setting; do not change it without the owner's OK.
