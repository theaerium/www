"use client";

import { useLanguage } from "./language";

export function FormattedDate({ value }: { value: string }) {
  const { language } = useLanguage();
  return new Intl.DateTimeFormat(language === "fr" ? "fr-CA" : "en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

/** Names stay intact; only the separators follow the selected language. */
export function FormattedNames({ names }: { names: string[] }) {
  const { language } = useLanguage();
  return new Intl.ListFormat(language === "fr" ? "fr-CA" : "en-US", {
    style: "long",
    type: "conjunction",
  }).format(names);
}
