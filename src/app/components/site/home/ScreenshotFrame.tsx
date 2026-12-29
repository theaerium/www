"use client";

import { useRef, type CSSProperties, type RefObject } from "react";
import { useLanguage } from "@/lib/i18n/language";
import LocalizedScreenshot from "./LocalizedScreenshot";
import ScreenshotDialog from "./ScreenshotDialog";
import styles from "./ScreenshotFrame.module.css";

export type Screenshot = {
  image: string;
  imageAlt: string;
  /** Preview width and offsets in percent. Zoom always uses the full image. */
  crop?: { width: number; left: number; top: number };
};

type Props = {
  items: readonly Screenshot[];
  activeIndex: number;
  title: string;
  frame: { width: number; height: number };
  /** Inline tours have a separate, keyboard-accessible Enlarge button beside the copy. */
  inline?: { dialog: RefObject<HTMLDialogElement | null>; zoomLabel: string };
};

export default function ScreenshotFrame({ items, activeIndex, title, frame, inline }: Props) {
  const { t } = useLanguage();
  const localDialog = useRef<HTMLDialogElement>(null);
  const dialog = inline?.dialog ?? localDialog;
  const active = items[activeIndex];

  return (
    <>
      <div
        className={inline ? styles.inline : styles.framed}
        data-reveal={inline ? undefined : "rise"}
        style={{ "--frame-aspect": frame.width / frame.height } as CSSProperties}
      >
        {items.map(({ image, imageAlt, crop }, i) => (
          <LocalizedScreenshot
            key={image}
            src={image}
            alt={t(imageAlt)}
            visible={i === activeIndex}
            className={styles.shot}
            style={{
              width: `${crop?.width ?? 100}%`,
              left: `${crop?.left ?? 0}%`,
              top: `${crop?.top ?? 0}%`,
            }}
          />
        ))}
        <button
          className={styles.zoom}
          type="button"
          aria-haspopup="dialog"
          tabIndex={inline ? -1 : undefined}
          aria-label={inline?.zoomLabel}
          onClick={() => dialog.current?.showModal()}
        >
          {!inline && <span>{t("Enlarge")} <span aria-hidden="true">↗</span></span>}
        </button>
      </div>
      <ScreenshotDialog ref={dialog} src={active.image} alt={active.imageAlt} title={title} />
    </>
  );
}
