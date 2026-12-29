"use client";

import type { Ref } from "react";
import { useLanguage } from "@/lib/i18n/language";
import LocalizedScreenshot from "./LocalizedScreenshot";
import "./screenshot-dialog.css";

export default function ScreenshotDialog({ ref, src, alt, title }: {
  ref: Ref<HTMLDialogElement>;
  src: string;
  alt: string;
  title: string;
}) {
  const { t } = useLanguage();
  return (
    <dialog ref={ref} className="b-capture-dialog" aria-label={t(title)}
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      <form method="dialog">
        <button type="submit">{t("Close view")} <span aria-hidden="true">×</span></button>
      </form>
      <div key={src} className="b-capture-scroll">
        <LocalizedScreenshot src={src} alt={t(alt)} visible className="b-capture-full"
          style={{ position: "relative" }} />
      </div>
    </dialog>
  );
}
