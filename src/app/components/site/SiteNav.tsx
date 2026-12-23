"use client";
import { useLanguage } from "@/lib/i18n/language";


import Link from "next/link";
import LanguageSelector from "./LanguageSelector";
import { useEffect, useRef, useState } from "react";
import AeriumLogo from "./AeriumLogo";
import RollLabel from "./RollLabel";
import { SiteLink } from "./sections";
import { CONTACT_EMAIL, routes } from "./routes";

type MenuLink = { title: string; href: string; desc?: string };
type MenuColumn = { label: string; links: MenuLink[]; size?: "large" | "regular" | "plain" };
type Menu = {
  id: string;
  title: string;
  columns: MenuColumn[];
  featured: { label: string; image: string; caption: string; href: string };
};

// Keep the same five destinations in both versions of the header.
const tabs: [Menu, Menu, MenuLink, MenuLink, Menu] = [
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

const MENUS = tabs.filter((item): item is Menu => "columns" in item);

const Arrow = () => (
  <svg className="b-arrow" width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Hash links (homepage sections) and other origins skip client routing: native
// navigation fires `hashchange`, which the homepage accordions listen for.
const isPlainAnchor = (href: string) => /^(mailto:|https?:)/.test(href) || href.includes("#");

function MenuAnchor({ link, className, onNavigate }: { link: MenuLink; className: string; onNavigate: () => void }) {
  const { t: localize } = useLanguage();
  const content = (
    <>
      <span className="b-mega-link-title">{localize(link.title)}</span>
      {link.desc && <span className="b-mega-link-desc">{localize(link.desc)}</span>}
    </>
  );
  return isPlainAnchor(link.href) ? (
    <a href={link.href} className={className} onClick={onNavigate}>
      {localize(content)}
    </a>
  ) : (
    <Link href={link.href} className={className} onClick={onNavigate}>
      {localize(content)}
    </Link>
  );
}

/**
 * `overlay` floats the nav transparently over a dark full-bleed hero until the
 * page scrolls, then it settles into the solid white bar used everywhere else.
 */
export default function SiteNav({ overlay = false }: { overlay?: boolean }) {
  const { t: localize } = useLanguage();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const clickedMenu = useRef<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (!overlay) return;
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { clickedMenu.current = null; setOpenMenu(null); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const open = (id: string) => {
    clearTimeout(closeTimer.current);
    if (clickedMenu.current !== id) clickedMenu.current = null;
    setOpenMenu(id);
  };
  const close = () => {
    clearTimeout(closeTimer.current);
    clickedMenu.current = null;
    setOpenMenu(null);
  };
  // A short grace period lets the pointer cross the gap between trigger and panel.
  const scheduleClose = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(close, 140);
  };
  const toggle = (id: string, keyboard: boolean) => {
    if (openMenu === id && (keyboard || clickedMenu.current === id)) return close();
    clickedMenu.current = id;
    open(id);
  };

  const transparent = overlay && !scrolled && !mobileOpen && !openMenu;

  return (
    <>
      {!overlay && <div className="b-nav-spacer" />}
      <div className={`b-nav-scrim ${openMenu ? "is-open" : ""}`} aria-hidden="true" onClick={close} />
      <header
        className={`b-nav ${transparent ? "b-nav-transparent" : ""} ${openMenu ? "b-nav-menu-open" : ""}`}
        onMouseLeave={scheduleClose}
      >
        <div className="b-nav-inner">
          <Link href={routes.home} className="b-nav-brand" aria-label={localize("Aerium home")} onMouseEnter={close}>
            {transparent ? <AeriumLogo color="#FFFFFF" gap="#1A0D0E" /> : <AeriumLogo color="#111111" gap="#FFFFFF" />}
          </Link>

          <nav className="b-nav-links">
            {tabs.map((item) => "columns" in item ? (
              <button
                key={item.id}
                type="button"
                className={`b-nav-link ${openMenu === item.id ? "is-active" : ""}`}
                aria-expanded={openMenu === item.id}
                aria-controls={`mega-${item.id}`}
                onMouseEnter={() => open(item.id)}
                onClick={(event) => toggle(item.id, event.detail === 0)}
              >
                {localize(item.title)}
              </button>
            ) : (
              <a key={item.title} href={item.href} className="b-nav-link" onMouseEnter={close}>
                {localize(item.title)}
              </a>
            ))}
          </nav>

          <div className="b-nav-end" onMouseEnter={close}>
            <Link href={routes.seeItInAction} className="b-btn b-btn-burgundy b-nav-cta">
              <RollLabel>See it in action</RollLabel>
              <Arrow />
            </Link>
            <LanguageSelector />
            <button
              className="b-nav-burger"
              aria-label={localize("Toggle menu")}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                {mobileOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {MENUS.map((menu) => (
          <div
            key={menu.id}
            id={`mega-${menu.id}`}
            className={`b-mega ${openMenu === menu.id ? "is-open" : ""}`}
            onMouseEnter={() => open(menu.id)}
            inert={openMenu !== menu.id}
          >
            <div className="b-mega-columns">
              {menu.columns.map((column) => (
                <div key={column.label} className={`b-mega-col b-mega-col-${column.size ?? "regular"}`}>
                  <div className="b-mega-label">{localize(column.label)}</div>
                  {column.links.map((link) => (
                    <MenuAnchor key={link.title} link={link} className="b-mega-link" onNavigate={close} />
                  ))}
                </div>
              ))}
            </div>
            <SiteLink href={menu.featured.href} className="b-mega-featured" onClick={close}>
              <div className="b-mega-label">{localize(menu.featured.label)}</div>
              <span className="b-mega-featured-image" style={{ backgroundImage: `url(${menu.featured.image})` }} />
              <span className="b-mega-featured-caption">
                {localize(menu.featured.caption)} <Arrow />
              </span>
            </SiteLink>
          </div>
        ))}

        {mobileOpen && (
          <div className="b-nav-mobile">
            {tabs.map((item) => "columns" in item ? (
              <details name="mobile-navigation" className="b-nav-mobile-group" key={item.id}>
                <summary>{localize(item.title)}</summary>
                {item.columns.map((column) => (
                  <div key={column.label}>
                    <div className="b-nav-mobile-label">{localize(column.label)}</div>
                    {column.links.map((link) => (
                      <a key={link.title} href={link.href} className="b-nav-mobile-sub" onClick={() => setMobileOpen(false)}>
                        {localize(link.title)}
                      </a>
                    ))}
                  </div>
                ))}
              </details>
            ) : (
              <a key={item.title} href={item.href} onClick={() => setMobileOpen(false)}>
                {localize(item.title)}
              </a>
            ))}
            <Link
              href={routes.bookDemo}
              className="b-btn b-btn-burgundy"
              style={{ marginTop: 20, width: "100%" }}
              onClick={() => setMobileOpen(false)}
            >
              <RollLabel>Book a demo</RollLabel>
            </Link>
          </div>
        )}
      </header>
    </>
  );
}
