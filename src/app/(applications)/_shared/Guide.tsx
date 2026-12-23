"use client";

import { useLanguage } from "@/lib/i18n/language";
import { SiteLink } from "@/app/components/site/sections";
import { Action } from "./Applications";

export function Guide({ title, label, intro, rows, links, anchor }: {
  title: string; label: string; intro: string; rows: [string, string][]; links: [string, string][];
  anchor?: string;
}) {
  const { t } = useLanguage();
  return <section className="b-wrap ap-section" id={anchor}>
    <div className="ap-label">{t(label)}</div>
    <div className="ap-heading"><h2 className="b-h2">{t(title)}</h2><p>{t(intro)}</p></div>
    <div className="ap-rows">
      {rows.map(([name, body], i) => <div key={name}>
        <span className="ap-label">{String(i+1).padStart(2,"0")}</span><h3>{t(name)}</h3><p>{t(body)}</p>
      </div>)}
    </div>
    <div className="ap-actions">{links.map(([name, href], i) => i===0 ? <Action key={href} href={href} text={name}/> : <SiteLink key={href} href={href} className="b-text-link">{t(name)}</SiteLink>)}</div>
  </section>;
}
