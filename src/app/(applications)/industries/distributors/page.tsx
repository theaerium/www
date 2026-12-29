import SectorPage from "../../_shared/SectorPage";

export const metadata = {
  title: "AI for industrial distributors · Aerium",
  description: "Aerium connects supplier catalogs, purchase orders, branch inventory, and customer demand. Find the right part, anticipate shortages, and decide when to transfer stock between branches.",
};

export default function Page() {
  return <SectorPage data={{
    label: "Distributors",
    title: "AI for industrial distributors",
    intro: metadata.description,
    photo: "home/industry-distributors",
    action: "Explore by product line",
    question: "What do you stock?",
    feature: "images/distribution",
    visit: [
      "Where could your branches save time?",
      "Choose a priority in sales, purchasing, inventory, or fulfillment. Our engineers work alongside your team for three to five days at your branch to build and test a solution with your own data.",
    ],
    uses: [
      ["stock", "Inventory management", "Before placing a rush order, check what other branches can spare after customer reservations. Compare the transfer date and cost with the supplier’s next delivery."],
      ["sales", "Technical inside sales", "Match a customer’s part number to your catalog, equipment manuals, and previous orders. Flag differences in fit or rating for a specialist to check before offering a substitute."],
      ["freight", "Cost to serve and supply chain visibility", "Compare a branch shipment with a direct shipment from the supplier. Include split deliveries, freight, duties, and exchange rates to see what each option leaves in margin."],
      ["forecast", "Demand forecasting", "Separate recurring seasonal demand from one-time project orders. Adjust reorder points by branch and part number as supplier lead times change."],
      ["vendor", "Supplier rebates", "Check purchases against rebate thresholds. Weigh the value of the next discount against carrying extra stock and tying up cash until the parts sell."],
      ["platform", "Order tracking", "Connect each open order line to purchase orders, supplier confirmations, and warehouse receipts. Draft an update when one missing part puts a complete shipment at risk."],
    ],
    closing: "What would you change across your branches?",
    cases: [
      {
        id: "electrical-supply",
        name: "Electrical supply",
        detail: "Match requested cable lengths to available reels across branches and minimize unusable remnants.",
        headline: "You have enough cable in total. Can you supply the cuts?",
        stages: [
          "Match each requested cable to a catalog item and selling unit. Check remaining lengths on individual reels, existing reservations, and any incoming stock.",
          "Compare ways to fill the order from available reels. Estimate the value of unusable remnants, cutting time, and freight between branches.",
          "Prepare a cut list and any transfer requests. Ask the branch to confirm reel lengths before the rep commits to a pickup date.",
        ],
      },
      {
        id: "mro",
        name: "Industrial MRO",
        detail: "Find an exact part across supplier catalogs and branches when a maintenance team needs it before the next shift.",
        headline: "A line is down. Which branch can get the bearing there first?",
        stages: [
          "Match the customer’s description and old part number to past orders, manufacturer references, and stock already committed to other customers.",
          "Compare transfer and supplier options using actual transit times, order cutoffs, and delivery history. Highlight options likely to miss the requested window.",
          "Draft a response with the earliest confirmed option and its freight cost. Route any proposed alternative part to a specialist for approval.",
        ],
      },
      {
        id: "hydraulics",
        name: "Fluid power",
        detail: "Check open orders against supplier changes and find inventory you can move without creating a shortage elsewhere.",
        headline: "A cylinder shipment slips. Which customer orders are exposed?",
        stages: [
          "Link the supplier’s revised date to purchase order lines, cylinder configurations, reservations, and open customer orders at every branch.",
          "Use local demand and actual replenishment times to compare a stock transfer with a new purchase. Show how each option changes coverage at the supplying branch.",
          "Prepare a transfer request for the inventory manager and draft updates for affected account reps. Buyers review revised supplier dates before anyone changes a commitment.",
        ],
      },
    ],
  }}/>;
}
