"use client";

import { useLanguage } from "@/lib/i18n/language";
import { routes } from "@/app/components/site/routes";
import SiteShell from "@/app/components/site/SiteShell";
import { Action, NextSteps, PhotoIntro } from "./Applications";
import { Guide } from "./Guide";
import { UseCases, type UseCase } from "./UseCases";
import "./industry-page.css";

type RecordLine = [finding: string, source: string, explanation: string];

type Profile = {
  headline: string;
  intro: string;
  action: string;
  lifecycle: [step: string, body: string][];
  question: string;
  situation: string;
  recommendation: string;
  report: string;
  finding: string;
  records: [RecordLine, RecordLine, RecordLine];
  uses: UseCase[];
  metric: string;
  test: string;
  assignment: string;
};

function Decision({ data }: { data: Profile }) {
  const { t } = useLanguage();
  return <section id="decision" className="ap-decision b-wrap ap-section">
    <div>
      <div className="ap-label">{t("On the job")}</div>
      <h2 className="b-h2">{t(data.question)}</h2>
      <p>{t(data.situation)}</p>
      <p>{t(data.recommendation)}</p>
    </div>
    <article className="ap-report" aria-label={t(data.report)}>
      <header>
        <div className="ap-label">{t(data.report)}</div>
        <h3>{t(data.finding)}</h3>
      </header>
      {data.records.map(([finding, source, reason], i) =>
        <details key={source} open={i === 0}>
          <summary>
            <span>{t(finding)}</span>
          </summary>
          <div>
            <p>{t(reason)}</p>
            <span className="ap-source">
              <svg width="15" height="17" viewBox="0 0 16 18" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
                <path d="M2 1H10L14 5V17H2Z M10 1V5H14 M5 9H11 M5 12H10"/>
              </svg>{t(source)}
            </span>
          </div>
        </details>
      )}
    </article>
  </section>;
}

export function IndustryPage({ data }: { data: Profile }) {
  const { t } = useLanguage();
  return <SiteShell navOverlay>
    <div className="ap">
      <PhotoIntro label="Engineer-to-order manufacturing" title={data.headline} intro={data.intro}
        photo="images/metal-fabrication" link="#order" action={data.action}/>
      <Guide anchor="order" label={"From specification to shipment"}
        title={"What can you commit to before the design is final?"}
        intro={"The customer wants a ship date while engineering is still sizing components. Follow the decisions that affect that date across transformer, switchgear, and custom machinery orders."}
        rows={data.lifecycle} links={[["Trace a design change", "#decision"], ["Explore power and electrical", routes.solutions.power]]}/>
      <Decision data={data}/>
      <UseCases label="Engineer-to-order manufacturing" items={data.uses}/>
      <section className="b-wrap ap-section ap-pair ap-proof" id="measure">
        <div>
          <div className="ap-label">{t("What to measure")}</div>
          <h2 className="b-h2">{t(data.metric)}</h2>
          <p>{t(data.test)}</p>
        </div>
        <div>
          <div className="ap-label">{"Aerium Accelerate"}</div>
          <h2 className="b-h2">{t("Try it on a completed job")}</h2>
          <p>{t(data.assignment)}</p>
          <Action href={routes.accelerate} text="Explore Aerium Accelerate"/>
        </div>
      </section>
      <NextSteps/>
    </div>
  </SiteShell>;
}
