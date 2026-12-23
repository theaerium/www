import SiteShell from "@/app/components/site/SiteShell";
import { routes } from "@/app/components/site/routes";
import { TranslatedText as T } from "@/lib/i18n/translated-text";
import { Action, NextSteps, PhotoIntro } from "../_shared/Applications";
import { Guide } from "../_shared/Guide";
import "./implementation.css";

export const metadata = {
  title: "Implementation for manufacturers · Aerium",
  description: "See how Aerium engineers work alongside your team to connect data, deploy a workflow, and expand it across your operations. Compare implementation with an optional Aerium Accelerate visit.",
};

export default function Implementation() {
  return <SiteShell navOverlay><div className="ap">
    <PhotoIntro label="Implementation" title={"How we put AI to work in your plant"}
      intro={"Our deployment engineers work alongside the people who plan, build, and ship your products. We start with one decision they make every day and build the first workflow around it."}
      photo="home/use-cases-backdrop" link="#options" action={"Compare ways to start"}/>
    <section className="b-wrap ap-section ap-start" id="options">
      <h2 className="b-h2"><T>{"Do we need to start with Accelerate?"}</T></h2>
      <p><T>{"No. You can go straight to implementation. Accelerate is an optional visit if you want to try one workflow on your own data before deciding."}</T></p>
      <div className="ap-options">
        <article>
          <div className="ap-label"><T>{"Weeks 1–8 and beyond"}</T></div>
          <h3><T>{"Implementation"}</T></h3>
          <p><T>{"Choose this path when you know which process you want to improve. We connect your systems, deploy the workflow, and refine it with the people using it. We stay involved to train your team, measure results, and support the rollout."}</T></p>
          <Action href="#rollout" text={"See the rollout plan"}/>
        </article>
        <article>
          <div className="ap-label"><T>{"3–5 days on site"}</T></div>
          <h3>{"Aerium Accelerate"}</h3>
          <p><T>{"Before the visit, we agree on one workflow and arrange access to the data it needs. Two deployment engineers come to your site, build a working solution, and use it with your team. You can try it together before they leave, with no obligation to continue."}</T></p>
          <Action href={routes.accelerate} text="Explore Aerium Accelerate"/>
        </article>
      </div>
    </section>
    <div className="ap-rollout">
      <Guide anchor="rollout" label={"Typical implementation timeline"}
        title={"What changes for a planner?"}
        intro={"A supplier pushes a delivery back a week. Which orders will miss their ship dates? Here’s how we’d build that answer into your planning team’s day."}
        rows={[
          ["Weeks 1–4 · Integrate and deploy", "Connect supplier confirmations, purchase orders, and production schedules. Deploy a first view that shows planners which jobs depend on the late part and which customer orders are at risk."],
          ["Weeks 4–8 · Iterate", "Review the flagged orders with planners and buyers. If a planner knows there’s an approved substitute or stock at another plant, bring that information into the next version so the team can act on it."],
          ["Week 8 onward · Scale", "Train the next group of planners, track how long it takes to identify affected orders, and review missed shipments together. Our engineers continue to support the team as the workflow expands to more lines or plants."],
        ]} links={[["Discuss your first workflow", routes.bookDemo],["Explore production scheduling", routes.solutions.other]]}/>
    </div>
    <NextSteps skip={routes.implementation} closing={"Which decision would you start with?"}/>
  </div></SiteShell>;
}
