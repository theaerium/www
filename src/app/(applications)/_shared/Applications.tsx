"use client";

import { useLanguage } from "@/lib/i18n/language";
import { ArrowIcon, ClosingCta, SiteLink } from "@/app/components/site/sections";
import { routes } from "@/app/components/site/routes";
import { guides } from "./directory";
import "./applications.css";

export function Action({ href, text, white = false }: { href: string; text: string; white?: boolean }) {
  const { t } = useLanguage();
  return <SiteLink className={white ? "b-btn b-btn-white" : "b-btn b-btn-burgundy"} href={href}>{t(text)} <ArrowIcon /></SiteLink>;
}

export function NextSteps({ skip, closing }: { skip?: string; closing?: string }) {
  const { t } = useLanguage();
  return <>
    <section className="ap-links">
      <div className="b-wrap">
        <div className="ap-label">{t("Planning a deployment")}</div>
        {guides.filter(([, url]) => skip !== url).map(([label, url, desc]) =>
          <SiteLink key={url} href={url}><span>{t(label)}</span><span>{t(desc)}</span><ArrowIcon size={26} /></SiteLink>
        )}
      </div>
    </section>
    <ClosingCta title={closing ?? "What would you change on your next job?"}
      primary={{ href: routes.bookDemo, label: "Talk to an engineer" }}
      secondary={{ href: routes.accelerate, label: "Explore Aerium Accelerate" }} />
  </>;
}

export function PhotoIntro({ label, title, intro, photo, link, action }: {
  label: string; title: string; intro: string; photo: string; link: string; action: string;
}) {
  const { t } = useLanguage();
  return <section className="ap-intro ap-photo" style={{ backgroundImage: "url(/site/" + photo + ".jpg)" }}>
    <div className="b-wrap">
      <div className="ap-label">{t(label)}</div><h1>{t(title)}</h1><p>{t(intro)}</p>
      <Action white href={link} text={action}/>
    </div>
  </section>;
}

export type Visit = [title: string, description: string];

export function AccelerateVisit({ photo, copy }: { photo: string; copy: Visit }) {
  const { t } = useLanguage();
  const [title, description] = copy;
  return <section className="ap-visit" id="accelerate">
    <div className="ap-feature b-wrap ap-section">
      <div style={{ backgroundImage: "url(/site/" + photo + ".jpg)" }}/>
      <div>
        <div className="ap-label">{"Aerium Accelerate"}</div>
        <h2 className="b-h2">{t(title)}</h2>
        <p>{t(description)}</p>
        <Action text="Explore Aerium Accelerate" href={routes.accelerate}/>
      </div>
    </div>
  </section>;
}

export function Platform({ headline, stages, selector }: { headline: string; stages: [string, string, string]; selector?: React.ReactNode }) {
  const { t } = useLanguage();
  const products = ["Foundation", "Forge", "Workforce"] as const;
  return <section className="ap-platform" id={selector ? undefined : "workflow"}>
    <div className="b-wrap ap-section">
      {selector}
      <div className="ap-label">{t("The Aerium platform")}</div>
      <h2 className="b-h2">{t(headline)}</h2>
      <div className="ap-columns">
        {products.map((name, i) => <div key={name}>
          <SiteLink href={routes.products[name.toLowerCase() as keyof typeof routes.products]}>{name} <ArrowIcon size={21}/></SiteLink>
          <p>{t(stages[i])}</p>
        </div>)}
      </div>
    </div>
  </section>;
}
