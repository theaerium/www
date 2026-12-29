// Use the same source pixels, proportions, and descriptions in both product tours.
export const mosaic = {
  sources: {
    slug: "sources",
    image: "/site/home/product-sources.png",
    frame: { width: 2996, height: 1706 },
    imageAlt: "Aerium Mosaic shows ten data sources, their record counts, and the status of each connection.",
  },
  graph: {
    slug: "graph",
    image: "/site/home/product-graph.png",
    frame: { width: 3010, height: 1740 },
    imageAlt: "Aerium graph view linking work orders, equipment, customers, parts, and suppliers",
  },
  search: {
    slug: "search",
    image: "/site/home/product-search.png",
    frame: { width: 3002, height: 1670 },
    imageAlt: "Mosaic search shows 539 matches for alarm code E-205 with filters for severity, date, and duration.",
  },
  engines: {
    slug: "govern",
    image: "/site/home/product-engines.png",
    frame: { width: 3012, height: 1722 },
    imageAlt: "Mosaic Engines shows the version, status, and run history of an application that flags repeat equipment faults.",
  },
} as const;
