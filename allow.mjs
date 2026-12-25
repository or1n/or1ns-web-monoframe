// The only files the web may read from this folder (M18): the page, its icon, its stylesheets and scripts. Tests are not page files.
const PAGE_FILE = /^(index\.html|favicon\.svg|(css|js)\/[\w-]+(\.[\w-]+)*\.(css|js|mjs))$/;
export const pageFile = (rel) => PAGE_FILE.test(rel) && !rel.includes(".test.");

/** Own files only: the public page needs no other host (the shared suite policy allows game-art and market hosts). */
export const CSP = "default-src 'self'; img-src 'self' data:; style-src 'self'; font-src 'self'; connect-src 'self'; script-src 'self'; object-src 'none'; frame-src 'none'; worker-src 'self'; manifest-src 'self'; frame-ancestors 'self'; base-uri 'self'; form-action 'self'; require-trusted-types-for 'script'; trusted-types lit-html";
