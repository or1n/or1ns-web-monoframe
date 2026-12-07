// Monoframe site on this PC: http://127.0.0.1:8790/  (the site itself, plus the shared design and scripts under /shared/).
// For hosting, the same files can be served by any static web server with /shared/ next to them.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join, dirname, normalize, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SHARED = join(HERE, "..", "shared");
const PORT = Number(process.env.PORT) || 8790;
const TYPES = { ".html": "text/html", ".css": "text/css", ".mjs": "text/javascript", ".js": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2", ".ico": "image/x-icon" };
const SECURITY = {
  "Content-Security-Policy": "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'",
  "X-Content-Type-Options": "nosniff", "Referrer-Policy": "same-origin",
};

createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const shared = path.startsWith("/shared/");
  const base = shared ? SHARED : HERE;
  let rel = normalize(shared ? path.slice("/shared/".length) : path.slice(1)).replace(/^([/\\])+/, "");
  if (rel === "favicon.ico") rel = "favicon.svg";
  if (rel.includes("..") || /(^|[/\\])(server\.mjs|\.git|node_modules)/.test(rel)) { res.writeHead(403); return res.end(); }
  if (!rel || rel === "." || rel.endsWith("/") || rel.endsWith("\\")) rel = (rel === "." ? "" : rel) + "index.html";
  if (shared && !/^(design|js|assets)[/\\]|^apps\.json$/.test(rel)) { res.writeHead(403); return res.end(); }
  try {
    const body = await readFile(join(base, rel));
    const type = TYPES[extname(rel)] || "application/octet-stream";
    res.writeHead(200, { "Content-Type": type + (/^text|json|svg/.test(type) ? "; charset=utf-8" : ""), "Cache-Control": "no-cache", ...SECURITY });
    res.end(body);
  } catch { res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }); res.end("Not found"); }
}).listen(PORT, "127.0.0.1", () => console.log(`Monoframe: http://127.0.0.1:${PORT}/`));
