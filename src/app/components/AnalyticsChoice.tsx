"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/lib/i18n/language";
import {
  analyticsEnabled, preferenceKey, publicPage, recordPage, withdrawAnalytics, type Choice,
} from "@/lib/site-analytics";
import styles from "./AnalyticsChoice.module.css";

const change = "aerium-analytics-change";
const edit = "aerium-analytics-edit";
let memoryChoice: Choice | null = null;

function preference() {
  try {
    const saved = localStorage.getItem(preferenceKey);
    if (memoryChoice) return memoryChoice;
    if (saved === "allow" || saved === "decline") return saved;
  } catch {
    // Storage can be blocked. Keep the choice for this page only.
  }
  return memoryChoice;
}

function subscribe(notify: () => void) {
  window.addEventListener(change, notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener(change, notify);
    window.removeEventListener("storage", notify);
  };
}

function snapshot() {
  if (!analyticsEnabled && !["localhost", "127.0.0.1"].includes(location.hostname)) return null;
  return preference() ?? "undecided";
}
const server = () => null;

export function AnalyticsSettings() {
  const { t } = useLanguage();
  const choice = useSyncExternalStore(subscribe, snapshot, server);
  const pathname = usePathname();
  if (!choice || !publicPage(pathname)) return null;
  return (
    <button type="button" className="b-footer-bottom-link cursor-pointer"
      onClick={() => window.dispatchEvent(new Event(edit))}>
      {t("Google Analytics settings")}
    </button>
  );
}

export default function AnalyticsChoice() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const choice = useSyncExternalStore(subscribe, snapshot, server);
  const [editing, setEditing] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    function open() {
      previousFocus.current = document.activeElement as HTMLElement;
      setEditing(true);
      requestAnimationFrame(() => panel.current?.focus());
    }
    window.addEventListener(edit, open);
    return () => window.removeEventListener(edit, open);
  }, []);

  useEffect(() => {
    if (choice === "decline" || choice === "undecided") withdrawAnalytics();
    recordPage(pathname, choice === "allow" ? "allow" : null);
  }, [pathname, choice]);

  function choose(value: Choice) {
    try {
      localStorage.setItem(preferenceKey, value);
      memoryChoice = null;
    } catch {
      memoryChoice = value;
    }
    window.dispatchEvent(new Event(change));
    setEditing(false);
    previousFocus.current?.focus();
    previousFocus.current = null;
  }

  if (!publicPage(pathname) || !choice || (!editing && choice !== "undecided")) return null;
  return (
    <section className={styles.panel} ref={panel} tabIndex={-1} aria-labelledby="analytics-title">
      <h2 id="analytics-title">{t("Google Analytics cookies")}</h2>
      <p>{t("May we use Google Analytics to see how visitors find us, explore our site, and book demos?")}{" "}
        <a href="/privacy-policy">{t("Privacy Policy")}</a>
      </p>
      <div className={styles.actions}>
        <button type="button" aria-pressed={choice === "decline"} onClick={() => choose("decline")}>{t("Decline")}</button>
        <button type="button" aria-pressed={choice === "allow"} onClick={() => choose("allow")}>{t("Allow")}</button>
      </div>
    </section>
  );
}
