"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n/language";
import { PlusMinus, SiteLink } from "../sections";
import ScreenshotFrame, { type Screenshot } from "./ScreenshotFrame";

export type ShowcaseItem = Screenshot & {
  /** Opens this item when the URL hash is `#<section id>-<slug>`. */
  slug?: string;
  title: string;
  body: string;
  href: string;
  /** Blurred photo behind the frame; falls back to the section's backdrop. */
  backdrop?: string;
};

/** Split section: an accordion on one side, a framed screenshot over a blurred photo on the other. */
export default function Showcase({
  id,
  eyebrow,
  title,
  items,
  backdrop,
  mediaSide,
  frame,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  items: ShowcaseItem[];
  backdrop: string;
  mediaSide: "left" | "right";
  /** Screenshot frame proportions, in px; the frame scales with the column. */
  frame: { width: number; height: number };
}) {
  const { t: localize } = useLanguage();
  const [openIndex, setOpenIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  // Keep the media column steady as the active panel changes, including after
  // a language change or a resize that wraps the descriptions differently.
  useEffect(() => {
    const accordion = sectionRef.current?.querySelector<HTMLElement>(".b-accordion");
    if (id !== "product" || !accordion) return;
    const rows = Array.from(accordion.querySelectorAll<HTMLElement>(".b-accordion-item"));
    const panels = Array.from(accordion.querySelectorAll<HTMLElement>(".b-accordion-panel-inner"));
    const paragraphs = Array.from(accordion.querySelectorAll("p"));
    const observer = new ResizeObserver(() => {
      const heights = paragraphs.map(p => p.offsetHeight);
      const tallest = Math.max(...heights);
      panels.forEach((panel, i) => {
        panel.style.setProperty("--panel-extra", (tallest - heights[i]) + "px");
      });

      // Interrupted transitions can leave several panels partly open. Reserve
      // the triggers, borders, and one full panel regardless of animation progress.
      const triggers = rows.reduce((sum, row, i) => sum + row.offsetHeight - panels[i].offsetHeight, 0);
      const panelHeight = Math.max(...panels.map(panel => panel.scrollHeight));
      accordion.style.height = `${triggers + panelHeight}px`;
    });
    accordion.querySelectorAll("button, p, a").forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [id, items]);

  // Deep links from the nav and footer (e.g. #use-cases-costing) open the matching item.
  useEffect(() => {
    if (!id) return;
    const openFromHash = () => {
      const index = items.findIndex((item) => item.slug && `#${id}-${item.slug}` === window.location.hash);
      if (index < 0) return;
      setOpenIndex(index);
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [id, items]);
  const active = items[openIndex];
  const backdropFor = (item: ShowcaseItem) => item.backdrop ?? backdrop;
  const backdrops = [...new Set(items.map(backdropFor))];

  return (
    <section id={id} ref={sectionRef} className={`b-showcase b-showcase-media-${mediaSide}`}>
      <div className="b-showcase-copy">
        <div className="b-showcase-copy-inner" data-reveal="stagger">
          <div className="b-eyebrow">{localize(eyebrow)}</div>
          <h2 className="b-h2 b-showcase-title">{localize(title)}</h2>
          <div className="b-accordion">
            {items.map((item, i) => {
              const open = i === openIndex;
              const panelId = `${id ?? eyebrow}-panel-${i}`;
              return (
                <div key={item.title} className="b-accordion-item">
                  <button
                    type="button"
                    className="b-accordion-trigger"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(i)}
                  >
                    <span>{localize(item.title)}</span>
                    <PlusMinus open={open} />
                  </button>
                  <div id={panelId} className={`b-accordion-panel ${open ? "is-open" : ""}`} role="region">
                    <div className="b-accordion-panel-inner">
                      <p>{localize(item.body)}</p>
                      <SiteLink href={item.href} className="b-text-link" tabIndex={open ? 0 : -1}>{localize("Learn more")}</SiteLink>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="b-showcase-media">
        {backdrops.map((src) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            className={`b-showcase-backdrop ${src === backdropFor(active) ? "is-visible" : ""}`}
            src={src}
            alt=""
            aria-hidden="true"
          />
        ))}
        <ScreenshotFrame items={items} activeIndex={openIndex} title={active.title} frame={frame} />
      </div>
    </section>
  );
}
