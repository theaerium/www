import { ProductView } from "../_shared/ProductView";
import SiteShell from "@/app/components/site/SiteShell";
import { routes } from "@/app/components/site/routes";
import { NextSteps, PhotoIntro, Platform } from "../_shared/Applications";
import { Guide } from "../_shared/Guide";

export const metadata = {
  title: "Manufacturing data platform · Aerium",
  description: "Aerium connects your ERP, engineering files, production records, and spreadsheets. Give every team a shared foundation for reporting, forecasting, and AI that can act on the results.",
};

export default function DataPlatform() {
  return <SiteShell navOverlay><div className="ap">
    <PhotoIntro label="Manufacturing data platform"
      title={"Connect your manufacturing data. Put it to work."}
      intro={metadata.description} photo="home/product-backdrop" link="#sources"
      action={"Explore the platform"}/>
    <ProductView/>
    <Guide anchor="records" label={"Inside Foundation"}
      title={"How do you know two records describe the same job?"}
      intro={"Sales tracks a customer PO. Engineering works from a drawing number. The floor scans a work order. Aerium Foundation links those records so a planner can start with any one of them and follow the job from order to shipment."}
      rows={[
        ["Connect existing systems", "Bring together ERP tables, bills of materials, drawings, inspection reports, and supplier emails. Start with read access to the records needed for one decision."],
        ["Match parts and revisions", "Map customer part numbers to internal codes, supplier references, and the drawing revision used on the floor. Flag ambiguous matches for the people who know the product."],
        ["Ask a question in plain language", "“Which orders use this part, and what have we promised those customers?” Follow the answer back to the order lines, latest receipts, and delivery dates behind it."],
        ["Control access and approvals", "Your ERP remains the system of record. IT defines who can see costs, which updates require approval, and what Aerium can write back."],
      ]}
      links={[["View Foundation", routes.products.foundation],["Implementation", routes.implementation]]}/>
    <Platform headline={"One set of records, three decisions."} stages={[
      "Finance can trace a margin shortfall to the original estimate, material purchases, labor hours, and change orders on a finished job.",
      "Planning can forecast the hours each new order will need from similar builds, then see where the backlog will exceed available capacity.",
      "When a supplier changes a delivery date, Aerium can identify affected orders, compare stock across plants, and draft transfers and customer updates for approval.",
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
