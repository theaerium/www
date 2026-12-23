import { equipment } from "../../_shared/directory";
import SectorPage from "../../_shared/SectorPage";

export const metadata = {
  title: "AI for electrical equipment manufacturers · Aerium",
  description: "Aerium connects specifications, designs, production records, and factory tests. Use experience from past builds to resolve engineering changes, plan scarce test capacity, and spot material shortages early.",
};

export default function Power() {
  return <SectorPage data={{
    electrical: true,
    label: "Power and electrical",
    title: "AI for electrical equipment manufacturers",
    intro: metadata.description,
    photo: "home/industry-power",
    action: "Find your equipment",
    question: "What do you build?",
    feature: "home/product-backdrop-estimator",
    visit: ["Start with a ship date that slipped.", "Bring the order, the drawing revisions, and the supplier updates. In three to five days on site, we’ll work with your team to find the earliest sign of trouble and build a way to flag it on open jobs."],
    uses: [
      ["quote", "Quoting and estimation", "Pull transformer ratings and loss limits from the customer’s specification. Check each value against its source, then estimate material and winding hours from similar builds."],
      ["calendar", "Production scheduling", "Check when terminals will arrive and which sites have the right tooling and trained crews before promising a ship date for a harness order."],
      ["cost", "Price escalations and cost rolls", "Roll new copper, steel, and labor costs through each bill of materials. See which open orders lose margin and where the contract allows a price adjustment."],
      ["forecast", "Forecasting and capacity planning", "Add likely orders to the confirmed backlog. See which weeks would run short of winding hours or test bays if a large bid comes through."],
      ["stock", "Inventory management", "Match breakers on hand and on order to the latest switchgear drawings. Flag units already reserved for another lineup before releasing the job."],
      ["platform", "Manufacturing intelligence platform", "Give customer service one place to check a serial number, the drawing revision the shop built, the final test report, and the parts used in a prior repair."],
    ],
    closing: "What would you change on your next job?",
    cases: [
      {
        id: "transformers",
        ...equipment.transformers,
        headline: "The utility revises its loss guarantee. Who needs to know?",
        stages: [
          "Trace the revised clause to the design inputs, material list, and factory test plan. Keep both versions of the utility specification available to engineering.",
          "Once engineering reruns the design, compare the new material quantities and predicted hours with completed units in the same family.",
          "Prepare a material update for purchasing and a revised load plan for winding. Flag the affected test criteria for the engineer’s review.",
        ],
        measure: "Winding hours added by a revision",
        test: "Compare the winding plan before and after the design change with the hours booked to the unit. Check whether the revised plan left enough time for drying, assembly, and the customer’s witness test.",
      },
      {
        id: "switchgear",
        ...equipment.switchgear,
        headline: "The one-line changed. Did the breaker order change with it?",
        stages: [
          "Match the feeder tag on the revised one-line to the equipment schedule, the section drawing, and the open purchase order.",
          "Flag conflicting breaker requirements for engineering. Use previous supplier lead times to estimate when a replacement could reach the floor.",
          "Draft a supplier inquiry against the affected order line. Show planning which sections can proceed while the engineer reviews the change.",
        ],
        measure: "Changes caught before the supplier ships",
        test: "Compare the drawing release, buyer acknowledgment, and supplier ship date. Count changes caught before dispatch and the return freight on those discovered too late.",
      },
      {
        id: "motors",
        ...equipment.motors,
        headline: "Can a rush motor get through the test stand this week?",
        stages: [
          "Connect the order to the winding instructions, balancing queue, test requirements, and available shifts on each stand.",
          "Use actual hours from motors with similar frames, windings, and test procedures to predict when this unit will reach each station.",
          "Give the planner a revised sequence with the orders it would move. Sales can confirm a date once the affected commitments have been checked.",
        ],
        measure: "Time waiting for a test stand",
        test: "Compare the last balancing scan with the start of testing. Check whether fitting in a rush order increased the wait for other motors due that week.",
      },
      {
        id: "panels",
        ...equipment.panels,
        headline: "The I/O list changes after wiring begins.",
        stages: [
          "Connect the latest point list to the approved drawings, allocated components, and work already recorded against the panel.",
          "Estimate additional wiring and checkout time using comparable revisions from past panels.",
          "Prepare a material change list, a revised checkout sheet, and a scope update for the project lead to approve.",
        ],
        measure: "Rework hours after first checkout",
        test: "Compare the shop hours spent correcting each panel after checkout with the point changes that triggered the work. Track late additions separately from wiring errors.",
      },
      {
        id: "assemblies",
        artwork: "other",
        ...equipment.other,
        shortName: "Assemblies",
        headline: "A rush order arrives. Which harness jobs would have to move?",
        stages: [
          "Connect the harness revision to its wire list, terminal stock, supplier dates, and the jobs already scheduled at each plant.",
          "Estimate setup and run time from completed batches of similar size. Compare the impact on overtime and delivery dates at each plant.",
          "Prepare two schedule options for the planner. List the orders each would delay and draft a delivery commitment for sales to review after the planner chooses.",
        ],
        measure: "Overtime hours by plant and product family",
        test: "Check the initial shift plan against time scans at both sites. Include transfer costs and late shipments when reviewing the decision to move work.",
      },
    ],
  }}/>;
}
