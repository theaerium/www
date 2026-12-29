"use client";
import { useLanguage } from "@/lib/i18n/language";


import { PlusMinus, SiteLink } from "../sections";
import { useEffect, useRef, useState } from "react";
import ScreenshotDialog from "./ScreenshotDialog";
import LocalizedScreenshot from "./LocalizedScreenshot";

export type ShowcaseItem = {
  /** Opens this item when the URL hash is `#<section id>-<slug>`. */
  slug?: string;
  title: string;
  body: string;
  href: string;
  /** Product screenshot shown in the frame while this item is open. */
  image: string;
  imageAlt: string;
  /** Blurred photo behind the frame; falls back to the section's backdrop. */
  backdrop?: string;
  /**
   * Crops the screenshot inside the frame, as percentages of the frame's inner box:
   * the image's width and its left/top offsets. Defaults to filling the frame.
   */
  crop?: { width: number; left: number; top: number };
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
  const modal = useRef<HTMLDialogElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Keep the media column steady as the active panel changes, including after
  // a language change or a resize that wraps the descriptions differently.
  useEffect(() => {
    if (id !== "product" || !sectionRef.current) return;
    const paragraphs = Array.from(sectionRef.current.querySelectorAll<HTMLParagraphElement>(".b-accordion-panel-inner p"));
    const observer = new ResizeObserver(() => {
      const heights = paragraphs.map(p => p.offsetHeight);
      const tallest = Math.max(...heights);
      paragraphs.forEach((p, i) => {
        p.parentElement?.style.setProperty("--panel-extra", (tallest - heights[i]) + "px");
      });
    });
    paragraphs.forEach(p => observer.observe(p));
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
  const shots = items.filter((item, i) => items.findIndex((other) => other.image === item.image) === i);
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
        <div className="b-showcase-frame" data-reveal="rise" style={{ ["--frame-aspect" as string]: frame.width / frame.height }}>
          {shots.map((shot) => {
            const visible = shot.image === active.image;
            return (
              <LocalizedScreenshot
                key={shot.image}
                src={shot.image}
                alt={localize(visible ? shot.imageAlt : "")}
                visible={visible}
                className={`b-showcase-shot ${visible ? "is-visible" : ""}`}
                style={{
                  width: `${shot.crop?.width ?? 100}%`,
                  left: `${shot.crop?.left ?? 0}%`,
                  top: `${shot.crop?.top ?? 0}%`,
                }}
              />
            );
          })}
          <button className="b-showcase-zoom" type="button" aria-haspopup="dialog"
            onClick={() => modal.current?.showModal()}>
            <span>{localize("Enlarge")} <span aria-hidden="true">↗</span></span>
          </button>
        </div>
      </div>
      <ScreenshotDialog ref={modal} src={active.image} alt={active.imageAlt} title={active.title} />
    </section>
  );
}
