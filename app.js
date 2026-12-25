(function () {
  const data = globalThis.NETWORKING_DATA || { categories: [], entries: [] };

  function normalizeText(value) {
    return String(value ?? "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function safeUrl(value) {
    if (!value) {
      return null;
    }

    try {
      const url = new URL(value);
      return ["http:", "https:"].includes(url.protocol) ? url.href : null;
    } catch {
      return null;
    }
  }

  function filterEntries(entries, query = "", category = "all") {
    const terms = normalizeText(query).split(/\s+/).filter(Boolean);

    return entries.filter((entry) => {
      if (category !== "all" && entry.category !== category) {
        return false;
      }

      const searchable = normalizeText([
        entry.name,
        entry.description,
        entry.location,
        entry.date,
        entry.schedule,
        entry.price,
        entry.focus,
        ...(Array.isArray(entry.tags) ? entry.tags : [])
      ].filter(Boolean).join(" "));

      return terms.every((term) => searchable.includes(term));
    });
  }

  function appendMeta(list, label, value) {
    if (!value) {
      return;
    }

    const row = document.createElement("div");
    const term = document.createElement("dt");
    const description = document.createElement("dd");
    term.textContent = label;
    description.textContent = value;
    row.append(term, description);
    list.append(row);
  }

  function createCard(entry, categories) {
    const card = document.createElement("article");
    const categoryLabel = document.createElement("p");
    const title = document.createElement("h3");
    const category = categories.find((item) => item.id === entry.category);

    card.className = "entry-card";
    categoryLabel.className = "entry-category";
    categoryLabel.textContent = category?.label || "Weitere Möglichkeiten";
    title.textContent = entry.name;
    card.append(categoryLabel, title);

    if (entry.description) {
      const description = document.createElement("p");
      description.className = "entry-description";
      description.textContent = entry.description;
      card.append(description);
    }

    const meta = document.createElement("dl");
    meta.className = "entry-meta";
    appendMeta(meta, "Ort", entry.location);
    appendMeta(meta, "Datum", entry.date);
    appendMeta(meta, "Rhythmus", entry.schedule);
    appendMeta(meta, "Preis", entry.price);
    appendMeta(meta, "Fokus", entry.focus);

    if (meta.children.length > 0) {
      card.append(meta);
    }

    if (Array.isArray(entry.tags) && entry.tags.length > 0) {
      const tags = document.createElement("ul");
      tags.className = "entry-tags";
      tags.setAttribute("aria-label", "Stichworte");

      entry.tags.forEach((value) => {
        const tag = document.createElement("li");
        tag.textContent = value;
        tags.append(tag);
      });

      card.append(tags);
    }

    const website = safeUrl(entry.website);
    if (website) {
      const link = document.createElement("a");
      link.className = "entry-link";
      link.href = website;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Website ansehen";
      link.setAttribute("aria-label", `${entry.name}: Website in neuem Tab öffnen`);
      card.append(link);
    }

    return card;
  }

  function init() {
    const entriesRoot = document.getElementById("entries");
    if (!entriesRoot) {
      return;
    }

    const search = document.getElementById("search");
    const filtersRoot = document.getElementById("category-filters");
    const resultCount = document.getElementById("result-count");
    const emptyState = document.getElementById("empty-state");
    const emptyTitle = emptyState.querySelector("h3");
    const emptyMessage = document.getElementById("empty-message");
    const categories = Array.isArray(data.categories) ? data.categories : [];
    const entries = Array.isArray(data.entries) ? data.entries : [];
    let activeCategory = "all";

    function render() {
      const filteredEntries = filterEntries(entries, search.value, activeCategory);
      entriesRoot.replaceChildren(...filteredEntries.map((entry) => createCard(entry, categories)));
      resultCount.textContent = `${filteredEntries.length} ${filteredEntries.length === 1 ? "Eintrag" : "Einträge"}`;
      emptyState.hidden = filteredEntries.length !== 0;

      if (filteredEntries.length === 0) {
        const hasFilters = Boolean(search.value.trim()) || activeCategory !== "all";
        emptyTitle.textContent = entries.length === 0 ? "Die Übersicht wird aufgebaut" : "Keine passenden Einträge";
        emptyMessage.textContent = entries.length === 0 || !hasFilters
          ? "Die Inhalte werden schrittweise ergänzt und erscheinen hier automatisch nach Kategorie."
          : "Passe die Suche an oder wähle eine andere Kategorie.";
      }
    }

    function addFilter(id, label) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "category-filter";
      button.textContent = label;
      button.setAttribute("aria-pressed", String(id === activeCategory));
      button.addEventListener("click", () => {
        activeCategory = id;
        filtersRoot.querySelectorAll("button").forEach((filter) => {
          filter.setAttribute("aria-pressed", String(filter === button));
        });
        render();
      });
      filtersRoot.append(button);
    }

    addFilter("all", "Alle");
    categories.forEach((category) => addFilter(category.id, category.shortLabel || category.label));
    search.addEventListener("input", render);
    render();
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { filterEntries, normalizeText, safeUrl };
  }
})();
