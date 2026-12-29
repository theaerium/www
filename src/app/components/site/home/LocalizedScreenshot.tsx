"use client";

import type { CSSProperties } from "react";
import { useLanguage } from "@/lib/i18n/language";
import { FRENCH_SCREENSHOT_COPY, type ScreenshotLabel } from "./screenshot-copy.fr";

function Label({
  x,
  y,
  width,
  height,
  text,
  size = 22,
  background = "#fafafa",
  color = "#777",
  weight = 400,
  lineHeight = 1.35,
  align = "left",
}: ScreenshotLabel) {
  return (
    <foreignObject x={x} y={y} width={width} height={height}>
      <div
        style={{
          width: "100%",
          height: "100%",
          background,
          color,
          fontSize: size,
          fontWeight: weight,
          fontFamily: "Arial, sans-serif",
          lineHeight,
          display: "flex",
          alignItems: "center",
          justifyContent:
            align === "center"
              ? "center"
              : align === "right"
                ? "flex-end"
                : "flex-start",
          textAlign: align,
          whiteSpace: "pre-line",
          overflowWrap: "anywhere",
        }}
      >
        {text}
      </div>
    </foreignObject>
  );
}

/** Prefer a full localized capture when available, otherwise overlay the translated labels. */
export default function LocalizedScreenshot({
  src,
  alt,
  visible,
  className,
  style,
}: {
  src: string;
  alt: string;
  visible: boolean;
  className: string;
  style: CSSProperties;
}) {
  const { language } = useLanguage();
  const translation = language === "fr" ? FRENCH_SCREENSHOT_COPY[src] : undefined;
  const copy = translation && "labels" in translation ? translation : undefined;
  return (
    <div
      className={className}
      style={style}
      role="img"
      aria-label={alt || undefined}
      aria-hidden={!visible}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={translation && "src" in translation ? translation.src : src}
        alt=""
        style={{ display: "block", width: "100%", height: "auto" }}
      />
      {copy && (
        <svg
          viewBox={`0 0 ${copy.width} ${copy.height}`}
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0 }}
          aria-hidden="true"
        >
          {copy.labels.map((item, index) => (
            <Label key={index} {...item} />
          ))}
        </svg>
      )}
    </div>
  );
}
