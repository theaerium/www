"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useLanguage } from "@/lib/i18n/language";

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const show = () => {
    clearTimeout(timer.current);
    setOpen(true);
  };
  const hide = () => {
    timer.current = setTimeout(() => setOpen(false), 100);
  };

  useEffect(() => {
    function outside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      clearTimeout(timer.current);
    };
  }, []);

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "Escape") {
      setOpen(false);
      trigger.current?.focus();
      return;
    }
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    show();
    requestAnimationFrame(() => {
      const options = Array.from(
        root.current?.querySelectorAll<HTMLButtonElement>(
          "[role=menuitemradio]",
        ) ?? [],
      );
      const active = options.indexOf(
        document.activeElement as HTMLButtonElement,
      );
      const next =
        event.key === "Home"
          ? 0
          : event.key === "End"
            ? options.length - 1
            : (active + (event.key === "ArrowUp" ? -1 : 1) + options.length) %
              options.length;
      options[next]?.focus();
    });
  }

  return (
    <div
      className="b-language"
      ref={root}
      onMouseEnter={show}
      onMouseLeave={hide}
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={trigger}
        type="button"
        className="b-language-trigger"
        aria-label={language === "fr" ? "Choisir la langue" : "Choose language"}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls="site-language-menu"
        onClick={show}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a18 18 0 0 1 0 18 18 18 0 0 1 0-18Z" />
        </svg>
      </button>
      <div
        id="site-language-menu"
        className="b-language-menu"
        data-open={open}
        aria-hidden={!open}
        inert={!open}
        role="menu"
        aria-label={language === "fr" ? "Langue" : "Language"}
      >
        {(
          [
            ["en", "English"],
            ["fr", "Français"],
          ] as const
        ).map(([value, label]) => (
          <button
            type="button"
            role="menuitemradio"
            aria-checked={language === value}
            key={value}
            lang={value}
            onClick={() => {
              setLanguage(value);
              setOpen(false);
              trigger.current?.focus();
            }}
          >
            <span>{label}</span>
            {language === value && <span aria-hidden="true">✓</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
