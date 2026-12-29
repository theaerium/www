// Keep the same viewport across both tours. Enlarge shows the entire original capture.
export const mosaicFrame = { width: 43, height: 25 } as const;

export const mosaic = {
  sources: {
    slug: "sources",
    image: "/site/home/product-sources.jpg",
    imageAlt: "Aerium Mosaic shows seven data sources, their record counts, and the status of each connection.",
  },
  graph: {
    slug: "graph",
    image: "/site/home/product-graph.png",
    imageAlt: "Aerium graph view linking work orders, equipment, customers, parts, and suppliers",
  },
  search: {
    slug: "search",
    image: "/site/home/product-search.png",
    imageAlt: "Mosaic search shows 539 matches for alarm code E-205 with filters for severity, date, and duration.",
  },
  engines: {
    slug: "govern",
    image: "/site/home/product-engines.png",
    imageAlt: "Mosaic Engines shows the version, status, and run history of an application that flags repeat equipment faults.",
  },
} as const;
