import { ProductView } from "../_shared/ProductView";
import SiteShell from "@/app/components/site/SiteShell";
import { routes } from "@/app/components/site/routes";
import { NextSteps, PhotoIntro, Platform } from "../_shared/Applications";
import { Guide } from "../_shared/Guide";

export const metadata = {
  title: "Manufacturing data platform · Aerium",
  description: "Aerium Foundation connects your ERP, engineering files, machine logs, and supplier updates. See which jobs depend on a part, machine, or drawing, and trace each answer to the original record.",
};

export default function DataPlatform() {
  return <SiteShell navOverlay><div className="ap">
    <PhotoIntro label="Manufacturing data platform" title={"Which orders depend on this machine?"} intro={metadata.description}
      photo="home/product-backdrop" link="#records" action={"Trace the impact"}/>
    <Guide anchor="records" label={"Inside Foundation"}
      title={"Follow a stoppage from the machine to the customer."}
      intro={"The press is down. Maintenance knows the machine by its asset tag. Planning uses a work center number. Customer service has order numbers. Foundation maps the connections between them."}
      rows={[
        ["Identify the machine", "Match the alarm and maintenance record to the work center and its scheduled operations. Flag any equipment identifiers that IT needs to reconcile."],
        ["Find the work in progress", "Link the queue to production scans, released drawings, and completed quantities. Check which parts have already cleared the press and which still need it."],
        ["Trace customer commitments", "Follow those parts through the bill of materials to open customer orders. Show the delivery date, remaining operations, and last update behind each result."],
        ["Keep control of access", "Start with read access to the records the team needs. Your ERP remains the system of record. IT defines who can see cost data, approve a change, or write it back."],
      ]}
      links={[["View Foundation", routes.products.foundation],["See a switchgear workflow", routes.solutions.switchgear]]}/>
    <ProductView/>
    <Platform headline={"Can another press take the work?"} stages={[
      "Bring together approved alternate routings, available tooling, shift calendars, and jobs already booked on each press.",
      "Predict setup and run times from similar jobs on each press. Test those predictions on completed work the model hasn’t seen.",
      "Show the planner a proposed sequence and the orders it would delay. After approval, prepare updates for the shift lead and customer service.",
    ]}/>
    <Guide label={"Deployment"} title={"Where does the data live?"}
      intro={"Choose the environment with IT before connecting production records. Your company retains ownership of its data and custom models."}
      rows={[
        ["Hosting", "Deploy on your premises, in your private cloud, or with Aerium in the United States or Canada."],
        ["Model access", "Agree on approved model providers and processing locations. If requests must stay inside your environment, scope a self-hosted model with IT."],
        ["Legacy systems", "A selected export can be enough to evaluate a workflow. Where a live system lacks a standard API, Aerium can scope a custom connection."],
      ]} links={[["Discuss your systems",routes.bookDemo],["Security",routes.security]]}/>
    <NextSteps skip={routes.dataPlatform}/>
  </div></SiteShell>;
}
