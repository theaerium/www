"use client";

import { useRef, useState } from "react";
import LocalizedScreenshot from "@/app/components/site/home/LocalizedScreenshot";
import { useLanguage } from "@/lib/i18n/language";
import "./product-view.css";

const views = [
  {
    label: "Sources",
    src: "/site/home/product-sources.jpg",
    title: "What data can we use?",
    body: "See which systems feed the platform, how much data each holds, and whether the connection is healthy. Here, seven sources bring together equipment, pricing, and service history.",
    alt: "Aerium Mosaic shows seven connected sources, including ERP records, machine telemetry, field service, and condition monitoring.",
  },
  {
    label: "Graph",
    src: "/site/home/product-graph.jpg",
    title: "How do the records fit together?",
    body: "Follow a piece of equipment to its customer, work orders, and parts. The graph shows how records from different systems describe the same operation.",
    alt: "Aerium graph view linking work orders, equipment, customers, parts, and suppliers",
  },
  {
    label: "Search",
    src: "/site/home/product-search.jpg",
    title: "Has this happened before?",
    body: "Search across sites for a recurring alarm. Narrow the results by code, date, and duration, then open the original record to investigate.",
    alt: "Aerium search returning 539 matching alarms in 29 milliseconds",
  },
];

export function ProductView() {
  const { t } = useLanguage();
  const modal = useRef<HTMLDialogElement>(null);
  const [active, select] = useState(0);
  const view = views[active];
  const image = <div className={active === 0 ? "ap-capture ap-source-crop" : "ap-capture"}>
    <LocalizedScreenshot
      src={view.src} alt={t(view.alt)}
      visible={true} className="ap-mosaic" style={{ position: "relative", width: "100%" }}
    />
  </div>;
  return <section className="ap-view" id="sources">
    <div className="b-wrap ap-section ap-source-layout">
      <div>
        <div className="ap-label">{"Aerium Mosaic"}</div>
        <div className="ap-view-picker" role="group" aria-label="Aerium Mosaic">
          {views.map(({ label }, index) =>
            <button type="button" key={label} aria-pressed={active === index} onClick={() => select(index)}>{t(label)}</button>
          )}
        </div>
        <div aria-live="polite">
          <h2 className="b-h2">{t(view.title)}</h2>
          <p>{t(view.body)}</p>
        </div>
        <button type="button" onClick={() => modal.current?.showModal()} aria-haspopup="dialog">
          {t("Enlarge")} <span aria-hidden="true">↗</span>
        </button>
      </div>
      <div className="ap-screen">
        {image}
        <button type="button" tabIndex={-1} aria-label={t("Enlarge Mosaic view")} aria-haspopup="dialog"
          onClick={() => modal.current?.showModal()}/>
      </div>
      <dialog ref={modal} aria-label={t(view.label)} onClick={e => { if (e.target === e.currentTarget) modal.current?.close(); }}>
        <form method="dialog"><button type="submit">{t("Close view")} <span aria-hidden="true">×</span></button></form>
        <div>{image}</div>
      </dialog>
    </div>
  </section>;
}
