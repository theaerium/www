import { LocalizedElement } from "@/lib/i18n/localized-element";

import { AnalyticsSettings } from "../AnalyticsChoice";
import { TranslatedText } from "@/lib/i18n/translated-text";
import Link from "next/link";
import AeriumLogo from "./AeriumLogo";
import { columns } from "./navigation";
import { routes } from "./routes";

export default function SiteFooter() {
  return (
    <footer className="b-footer">
      <div className="b-footer-top">
        <LocalizedElement><Link href={routes.home} className="b-footer-brand" aria-label="Aerium home">
          <AeriumLogo color="#FFFFFF" gap="#6B0F1A" />
        </Link></LocalizedElement>
        <div className="b-footer-cols">
          {columns.map((col) => (
            <div key={col.title} className="b-footer-col">
              <span className="b-footer-label"><TranslatedText>{col.title}</TranslatedText></span>
              {col.links.map((l) =>
                // Hash links use native navigation so the homepage accordion hears `hashchange`.
                l.href.startsWith("mailto:") || l.href.includes("#") ? (
                  <a key={l.label} href={l.href} className="b-footer-link">
                    <TranslatedText>{l.label}</TranslatedText>
                  </a>
                ) : (
                  <Link key={l.label} href={l.href} className="b-footer-link">
                    <TranslatedText>{l.label}</TranslatedText>
                  </Link>
                ),
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="b-footer-bottom">
        <span><TranslatedText>{"© 2026 Senchi Technologies Inc."}</TranslatedText></span>
        <span className="b-footer-bottom-links">
          <Link href={routes.privacy} className="b-footer-bottom-link"><TranslatedText>{"Privacy Policy"}</TranslatedText></Link>
          <AnalyticsSettings />
          <span><TranslatedText>{"Toronto and New York"}</TranslatedText></span>
        </span>
      </div>
    </footer>
  );
}
