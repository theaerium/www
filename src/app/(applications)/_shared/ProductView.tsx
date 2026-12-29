"use client";

import { useEffect, useRef, useState } from "react";
import LocalizedScreenshot from "@/app/components/site/home/LocalizedScreenshot";
import ScreenshotDialog from "@/app/components/site/home/ScreenshotDialog";
import { mosaic, mosaicFrame } from "@/app/components/site/home/mosaic";
import { useLanguage } from "@/lib/i18n/language";
import "./product-view.css";

const views = [
  {
    ...mosaic.sources,
    label: "Sources",
    title: "What data can we use?",
    body: "See which systems feed the platform, how much data each holds, and when each connection last synced. Spot a failed update before you rely on an outdated record.",
  },
  {
    ...mosaic.graph,
    label: "Graph",
    title: "How do the records fit together?",
    body: "Your ontology defines how records from different systems relate to each other. Follow a piece of equipment to the customer who owns it, the work orders for it, and the parts used to service it.",
  },
  {
    ...mosaic.search,
    label: "Search",
    title: "Has this happened before?",
    body: "Search across sites for a recurring alarm. Narrow the results by code, date, and duration, then open the original record to investigate.",
  },
  {
    ...mosaic.engines,
    label: "Govern",
    title: "What did the AI change?",
    body: "Monitor the AI agents and applications connected to your ontology. In Engines, check which version ran, when it ran, and which records it changed. Review the results, approve updates, or roll them back.",
  },
];

export function ProductView() {
  const { t } = useLanguage();
  const modal = useRef<HTMLDialogElement>(null);
  const [active, select] = useState(0);
  const view = views[active];

  useEffect(() => {
    const openFromHash = () => {
      const index = views.findIndex(item => "#" + item.slug === window.location.hash);
      if (index >= 0) select(index);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  return <section className="ap-view" id="sources">
    <div className="b-wrap ap-section ap-source-layout">
      <div>
        <div className="ap-label">{"Aerium Mosaic"}</div>
        <div className="ap-view-picker" role="group" aria-label="Aerium Mosaic">
          {views.map(({ label, slug }, index) =>
            <button type="button" key={slug} id={index ? slug : undefined} aria-pressed={active === index}
              onClick={() => {
                select(index);
                window.history.replaceState(null, "", "#" + slug);
              }}>{t(label)}</button>
          )}
        </div>
        <div className="ap-view-copy" aria-live="polite" aria-atomic="true">
          {views.map(({ slug, title, body }, index) => (
            <div key={slug} aria-hidden={index !== active}>
              <h2 className="b-h2">{t(title)}</h2>
              <p>{t(body)}</p>
            </div>
          ))}
        </div>
        <button type="button" onClick={() => modal.current?.showModal()} aria-haspopup="dialog">
          {t("Enlarge")} <span aria-hidden="true">↗</span>
        </button>
      </div>
      <div className="ap-screen" style={{ aspectRatio: mosaicFrame.width / mosaicFrame.height }}>
        {views.map(({ image, imageAlt }, index) => (
          <LocalizedScreenshot key={image} src={image} alt={t(imageAlt)}
            visible={active === index} className="ap-mosaic" style={{ position: "absolute", top: 0, width: "100%" }}/>
        ))}
        <button type="button" tabIndex={-1} aria-label={t("Enlarge Mosaic view")} aria-haspopup="dialog"
          onClick={() => modal.current?.showModal()}/>
      </div>
      <ScreenshotDialog ref={modal} src={view.image} alt={view.imageAlt} title={view.label}/>
    </div>
  </section>;
}
