import { IndustryPage } from "../../_shared/IndustryPage";

export const metadata = {
  title: "AI for engineer-to-order manufacturing · Aerium",
  description: "Your customer changes one dimension. The drawing is in engineering, steel is on the floor, and a supplier already has the order. Aerium connects all three so you can see what to hold, what can continue, and what to take back to the customer.",
};

export default function Page() {
  return <IndustryPage data={{
    headline: "AI for engineer-to-order manufacturing",
    intro: metadata.description,
    action: "Trace a design change",
    question: "The conveyor gets 200 mm wider. What’s already in motion?",
    situation: "The customer requests a change from 900 to 1,100 mm after release. Engineering can update the model today. The project lead needs to give purchasing and the shop an answer before the afternoon cut list runs.",
    recommendation: "Aerium compares both revisions, follows the changed parts into open orders and work tickets, and drafts a change order. The project lead can separate material already consumed from costs the team can still avoid.",
    report: "Change review · Conveyor C-18",
    finding: "Two holds before the next shift",
    records: [
      ["Frame · Pause the next cut", "Revision B and cutting records", "Four crossmembers were cut at the old width. Eight are still queued. The supervisor can pause those eight and send the first four to engineering for a disposition."],
      ["Belt · Contact the supplier", "Purchase order and supplier acknowledgment", "The supplier confirmed the original width. Aerium drafts a hold request with the affected order line and asks for a new price and delivery date."],
      ["Drive · Verify the selection", "Design calculations and prior builds", "The drive part number did not change. Aerium retrieves the original load assumptions for engineering to check against the wider belt before reuse."],
    ],
    uses: [
      ["drawings", "Design reuse", "Find assemblies built for similar loads, dimensions, and operating conditions. Check installed revisions and field service notes before reusing a design."],
      ["vendor", "Long-lead purchasing", "Compare engineering release dates with supplier lead times. Flag components that need a purchasing decision before the design is final."],
      ["cost", "Change order recovery", "Match extra shop hours, replacement parts, and rush freight to each customer change. See which costs still need approval before invoicing."],
    ],
    metric: "Cost committed after a change request",
    test: "For each change, compare the time of the customer’s request with shop scans and supplier releases. Add up material and labor committed to the previous revision after the request arrived.",
    assignment: "Bring the customer’s change request, both drawing revisions, and the job log. We’ll replay the change against purchasing and shop records to see which costs your team could have caught in time.",
  }}/>;
}
