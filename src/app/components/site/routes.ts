// Central route map for the marketing site.
export const routes = {
  home: "/",
  platform: "/#platform",
  about: "/about",
  careers: "/careers",
  media: "/media-events",
  faq: "/faq",
  privacy: "/privacy-policy",
  bookDemo: "/book-a-demo",
  // Each opens its card in the homepage Platform section (see ExpandingCards).
  products: {
    foundation: "/#platform-foundation",
    forge: "/#platform-forge",
    workforce: "/#platform-workforce",
  },
  // Each opens its item in the homepage Use cases accordion (see Showcase).
  useCases: {
    quoting: "/#use-cases-quoting",
    supplyChain: "/#use-cases-supply-chain",
    operations: "/#use-cases-plant-warehouse-operations",
  },
  dataPlatform: "/manufacturing-data-platform",
  implementation: "/implementation",
  engineerToOrder: "/industries/engineer-to-order",
  // Each opens its card in the homepage Industries section.
  industries: {
    power: "/#industries-power",
    customManufacturing: "/#industries-design-to-manufacture",
    chemicals: "/#industries-chemicals",
    distributors: "/#industries-distributors",
  },
  solutions: {
    power: "/industries/power-and-electrical",
    transformers: "/industries/power-and-electrical#transformers",
    switchgear: "/industries/power-and-electrical#switchgear",
    motors: "/industries/power-and-electrical#motors",
    panels: "/industries/power-and-electrical#panels",
    other: "/industries/power-and-electrical#assemblies",
    customManufacturing: "/industries/custom-contract-manufacturing",
    fabrication: "/industries/custom-contract-manufacturing#fabrication",
    machining: "/industries/custom-contract-manufacturing#machining",
    machinery: "/industries/custom-contract-manufacturing#machinery",
    chemicals: "/industries/chemicals",
    distributors: "/industries/distributors",
  },
  customers: "/#customer-story",
  accelerate: "/accelerate",
  research: "/research",
  resources: "/media-events",
  security: "/#security",
  seeItInAction: "/book-a-demo",
} as const;

export const CONTACT_EMAIL = "founders@aeriumhq.com";
export const CAL_LINK = "aeriumhq/15-minute-demo";
