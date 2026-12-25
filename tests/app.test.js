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
    price: "119 CHF",
    tags: ["Gründen", "Kontakte"],
    website: "https://example.org"
  },
  {
    id: "foundation-1",
    name: "Regionale Stiftung",
    category: "foundations",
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

test("berücksichtigt Preisangaben in der Suche", () => {
  const result = filterEntries(entries, "119");
  assert.deepEqual(result.map((entry) => entry.id), ["event-1"]);
});

test("findet Jobportale über Stichworte und die Jobs-Kategorie", () => {
  const result = filterEntries(data.entries, "stellenportal", "jobs");
  assert.deepEqual(result.map((entry) => entry.id), [
    "liechtensteinjobs-li",
    "ostjob-ch",
    "100000jobs-ch-liechtenstein",
    "aha-job-alert",
    "joblie-li"
  ]);
});

test("führt Finanzierungs- und Gründungsangebote in einer eigenen Kategorie", () => {
  const result = filterEntries(data.entries, "", "finance");
  assert.deepEqual(result.map((entry) => entry.id), [
    "bg-ost-sued-kmu",
    "seca-unternehmensfinanzierung",
    "startzentrum-ahead-zuerich",
    "crowd-li-crowdfunding"
  ]);
});

test("führt das crowd.li-Ökosystem in den passenden Kategorien", () => {
  const continuousIds = ["crowd-li", "expert-hub-li", "coworkingspace-li"];
  const continuous = filterEntries(data.entries, "", "continuous")
    .filter((entry) => continuousIds.includes(entry.id));
  const crowdfunding = data.entries.find((entry) => entry.id === "crowd-li-crowdfunding");

  assert.deepEqual(continuous.map((entry) => entry.id), continuousIds);
  assert.equal(crowdfunding.category, "finance");
});

test("führt die Kitebeach-Mitgliedschaft mit Saisonpreis und Voraussetzungen", () => {
  const entry = data.entries.find((item) => item.id === "swiss-kitesurf-silvaplana-2027");
  assert.equal(entry.category, "continuous");
  assert.equal(entry.price, "CHF 100.– / Saison");
  assert.match(entry.description, /Haftpflichtversicherung/);
  assert.match(entry.description, /Fahrlevel/);
});

test("führt die Welcome Days mit Programmwoche und Networking-Formaten", () => {
  const entry = data.entries.find((item) => item.id === "welcome-days-summer-2027");
  assert.equal(entry.category, "events");
  assert.equal(entry.date, "01.–05.02.2027");
  assert.equal(entry.schedule, "Zentrale Welcome Days: 03.–04.02.2027");
  assert.match(entry.description, /International Dinner/);
});

test("kennzeichnet Appleby als international ohne aufgeführtes Liechtenstein-Büro", () => {
  const entry = data.entries.find((item) => item.id === "appleby");
  assert.equal(entry.location, "International");
  assert.match(entry.description, /kein Büro in Liechtenstein/);
});

test("verwendet für Marxer den aktuellen Namen und die offizielle Website", () => {
  const entry = data.entries.find((item) => item.id === "marxer-attorneys");
  assert.equal(entry.name, "Marxer Attorneys");
  assert.equal(entry.website, "https://www.marxer.law/");
});

test("führt Swiss Graph mit offiziellem Namen, Kategorie und Website", () => {
  const entry = data.entries.find((item) => item.id === "swiss-graph");
  assert.equal(entry.name, "Swiss Graph");
  assert.equal(entry.category, "other");
  assert.equal(entry.website, "https://graph.swiss/");
  assert.equal("examples" in entry, false);
});

test("führt START Vaduz nur einmal und mit offizieller Website", () => {
  const result = data.entries.filter((entry) => entry.id === "start-vaduz");
  assert.equal(result.length, 1);
  assert.equal(result[0].website, "https://www.startvaduz.li/");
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

test("Einträge verwenden erlaubte Felder, eindeutige IDs und vorhandene Kategorien", () => {
  const categoryIds = new Set(data.categories.map((category) => category.id));
  const entryIds = data.entries.map((entry) => entry.id);
  const allowedFields = new Set([
    "id",
    "name",
    "category",
    "description",
    "location",
    "date",
    "schedule",
    "price",
    "focus",
    "tags",
    "website"
  ]);

  assert.ok(data.entries.length > 0);
  assert.equal(new Set(entryIds).size, entryIds.length);

  data.entries.forEach((entry) => {
    assert.ok(entry.id);
    assert.ok(entry.name);
    assert.ok(categoryIds.has(entry.category));
    assert.equal(safeUrl(entry.website) !== null || !entry.website, true);
    Object.keys(entry).forEach((field) => {
      assert.ok(allowedFields.has(field), `Unerwartetes Feld: ${field}`);
    });
  });
});
