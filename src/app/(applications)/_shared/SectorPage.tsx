"use client";

import { useLanguage } from "@/lib/i18n/language";
import SiteShell from "@/app/components/site/SiteShell";
import { routes } from "@/app/components/site/routes";
import { ArrowIcon } from "@/app/components/site/sections";
import { Action, NextSteps, PhotoIntro, Platform } from "./Applications";
import { UseCases, type UseCase } from "./UseCases";
import "./sectors.css";

type Segment = {
  id: string;
  name: string;
  detail: string;
  shortName?: string;
  artwork?: string;
  headline: string;
  stages: [string, string, string];
  measure: string;
  test: string;
};

type Sector = {
  label: string;
  title: string;
  intro: string;
  photo: string;
  action: string;
  question: string;
  cases: Segment[];
  electrical?: boolean;
  feature: string;
  uses: UseCase[];
  visit: [title: string, assignment: string];
  closing: string;
};

// Both the illustrated choices and the compact selector open an in-page
// workflow. Fragments work on first load and with browser back/forward.
export default function SectorPage({ data }: { data: Sector }) {
  const { t } = useLanguage();
  const catalog = data.electrical ? "equipment" : "applications";
  const assets = data.electrical ? "equipment" : "industries";
  return <SiteShell navOverlay>
    <div className="ap">
      <PhotoIntro label={data.label} title={data.title} intro={data.intro}
        photo={data.photo} link={"#" + catalog} action={data.action}/>
      <section className="b-wrap ap-section" id={catalog}>
        <div className="ap-catalog-head">
          <h2 className="b-h2">{t(data.question)}</h2>
          <a className="b-text-link" href="#use-cases">
            {t("See popular use cases")} <ArrowIcon size={18}/>
          </a>
        </div>
        <div className={data.electrical ? "ap-products" : "ap-products ap-segments"}>
          {data.cases.map(item => (
            <a key={item.id} href={"#" + item.id}>
              <div className="ap-paper">
                <div className="ap-drawing" aria-hidden="true"
                  style={{ backgroundImage: "url(/site/" + assets + "/" + (item.artwork ?? item.id) + ".svg)" }}/>
              </div>
              <h3>{t(item.name)} <ArrowIcon size={23}/></h3>
              <p>{t(item.detail)}</p>
            </a>
          ))}
        </div>
      </section>
      <div className={data.electrical ? "ap-stories ap-electrical" : "ap-stories"}>
        {data.cases.map(item => (
          <article key={item.id} id={item.id} tabIndex={-1} aria-label={t(item.name)}>
            <Platform headline={item.headline} stages={item.stages} selector={
              <nav className="ap-switcher" aria-label={t(data.question)}>
                {data.cases.map(option => (
                  <a key={option.id} href={"#" + option.id}
                    aria-current={option.id === item.id ? "location" : undefined}>{t(option.shortName ?? option.name)}</a>
                ))}
              </nav>
            }>
              <div className="ap-outcome">
                <div>
                  <div className="ap-label">{t("What to measure")}</div>
                  <h3>{t(item.measure)}</h3>
                </div>
                <p>{t(item.test)}</p>
              </div>
            </Platform>
          </article>
        ))}
      </div>
      <UseCases label={data.label} items={data.uses}/>
      <section className="ap-visit" id="accelerate">
        <div className="ap-feature b-wrap ap-section">
          <div style={{backgroundImage:"url(/site/" + data.feature + ".jpg)"}}/>
          <div>
            <div className="ap-label">{"Aerium Accelerate"}</div>
            <h2 className="b-h2">{t(data.visit[0])}</h2>
            <p>{t(data.visit[1])}</p>
            <Action text="Explore Aerium Accelerate" href={routes.accelerate}/>
          </div>
        </div>
      </section>
      <NextSteps closing={data.closing}/>
    </div>
  </SiteShell>;
}
