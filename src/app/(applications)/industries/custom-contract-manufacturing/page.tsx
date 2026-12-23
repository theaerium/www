import { processes } from "../../_shared/directory";
import SectorPage from "../../_shared/SectorPage";

export const metadata = {
  title: "AI for custom and contract manufacturing · Aerium",
  description: "For machine shops, fabricators, and custom equipment builders, the challenge is often in the next run. Aerium connects customer drawings, job costs, and machine schedules so your team can check margins and promise a delivery date it can meet.",
};

export default function Page() {
  return <SectorPage data={{
    label: "Custom & Contract Manufacturing",
    title: "AI for custom and contract manufacturing",
    intro: metadata.description,
    photo: "home/industry-design-to-manufacture",
    action: "Explore by process",
    question: "What happens on your shop floor?",
    feature: "images/metal-fabrication",
    visit: ["Bring a job that ran over budget.", "We’ll sit down with your estimators and shop leads, follow the job from the first drawing to final inspection, and build a way to catch the same cost overrun on the next order."],
    uses: [
      ["quote", "Quoting and estimation", "Find similar parts in past jobs. Compare actual setup, machining, inspection, and rework hours before pricing a tighter tolerance or a smaller run."],
      ["calendar", "Production scheduling", "When a rush job lands, try it on qualified machines with the right fixtures and operators. See which promised deliveries would move before changing the schedule."],
      ["service", "Predictive maintenance and diagnostics", "Compare spindle vibration trends with previous failures. Give the technician the matching alarms, repair notes, and parts to check during the next planned stop."],
      ["drawings", "Drawing revision control", "Trace a revised hole pattern to the laser cutting files, fixtures, and parts already in progress. Give the floor lead a list of work to hold for review."],
      ["forecast", "Forecasting and capacity planning", "Turn the incoming mix of parts into hours by work center. Compare overtime, a second shift, and outside processing where the load exceeds capacity."],
      ["platform", "Manufacturing intelligence platform", "Follow a job across the ERP, time tickets, and inspection reports. See whether extra setup time, scrap, or repeat inspections explain the gap between estimated and actual cost."],
    ],
    closing: "What slowed down your last build?",
    cases: [
      {
        id: "fabrication",
        ...processes.fabrication,
        headline: "The bend moves. Which parts are already on the floor?",
        stages: [
          "Link the released drawing to the nesting plan, laser program, press brake setup, and work orders at each station.",
          "Compare the two revisions and find earlier jobs with similar changes. Use recorded setup and rework hours to predict the delay at each station.",
          "Give the supervisor a list of cut blanks and queued jobs to check. Route the affected programs and drawings to engineering for approval before work resumes.",
        ],
        measure: "Rework after a drawing change",
        test: "Compare the release time of each revision with cutting and bending records. Count parts made to the previous revision after the change and the hours spent correcting them.",
      },
      {
        id: "machining",
        ...processes.machining,
        headline: "The customer wants 20 shafts this time. Last time you made 200.",
        stages: [
          "Find the last run by part number and revision. Bring together the machine, fixture, setup sheets, inspection plan, and time entries for each operation.",
          "Estimate setup once for the batch and cycle time for each piece. Compare the result with short runs on the same machine and flag unusual inspection time.",
          "Show the planner two available machine slots and the effect of each on the inspection queue. Flag jobs that would miss their handoff to the next shift.",
        ],
        measure: "Time waiting for inspection",
        test: "Compare the last machining scan with the first inspection record. Group delays by machine, shift, and lot size to see where a schedule change helps.",
      },
      {
        id: "machinery",
        ...processes.machinery,
        headline: "Didn’t we fix this on the last conveyor?",
        stages: [
          "Connect the conveyor assembly to its released drawings, field changes, service tickets, and commissioning notes from earlier installations.",
          "Find similar loading stations by drive, sensor layout, and operating conditions. Show which alignment issues recurred and which changes passed the next acceptance test.",
          "Draft a design review checklist with links to the original field notes. An engineer decides which checks apply to the new installation.",
        ],
        measure: "Repeat issues at commissioning",
        test: "Review service tickets across a family of machines. Track how often a known issue returns and the hours the field team spends fixing it again.",
      },
    ],
  }}/>;
}
