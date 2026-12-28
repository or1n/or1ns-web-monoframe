// The only files the web may read from this folder (M18): the page, its icon, its stylesheets and scripts. Tests are not page files.
const PAGE_FILE = /^(index\.html|favicon\.svg|(css|js)\/[\w-]+(\.[\w-]+)*\.(css|js|mjs))$/;
export const pageFile = (rel) => PAGE_FILE.test(rel) && !rel.includes(".test.");

// The only /shared/ files the page asks for (its stylesheets, boot script and module graph). allow.test.mjs derives the same list
// from the files and fails when an import is added without it.
export const SHARED_FILES = Object.freeze([
  "design/site.css", "design/layout-tokens.css", "design/speculation.specrules",
  "js/boot-prefs.js", "js/site-kit.mjs", "js/view.mjs", "js/suite-prefs.mjs", "js/i18n.mjs", "js/suite-config.mjs", "js/no-dom.mjs",
  "vendor/lit-html/lit-html.js", "vendor/lit-html/directive.js", "vendor/lit-html/directive-helpers.js", "vendor/lit-html/async-directive.js",
  ...["repeat", "class-map", "style-map", "live", "ref", "async-append", "async-replace", "private-async-helpers"].map((d) => `vendor/lit-html/directives/${d}.js`),
]);
export const sharedFile = (rel) => SHARED_FILES.includes(rel);

/** Own files only: the public page needs no other host (the shared suite policy allows game-art and market hosts). */
export const CSP = "default-src 'self'; img-src 'self' data:; style-src 'self'; font-src 'self'; connect-src 'self'; script-src 'self'; object-src 'none'; frame-src 'none'; worker-src 'self'; manifest-src 'self'; frame-ancestors 'self'; base-uri 'self'; form-action 'self'; require-trusted-types-for 'script'; trusted-types lit-html";
