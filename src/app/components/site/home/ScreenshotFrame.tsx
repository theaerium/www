"use client";

import { useRef, type CSSProperties, type RefObject } from "react";
import { useLanguage } from "@/lib/i18n/language";
import LocalizedScreenshot from "./LocalizedScreenshot";
import ScreenshotDialog from "./ScreenshotDialog";
import styles from "./ScreenshotFrame.module.css";

type FrameSize = { width: number; height: number };

export type Screenshot = {
  image: string;
  imageAlt: string;
  /** Override the section's frame when a capture has different proportions. */
  frame?: FrameSize;
};

type Props = {
  items: readonly Screenshot[];
  activeIndex: number;
  title: string;
  frame: FrameSize;
  /** Inline tours have a separate, keyboard-accessible Enlarge button beside the copy. */
  inline?: { dialog: RefObject<HTMLDialogElement | null>; zoomLabel: string };
};

export default function ScreenshotFrame({ items, activeIndex, title, frame, inline }: Props) {
  const { t } = useLanguage();
  const localDialog = useRef<HTMLDialogElement>(null);
  const dialog = inline?.dialog ?? localDialog;
  const active = items[activeIndex];
  const { width, height } = active.frame ?? frame;

  return (
    <>
      <div
        className={inline ? styles.inline : styles.framed}
        data-reveal={inline ? undefined : "rise"}
        style={{ "--frame-aspect": width / height } as CSSProperties}
      >
        {items.map(({ image, imageAlt }, i) => (
          <LocalizedScreenshot
            key={image}
            src={image}
            alt={t(imageAlt)}
            visible={i === activeIndex}
            className={styles.shot}
            style={{ width: "100%", left: 0, top: 0 }}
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
