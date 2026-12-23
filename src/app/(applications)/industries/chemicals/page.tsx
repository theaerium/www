import SectorPage from "../../_shared/SectorPage";

export const metadata = {
  title: "AI for chemical manufacturers · Aerium",
  description: "Aerium connects approved formulas, lot records, inventory, and production schedules. See which batches can run, what’s waiting on quality, and which shipments need attention.",
};

export default function Page() {
  return <SectorPage data={{
    label: "Chemicals",
    title: "AI for chemical manufacturers",
    intro: metadata.description,
    photo: "home/industry-chemicals",
    action: "Explore by product",
    question: "What do you make for your customers?",
    feature: "images/specialty-chemicals",
    visit: ["Revisit a week when the plan changed.", "Bring the demand forecast, batch schedule, and actual release dates. We’ll work with your planners on site to see which orders they could have moved when a batch stayed on hold."],
    uses: [
      ["plan", "Sales and operations planning (S&OP)", "Reconcile customer forecasts with firm orders before peak season. Test whether reactors, storage tanks, and changeover windows can accommodate the proposed mix."],
      ["sales", "Automated inside sales", "Match an inquiry to approved products using the customer’s application, sample history, and past purchases. Draft a follow-up with the right technical sheet for a rep to review."],
      ["stock", "Inventory management", "Check lot expiry dates, customer allocations, and quality holds together. See which drums can ship today and which still need a certificate of analysis."],
      ["calendar", "Production scheduling", "When a batch misses its release date, resequence blending and filling around tank availability, cleaning time, and the next outbound pickup."],
      ["cost", "Price escalations and cost rolls", "Trace a raw material increase through approved formulas and actual batch yields. Identify products due for a price review before the next contract renewal."],
      ["freight", "Cost to serve and supply chain visibility", "Compare the margin on the same formulation shipped in bulk, totes, or drums. Include packaging, freight, and duties by customer and destination."],
      ["platform", "Manufacturing data platform", "A supplier flags a raw material lot. Connect purchase receipts, batch records, lab results, and shipments in your ERP to see which batches used it, what’s still in stock, and which customers received the finished product."],
    ],
    closing: "Which batch would you like to trace?",
    cases: [
      {
        id: "coatings",
        name: "Coatings and adhesives",
        detail: "Check which batches can run when a resin delivery falls behind schedule.",
        headline: "A resin shipment slips. Will the filling line sit idle?",
        stages: [
          "Match the delayed delivery to material reservations, approved formulas, released stock, and the mixing and filling schedule.",
          "Use receipt history and actual yields to project when available stock will run out. Compare the effect of moving a ready batch into the gap.",
          "Send the planner a proposed sequence using only released materials. Flag changeovers and quality holds for review before anyone moves a batch.",
        ],
        measure: "Line hours lost to missing material",
        test: "Compare planned starts with production logs and receipt times. Separate delays caused by missing material from cleaning, maintenance, and quality holds.",
      },
      {
        id: "specialty",
        name: "Specialty chemicals",
        detail: "Match customer specifications to lot records, test results, and certificates before a shipment leaves the plant.",
        headline: "The customer needs a certificate for every lot on the truck.",
        stages: [
          "Connect each shipment line to its allocated lot, the applicable customer specification, and the test results approved by quality.",
          "Use earlier shipment records to identify combinations of product, customer, and document type that often need extra review. Show the team where a required result is missing.",
          "Assemble the supporting records and draft a certificate of analysis for quality to review. Keep shipment release with the authorized team.",
        ],
        measure: "Shipments delayed by paperwork",
        test: "Compare the time a lot was ready with the time its documents were approved. Track missing records separately from time spent waiting on laboratory work.",
      },
      {
        id: "blending",
        name: "Contract blending",
        detail: "Check a proposed batch against customer-owned material, available vessels, packaging, and the filling schedule.",
        headline: "A customer wants a smaller batch a week earlier.",
        stages: [
          "Bring the customer’s material receipts, approved batch record, reserved vessel time, and packaging orders into one view for the planner.",
          "Compare actual changeover, filling, and waiting times on similar batch sizes. Estimate how moving the order would affect the next scheduled run.",
          "Draft feasible dates for the planner to check against site requirements. Flag missing packaging or customer approvals before sales confirms the new date.",
        ],
        measure: "Contribution per vessel hour",
        test: "Compare two batch sizes for the same customer. Include the hours the vessel was occupied between runs and the extra packaging labor each order required.",
      },
    ],
  }}/>;
}
