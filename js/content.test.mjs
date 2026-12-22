import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { TEXT } from "./content.mjs";
import { flatKeys, diffKeys } from "../../shared/js/i18n.mjs";

test("monoframe: every string exists in EN and NL, same shape, none empty", () => {
  assert.deepEqual(diffKeys(TEXT.en, TEXT.nl), { onlyA: [], onlyB: [] });
  for (const k of flatKeys(TEXT.en)) { const get = (L) => k.split(".").reduce((o, x) => o?.[x], TEXT[L]); const a = get("en"), b = get("nl"); assert.equal(typeof a, typeof b, k); if (Array.isArray(a)) assert.equal(a.length, b.length, k + " length"); if (typeof a === "string") assert.ok(b.trim(), k + " empty"); }
});
test("monoframe: dock labels exist for every data-sk-label in the page", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const ids = [...html.matchAll(/data-sk-label="(\w+)"/g)].map((m) => m[1]);
  assert.ok(ids.length >= 6);
  const src = readFileSync(new URL("./site.mjs", import.meta.url), "utf8");
  for (const id of ids) assert.match(src, new RegExp(`\\b${id}: d\\.`), `dockLabels lacks ${id}`);
});
test("monoframe: site.mjs draws no hard-coded English words in the page (all text from content.mjs)", () => {
  const src = readFileSync(new URL("./site.mjs", import.meta.url), "utf8").split("\n").filter((l) => !/^\s*\/\//.test(l)).join("\n");
  const tpl = [...src.matchAll(/>([^<>${}`\n]*[A-Za-z]{3,}[^<>${}`\n]*)</g)].map((m) => m[1].trim()).filter((x) => x && !/^[A-Z][a-z]+$/.test(x) || /\s/.test(x));
  assert.deepEqual(tpl.filter((x) => !/^Monoframe$/.test(x)), []);
});
test("monoframe: the shared scan finds no hard-coded English in the templates or UI sinks of site.mjs", async () => {
  const { scanSource } = await import("../../shared/js/i18n-scan.mjs");
  const found = scanSource(readFileSync(new URL("./site.mjs", import.meta.url), "utf8"), { file: "site.mjs" }).map((f) => f.text).filter((x) => !["Monoframe", "GitHub", "KvK "].includes(x));   // brand names and the Dutch trade-register abbreviation KvK are the same in EN and NL
  assert.deepEqual(found, []);
});
