import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {
  calendar,
  gallery,
  projects,
  tools,
  chapters,
  timeline,
} from "../src/data.js";
const locale = (lang) =>
  JSON.parse(fs.readFileSync("src/locales/" + lang + ".json"));
test("Banjarbaru birthday and new year boundaries", () => {
  assert.deepEqual(calendar(new Date("2026-07-03T15:59Z")), {
    age: 20,
    year: 2026,
  });
  assert.deepEqual(calendar(new Date("2026-07-03T16:00Z")), {
    age: 21,
    year: 2026,
  });
  assert.deepEqual(calendar(new Date("2026-12-31T16:00Z")), {
    age: 21,
    year: 2027,
  });
});
test("content and media are complete in both locales", () => {
  const en = locale("en"),
    id = locale("id");
  assert.deepEqual(Object.keys(en), Object.keys(id));
  for (const [k, v] of Object.entries(en))
    if (Array.isArray(v)) assert.equal(v.length, id[k].length, k);
  for (const [k, v] of Object.entries({
    nav: chapters,
    history: timeline,
    detail: projects,
    categories: tools,
  }))
    assert.equal(en[k].length, v.length);
  assert.equal(new Set(gallery.map((x) => x[0])).size, gallery.length);
  for (let i = 1; i <= 13; i++)
    assert.ok(
      fs.existsSync("public/photos/" + i + ".webp") &&
        en.captions[i - 1] &&
        id.captions[i - 1],
    );
});
