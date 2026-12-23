"use client";

import { useRef } from "react";
import LocalizedScreenshot from "@/app/components/site/home/LocalizedScreenshot";
import { useLanguage } from "@/lib/i18n/language";
import "./product-view.css";

export function ProductView() {
  const { t } = useLanguage();
  const modal = useRef<HTMLDialogElement>(null);
  const image = <div className="ap-capture">
    <LocalizedScreenshot
      src="/site/home/product-sources.jpg"
      alt={t("Aerium Mosaic shows seven connected sources, including ERP records, machine telemetry, field service, and condition monitoring.")}
      visible={true} className="ap-mosaic" style={{ position: "relative", width: "100%" }}
    />
  </div>;
  return <section className="ap-view" id="sources">
    <div className="b-wrap ap-section ap-source-layout">
      <div>
        <div className="ap-label">{"Aerium Mosaic"}</div>
        <h2 className="b-h2">{t("Where did the numbers come from?")}</h2>
        <p>{t("The press alarm tells you when the machine stopped. Service records tell you what fixed it last time. The ERP shows which orders are waiting. Mosaic shows the systems behind those records and the connections between them.")}</p>
        <button type="button" onClick={() => modal.current?.showModal()} aria-haspopup="dialog">
          {t("Enlarge")} <span aria-hidden="true">↗</span>
        </button>
      </div>
      <div className="ap-screen">
        {image}
        <button type="button" tabIndex={-1} aria-label={t("Enlarge Mosaic sources")} aria-haspopup="dialog"
          onClick={() => modal.current?.showModal()}/>
      </div>
      <dialog ref={modal} aria-label={t("Data sources")} onClick={e => { if (e.target === e.currentTarget) modal.current?.close(); }}>
        <form method="dialog"><button type="submit">{t("Close view")} <span aria-hidden="true">×</span></button></form>
        <div>{image}</div>
      </dialog>
    </div>
  </section>;
}
