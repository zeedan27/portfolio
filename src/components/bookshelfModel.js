export const SHELF_FILTERS = [
  { id: "all", label: "All", categories: null },
  { id: "hackathons", label: "Hackathons", categories: ["Hackathon", "Contest Prelim"] },
  { id: "v1-v2", label: "v1 -> v2", categories: ["v1 -> v2 Rebuild"] },
  { id: "systems-ai", label: "Systems & AI", categories: ["Systems Build", "Agent Infra", "AI Learning"] },
  { id: "research", label: "Research", categories: ["FYDP Research"] }
];

function buildBookSearchText(book) {
  const pageChunks = Array.isArray(book?.pages)
    ? book.pages.flatMap((page) => {
        if (!page || typeof page !== "object") return [];
        const calloutItems = Array.isArray(page.callout?.items) ? page.callout.items : [];
        return [
          page.chapterLabel,
          page.heading,
          page.body,
          page.footnote,
          page.callout?.label,
          ...calloutItems
        ];
      })
    : [];
  const stackChunks = Array.isArray(book?.stack) ? book.stack : [];
  return [
    book?.volumeCode,
    book?.scenarioTitle,
    book?.projectImprint,
    book?.category,
    book?.attribution,
    book?.year,
    ...stackChunks,
    ...pageChunks
  ]
    .filter((item) => typeof item === "string")
    .join(" ")
    .toLowerCase();
}

export function filterBooks(books, filterId = "all", query = "") {
  if (!Array.isArray(books)) return [];
  const filterDef = SHELF_FILTERS.find((item) => item.id === filterId);
  if (!filterDef) return [];

  const normalizedQuery = typeof query === "string" ? query.trim().toLowerCase() : "";

  return books.filter((book) => {
    if (!book || typeof book !== "object") return false;
    if (filterDef.categories && !filterDef.categories.includes(book.category)) {
      return false;
    }
    if (!normalizedQuery) return true;
    return buildBookSearchText(book).includes(normalizedQuery);
  });
}

export function getOpenBookView(book, pageIndex = 0, isMobile = false) {
  const pages = Array.isArray(book?.pages) ? book.pages : [];
  const totalPages = pages.length;

  if (totalPages === 0) {
    return {
      mode: isMobile ? "single" : "spread",
      pageIndex: 0,
      totalPages: 0,
      leftPage: null,
      rightPage: null,
      spreadIndex: 0,
      totalSpreads: 0,
      canPrev: false,
      canNext: false,
      rangeLabel: "Page 0 of 0"
    };
  }

  const rawIndex = Number.isFinite(Number(pageIndex)) ? Math.floor(Number(pageIndex)) : 0;
  let clamped = Math.max(0, Math.min(rawIndex, totalPages - 1));

  if (isMobile) {
    const leftPage = pages[clamped];
    return {
      mode: "single",
      pageIndex: clamped,
      totalPages,
      leftPage,
      rightPage: null,
      spreadIndex: clamped,
      totalSpreads: totalPages,
      canPrev: clamped > 0,
      canNext: clamped < totalPages - 1,
      rangeLabel: `Page ${clamped + 1} of ${totalPages}`
    };
  }

  clamped = clamped - (clamped % 2);
  const leftPage = pages[clamped];
  const rightPage = clamped + 1 < totalPages ? pages[clamped + 1] : null;
  const spreadIndex = Math.floor(clamped / 2);
  const totalSpreads = Math.ceil(totalPages / 2);
  const rangeLabel = rightPage
    ? `Pages ${clamped + 1}-${clamped + 2} of ${totalPages}`
    : `Page ${clamped + 1} of ${totalPages}`;

  return {
    mode: "spread",
    pageIndex: clamped,
    totalPages,
    leftPage,
    rightPage,
    spreadIndex,
    totalSpreads,
    canPrev: clamped > 0,
    canNext: clamped + 2 < totalPages,
    rangeLabel
  };
}

export function stepBookPage(book, pageIndex, delta, isMobile = false) {
  const stepSize = isMobile ? 1 : 2;
  const numericDelta = Number(delta) || 0;
  const current = getOpenBookView(book, pageIndex, isMobile).pageIndex;
  const target = current + Math.sign(numericDelta) * stepSize;
  return getOpenBookView(book, target, isMobile).pageIndex;
}
