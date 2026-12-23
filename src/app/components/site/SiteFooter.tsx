import { LocalizedElement } from "@/lib/i18n/localized-element";

import { AnalyticsSettings } from "../AnalyticsChoice";
import { TranslatedText } from "@/lib/i18n/translated-text";
import Link from "next/link";
import AeriumLogo from "./AeriumLogo";
import { routes, CONTACT_EMAIL } from "./routes";

const columns = [
  {
    title: "Products",
    links: [
      { label: "Foundation", href: routes.products.foundation },
      { label: "Forge", href: routes.products.forge },
      { label: "Workforce", href: routes.products.workforce },
      { label: "Manufacturing data platform", href: routes.dataPlatform },
      { label: "Implementation", href: routes.implementation },
    ],
  },
  {
    title: "Use cases",
    links: [
      { label: "Engineer-to-order manufacturing", href: routes.engineerToOrder },
      { label: "Quoting, estimation, & costing", href: routes.useCases.quoting },
      { label: "Supply Chain Planning", href: routes.useCases.supplyChain },
      { label: "Plant & Warehouse Operations", href: routes.useCases.operations },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Power and electrical", href: routes.solutions.power },
      { label: "Transformer manufacturers", href: routes.solutions.transformers },
      { label: "Switchgear manufacturers", href: routes.solutions.switchgear },
      { label: "Electric motor manufacturers", href: routes.solutions.motors },
      { label: "Control panel manufacturers", href: routes.solutions.panels },
      { label: "Custom electrical assemblies", href: routes.solutions.other },
      { label: "Custom & Contract Manufacturing", href: routes.solutions.customManufacturing },
      { label: "Chemicals", href: routes.solutions.chemicals },
      { label: "Distributors", href: routes.solutions.distributors },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: routes.about },
      { label: "Careers", href: routes.careers },
      { label: "FAQ", href: routes.faq },
      { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
    ],
  },
];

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
