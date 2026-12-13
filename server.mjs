// Monoframe site on this PC: http://127.0.0.1:8790/  (the site itself, plus the shared design and scripts under /shared/).
// It runs on the shared suite server (shared/node/suite-server.mjs): the same guard, script policy, write check and log as every suite.
// For hosting, the same files can be served by any static web server with /shared/ next to them.
import { readFile, stat } from "node:fs/promises";
import { join, dirname, normalize, extname, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { createSuite } from "../shared/node/suite-server.mjs";
import { TYPES, servable } from "../shared/node/http.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 8790;
const PRIVATE = /(^|[/\\])(server\.mjs|\.git|node_modules|tray|data)([/\\]|$)/;

async function site(req, res) {
  const send = req.suite.send;
  let rel = decodeURIComponent(new URL(req.url, "http://x").pathname).replace(/^\/+/, "");
  if (rel === "favicon.ico") rel = "favicon.svg";
  if (!rel || rel.endsWith("/")) rel += "index.html";
  const file = normalize(join(HERE, rel));
  if (!file.startsWith(HERE + sep) || PRIVATE.test(rel)) return send(req, res, 403, "Forbidden", "text/plain; charset=utf-8");
  if (!servable(rel)) return send(req, res, 404, "Not found", "text/plain; charset=utf-8");
  try {
    if (!(await stat(file)).isFile()) throw new Error("not a file");
    res.setHeader("Cache-Control", "no-cache");
    return send(req, res, 200, await readFile(file), TYPES[extname(file).toLowerCase()] || "application/octet-stream");
  } catch { return send(req, res, 404, "Not found", "text/plain; charset=utf-8"); }
}

const suite = createSuite({ name: "monoframe", port: PORT, logDir: join(HERE, "..", "data", "logs"), fallback: site });
await suite.listen();
