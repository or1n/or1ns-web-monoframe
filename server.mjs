// Monoframe site on this PC: http://127.0.0.1:8790/  (the site itself, plus the shared design and scripts under /shared/).
// It runs on the shared suite server (shared/node/suite-server.mjs): the same guard, script policy, write check and log as every suite.
// For hosting, the same files can be served by any static web server with /shared/ next to them.
import { stat } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createSuite } from "../shared/node/suite-server.mjs";
import { suitePort } from "../shared/node/suites.mjs";
import { serveAppFile } from "../shared/node/asset-links.mjs";
import { pageFile, sharedFile, CSP } from "./allow.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const SHARED = join(HERE, "..", "shared");
const PORT = Number(process.env.PORT) || suitePort("monoframe");

async function site(req, res) {
  const send = req.suite.send;
  let rel; try { rel = decodeURIComponent(new URL("http://x" + req.url).pathname).replace(/^\/+/, ""); } catch { return send(req, res, 400, "Bad address", "text/plain; charset=utf-8"); }
  if (rel === "favicon.ico") rel = "favicon.svg";
  if (!rel || rel.endsWith("/")) rel += "index.html";
  if (!pageFile(rel)) return send(req, res, 404, "Not found", "text/plain; charset=utf-8");
  res.setHeader("Content-Security-Policy", CSP);
  try {
    if (!(await stat(join(HERE, rel))).isFile()) throw new Error("not a file");
    return await serveAppFile(req, res, HERE, rel, SHARED);
  } catch { return send(req, res, 404, "Not found", "text/plain; charset=utf-8"); }
}

const suite = createSuite({ name: "monoframe", port: PORT, logDir: join(HERE, "..", "data", "logs"), fallback: site, browserLog: false, indexable: true, sharedFiles: sharedFile });   // the page sends no log lines: POST /api/log is off
await suite.listen();
