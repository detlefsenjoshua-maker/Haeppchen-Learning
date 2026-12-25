const test = require("node:test");
const assert = require("node:assert/strict");
const data = require("../data/networking.js");
const { filterEntries, normalizeText, safeUrl } = require("../app.js");

const entries = [
  {
    id: "event-1",
    name: "Networking Abend",
    category: "events",
    description: "Austausch für Gründer",
    location: "Vaduz",
    tags: ["Gründen", "Kontakte"],
    website: "https://example.org"
  },
  {
    id: "organization-1",
    name: "Regionale Stiftung",
    category: "organizations",
    description: "Förderung von Bildung",
    location: "Sargans",
    tags: ["Bildung"]
  },
  {
    id: "continuous-1",
    name: "Regelmässiger Stammtisch",
    category: "continuous",
    description: "Monatlicher Austausch",
    location: "Zürich",
    schedule: "Jeden ersten Dienstag"
  }
];

test("filtert Einträge nach Kategorie", () => {
  const result = filterEntries(entries, "", "events");
  assert.deepEqual(result.map((entry) => entry.id), ["event-1"]);
});

test("sucht ohne Gross-/Kleinschreibung und diakritische Zeichen", () => {
  const result = filterEntries(entries, "stammtisch zurich");
  assert.deepEqual(result.map((entry) => entry.id), ["continuous-1"]);
  assert.equal(normalizeText("Zürich"), "zurich");
});

test("kombiniert Freitextsuche und Kategorie", () => {
  const result = filterEntries(entries, "austausch", "continuous");
  assert.deepEqual(result.map((entry) => entry.id), ["continuous-1"]);
});

test("liefert bei leerer Suche alle Einträge", () => {
  assert.equal(filterEntries(entries).length, entries.length);
});

test("akzeptiert nur sichere HTTP-Verknüpfungen", () => {
  assert.equal(safeUrl("https://example.org/path"), "https://example.org/path");
  assert.equal(safeUrl("http://example.org"), "http://example.org/");
  assert.equal(safeUrl("javascript:alert(1)"), null);
  assert.equal(safeUrl("keine URL"), null);
  assert.equal(safeUrl(""), null);
});

test("Kategorien haben eindeutige IDs und Beschriftungen", () => {
  const ids = data.categories.map((category) => category.id);
  assert.equal(new Set(ids).size, ids.length);
  data.categories.forEach((category) => {
    assert.ok(category.id);
    assert.ok(category.label);
    assert.ok(category.shortLabel);
  });
});

test("Einträge verwenden eindeutige IDs und vorhandene Kategorien", () => {
  const categoryIds = new Set(data.categories.map((category) => category.id));
  const entryIds = data.entries.map((entry) => entry.id);
  assert.equal(new Set(entryIds).size, entryIds.length);

  data.entries.forEach((entry) => {
    assert.ok(entry.id);
    assert.ok(entry.name);
    assert.ok(categoryIds.has(entry.category));
    assert.equal(safeUrl(entry.website) !== null || !entry.website, true);
  });
});
