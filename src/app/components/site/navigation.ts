import { CONTACT_EMAIL, routes } from "./routes";

export type MenuLink = { title: string; href: string; desc?: string };
type MenuColumn = { label: string; links: MenuLink[]; size?: "large" | "regular" | "plain" };
export type Menu = {
  id: string;
  title: string;
  columns: MenuColumn[];
  featured: { label: string; image: string; caption: string; href: string };
};

// Keep the same five destinations in both versions of the header.
export const tabs: (Menu | MenuLink)[] = [
  {
    id: "product",
    title: "Product",
    columns: [
      {
        label: "Platform",
        size: "large",
        links: [
          { title: "Foundation", desc: "Every system you run, in one live model", href: routes.products.foundation },
          { title: "Forge", desc: "Custom models built for your business", href: routes.products.forge },
          { title: "Workforce", desc: "Agents that run workflows end to end", href: routes.products.workforce },
        ],
      },
      {
        label: "Use cases",
        links: [
          { title: "Quoting, estimation, & costing", desc: "Faster quotes, accurate costs, and healthier margins", href: routes.useCases.quoting },
          { title: "Supply Chain Planning", desc: "Demand, inventory, and suppliers, in sync", href: routes.useCases.supplyChain },
          { title: "Plant & Warehouse Operations", desc: "Production, stock, and shipments, coordinated", href: routes.useCases.operations },
        ],
      },
      {
        label: "Planning a deployment",
        size: "plain",
        links: [
          { title: "Manufacturing data platform", href: routes.dataPlatform },
          { title: "Implementation", href: routes.implementation },
        ],
      },
    ],
    featured: {
      label: "Customer story",
      image: "/site/home/customer-story.jpg",
      caption: "How Ward Industrials automated 90% of its targeted work in three weeks",
      href: routes.customers,
    },
  },
  {
    id: "solutions",
    title: "Solutions",
    columns: [
      {
        label: "Industries",
        size: "plain",
        links: [
          { title: "Power and electrical", href: routes.solutions.power },
          { title: "Custom & Contract Manufacturing", href: routes.solutions.customManufacturing },
          { title: "Chemicals", href: routes.solutions.chemicals },
          { title: "Distributors", href: routes.solutions.distributors },
        ],
      },
      {
        label: "Power and electrical",
        size: "plain",
        links: [
          { title: "Transformer manufacturers", href: routes.solutions.transformers },
          { title: "Switchgear manufacturers", href: routes.solutions.switchgear },
          { title: "Electric motor manufacturers", href: routes.solutions.motors },
          { title: "Control panel manufacturers", href: routes.solutions.panels },
          { title: "Custom electrical assemblies", href: routes.solutions.other },
        ],
      },
      {
        label: "Across industries",
        size: "plain",
        links: [
          { title: "Engineer-to-order manufacturing", href: routes.engineerToOrder },
          { title: "Manufacturing data platform", href: routes.dataPlatform },
          { title: "Implementation", href: routes.implementation },
        ],
      },
    ],
    featured: {
      label: "Power and electrical",
      image: "/site/home/industry-power.jpg",
      caption: "Explore AI across an electrical equipment manufacturer",
      href: routes.solutions.power,
    },
  },
  { href: routes.accelerate, title: "Accelerate" },
  { href: routes.research, title: "Research" },
  {
    id: "company",
    title: "Company",
    columns: [
      {
        label: "Company",
        size: "large",
        links: [
          { title: "About", desc: "Who we are and how we work", href: routes.about },
          { title: "Careers", desc: "Build with us on site", href: routes.careers },
        ],
      },
      {
        label: "Learn",
        links: [
          { title: "Media and events", desc: "Talks, press, and where to find us", href: routes.media },
          { title: "Security", desc: "Hosting, access, and audit", href: routes.security },
          { title: "FAQ", desc: "Security, effort, and timelines", href: routes.faq },
        ],
      },
      {
        label: "Contact",
        size: "plain",
        links: [
          { title: "Book a demo", href: routes.bookDemo },
          { title: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
        ],
      },
    ],
    featured: {
      label: "Platform",
      image: "/site/images/equipment.jpg",
      caption: "See how Foundation, Forge, and Workforce fit together",
      href: routes.platform,
    },
  },
];

export const columns = [
  {
    title: "Products",
    links: [
      { label: "Foundation", href: routes.products.foundation },
      { label: "Forge", href: routes.products.forge },
      { label: "Workforce", href: routes.products.workforce },
      { label: "Manufacturing data platform", href: routes.dataPlatform },
      { label: "Implementation", href: routes.implementation },
    ],
  },
  {
    title: "Use cases",
    links: [
      { label: "Engineer-to-order manufacturing", href: routes.engineerToOrder },
      { label: "Quoting, estimation, & costing", href: routes.useCases.quoting },
      { label: "Supply Chain Planning", href: routes.useCases.supplyChain },
      { label: "Plant & Warehouse Operations", href: routes.useCases.operations },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Power and electrical", href: routes.solutions.power },
      { label: "Transformer manufacturers", href: routes.solutions.transformers },
      { label: "Switchgear manufacturers", href: routes.solutions.switchgear },
      { label: "Electric motor manufacturers", href: routes.solutions.motors },
      { label: "Control panel manufacturers", href: routes.solutions.panels },
      { label: "Custom electrical assemblies", href: routes.solutions.other },
      { label: "Custom & Contract Manufacturing", href: routes.solutions.customManufacturing },
      { label: "Chemicals", href: routes.solutions.chemicals },
      { label: "Distributors", href: routes.solutions.distributors },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: routes.about },
      { label: "Careers", href: routes.careers },
      { label: "FAQ", href: routes.faq },
      { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
    ],
  },
];
