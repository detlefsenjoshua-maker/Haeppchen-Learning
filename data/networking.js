const networkingData = {
  categories: [
    {
      id: "events",
      label: "Events",
      shortLabel: "Events"
    },
    {
      id: "continuous",
      label: "Indirektes & kontinuierliches Networking",
      shortLabel: "Kontinuierlich"
    },
    {
      id: "organizations",
      label: "Stiftungen & Unternehmen",
      shortLabel: "Organisationen"
    },
    {
      id: "other",
      label: "Weitere Möglichkeiten",
      shortLabel: "Weitere"
    }
  ],
  entries: []
};

globalThis.NETWORKING_DATA = networkingData;

if (typeof module !== "undefined" && module.exports) {
  module.exports = networkingData;
}
