import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { moduleGraph, makeResolver } from "../shared/node/module-graph.mjs";
import { pageFile, sharedFile, SHARED_FILES, CSP } from "./allow.mjs";

test("monoframe: only page files are served", () => {
  for (const ok of ["index.html", "favicon.svg", "css/site.css", "js/site.mjs", "js/content.mjs"]) assert.equal(pageFile(ok), true, ok);
  for (const no of ["server.mjs", "allow.mjs", "README.md", "docs/x.json", "notes.txt", "tray/config.json", "data/a.json", "js/content.test.mjs", "js/../server.mjs", "css/.hidden.css", "VERSION"]) assert.equal(pageFile(no), false, no);
});
test("monoframe: the policy names no other host", () => assert.ok(!CSP.includes("https:")));

test("monoframe: /shared/ gives out exactly what the page needs", async () => {
  const here = dirname(fileURLToPath(import.meta.url)), shared = join(here, "..", "shared");
  const read = (f) => readFileSync(f, "utf8");
  const boot = join(shared, "js", "boot-prefs.js");
  const { files } = await moduleGraph([join(here, "js", "site.mjs"), boot], { read: async (f) => read(f), resolve: makeResolver(shared) });
  const need = new Set([boot, ...files, join(shared, "design", "speculation.specrules")]);   // the last one is named by a response header
  const css = (f) => { need.add(f); for (const m of read(f).matchAll(/@import url\("([^"]+)"\)/g)) css(join(dirname(f), m[1])); };
  css(join(shared, "design", "site.css"));
  const rels = [...need].map((f) => relative(shared, f).split("\\").join("/")).filter((r) => !r.startsWith(".."));
  assert.deepEqual([...rels].sort(), [...SHARED_FILES].sort());
  for (const no of ["apps.json", "js/dialog.mjs", "design/ui.css", "node/guard.mjs", "assets/x.png"]) assert.equal(sharedFile(no), false, no);
});
