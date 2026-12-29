"use client";

import { useLanguage } from "@/lib/i18n/language";
import "./use-cases.css";

// Each mark represents a job the team does, independent of the industry.
const symbols = {
  quote: "M5 2h11l4 4v16H5z M15 2v5h5 M9 11h7 M9 15h3 M14 17h3 M15.5 15.5v3",
  stock: "M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10 M7.5 4.5l9 5v4",
  calendar: "M3 5h18v16H3z M7 2v6 M17 2v6 M3 10h18 M7 14h4 M13 17h4",
  forecast: "M3 3v18h18 M6 16l5-6 3 3 7-9 M16 4h5v5",
  plan: "M3 5h18 M3 12h18 M3 19h18 M8 3v4 M16 10v4 M10 17v4",
  sales: "M2 5h20v14H2z M2 6l10 7L22 6",
  service: "M2 12h5l3-8 4 16 3-8h5",
  freight: "M2 17V5h12v12H9 M14 9h4l4 5v3h-2 M14 17h2 M9 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0 M20.5 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0",
  cost: "M3 3h9l10 10-9 9L3 12z M10 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0",
  platform: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  drawings: "M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5",
  vendor: "M2 6h13V2l7 6-7 6v-4H2 M10 15l-6 6 M4 15l6 6 M14 18h8",
};

export type UseCase = [symbol: keyof typeof symbols, title: string, body: string];

export function UseCases({ label, items }: { label: string; items: UseCase[] }) {
  const { t } = useLanguage();
  return <section className="b-wrap ap-section ap-popular" id="use-cases" aria-labelledby="use-cases-title">
    <div className="ap-label">{t(label)}</div>
    <h2 className="b-h2" id="use-cases-title">{t("Popular use cases")}</h2>
    <div className="ap-case-list">
      {items.map(([icon, title, description]) =>
        <article key={title}>
          <svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={symbols[icon]}/>
          </svg>
          <h3>{t(title)}</h3>
          <p>{t(description)}</p>
        </article>
      )}
    </div>
  </section>;
}
