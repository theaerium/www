"use client";

import type { CSSProperties } from "react";
import { useLanguage } from "@/lib/i18n/language";
import {
  FRENCH_SCREENSHOT_COPY,
  FRENCH_MOSAIC_TABS,
  FRENCH_ADD_SOURCE,
  FRENCH_QUOTE_TABS,
  type ScreenshotLabel,
} from "./screenshot-copy.fr";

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
  serif = false,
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
          fontFamily: serif ? "Georgia, serif" : "Arial, sans-serif",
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

function MosaicHeader({ view }: { view: "sources" | "graph" | "search" }) {
  const compact = view === "sources";
  // Match the original tab centers rather than distributing them uniformly.
  const tabs = compact
    ? [
        [46, 137],
        [188, 100],
        [292, 115],
        [407, 150],
        [545, 128],
        [666, 147],
        [805, 124],
        [919, 155],
      ]
    : [
        [52, 180],
        [243, 116],
        [374, 147],
        [531, 159],
        [713, 115],
        [867, 150],
        [1020, 166],
        [1192, 163],
      ];
  const selected = view === "sources" ? 0 : view === "graph" ? 2 : 3;
  const [selectedX, selectedWidth] = tabs[selected];
  const top = compact ? 93 : 109;
  const height = compact ? 56 : 71;
  return (
    <>
      <rect x="0" y={top} width="2000" height={height} fill="#efefef" />
      <line
        x1="0"
        x2="2000"
        y1={top + height - 1}
        y2={top + height - 1}
        stroke="#e3e3e3"
      />
      <rect
        x={selectedX}
        y={top + 1}
        width={selectedWidth}
        height={height}
        fill="#fafafa"
        stroke="#e3e3e3"
      />
      {FRENCH_MOSAIC_TABS.map((text, index) => {
        const active = index === selected;
        const [x, width] = tabs[index];
        return (
          <Label
            key={text}
            x={x + 1}
            y={compact ? 99 : 120}
            width={width - 2}
            height={compact ? 42 : 52}
            text={text}
            size={compact ? 22 : 28}
            background="transparent"
            color={active ? "#111" : "#777"}
            align="center"
          />
        );
      })}
      <Label
        x={compact ? 1695 : 1618}
        y={compact ? 27 : 24}
        width={compact ? 139 : 174}
        height={compact ? 35 : 48}
        text={FRENCH_ADD_SOURCE}
        size={compact ? 15 : 19}
        background={compact ? "#390007" : "#500c17"}
        color="#fff"
        align="center"
      />
    </>
  );
}

function QuoteTabs() {
  return (
    <g>
      <rect x="99" y="208" width="226" height="45" rx="12" fill="#f2ece8" />
      <rect
        x="104"
        y="212"
        width="104"
        height="37"
        rx="7"
        fill="#fff9f6"
        stroke="#e4dad4"
      />
      <g fill="none" stroke="#6b3030" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M117 224h7l3 3v10h-10zM124 224v4h3M120 231h4M120 234h4" />
        <circle cx="232" cy="231" r="7" />
        <path d="M232 226v5l4 2" />
      </g>
      <Label
        x={138}
        y={216}
        width={63}
        height={29}
        text={FRENCH_QUOTE_TABS.quote}
        size={16}
        color="#390007"
        background="transparent"
        align="center"
      />
      <Label
        x={245}
        y={216}
        width={75}
        height={29}
        text={FRENCH_QUOTE_TABS.history}
        size={15}
        color="#390007"
        background="transparent"
        align="center"
      />
    </g>
  );
}

/** Localized HTML labels retain the original product imagery and stable source IDs. */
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
  const copy = language === "fr" ? FRENCH_SCREENSHOT_COPY[src] : undefined;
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
        src={src}
        alt=""
        style={{ display: "block", width: "100%", height: "auto" }}
      />
      {copy && (
        <svg
          viewBox={`0 0 2000 ${copy.height}`}
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0 }}
          aria-hidden="true"
        >
          {copy.mosaic && <MosaicHeader view={copy.mosaic} />}
          {copy.quoteTabs && <QuoteTabs />}
          {copy.labels.map((item, index) => (
            <Label key={index} {...item} />
          ))}
        </svg>
      )}
    </div>
  );
}
