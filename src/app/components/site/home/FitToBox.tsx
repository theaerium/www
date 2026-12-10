"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useLanguage } from "@/lib/i18n/language";

/** Keep each product mock inside its card as the card, language or fonts change. */
export default function FitToBox({
  children,
  padding = 24,
}: {
  children: ReactNode;
  padding?: number;
}) {
  const { language } = useLanguage();
  const boxRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    const content = contentRef.current;
    if (!box || !content) return;
    const fit = () => {
      const width = Math.max(content.offsetWidth, content.scrollWidth);
      const height = Math.max(content.offsetHeight, content.scrollHeight);
      if (!width || !height) return;
      const scale = Math.max(
        0,
        Math.min(
          1,
          Math.max(0, box.clientWidth - padding * 2) / width,
          Math.max(0, box.clientHeight - padding) / height,
        ),
      );
      content.style.transform = `scale(${scale})`;
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    observer.observe(content);
    document.fonts.addEventListener("loadingdone", fit);
    return () => {
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", fit);
    };
  }, [padding, language]);

  return (
    <div ref={boxRef} className="b-fit-box">
      <div ref={contentRef} className="b-fit-content">
        {children}
      </div>
    </div>
  );
}
