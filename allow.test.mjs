import { test } from "node:test";
import assert from "node:assert/strict";
import { pageFile, CSP } from "./allow.mjs";

test("monoframe: only page files are served", () => {
  for (const ok of ["index.html", "favicon.svg", "css/site.css", "js/site.mjs", "js/content.mjs"]) assert.equal(pageFile(ok), true, ok);
  for (const no of ["server.mjs", "allow.mjs", "README.md", "docs/x.json", "notes.txt", "tray/config.json", "data/a.json", "js/content.test.mjs", "js/../server.mjs", "css/.hidden.css", "VERSION"]) assert.equal(pageFile(no), false, no);
});
test("monoframe: the policy names no other host", () => assert.ok(!CSP.includes("https:")));
