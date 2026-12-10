import type { Metadata } from "next";
import SiteShell from "../components/site/SiteShell";
import BlitzHero from "../components/site/blitz/BlitzHero";
import BlitzAbout from "../components/site/blitz/BlitzAbout";
import BlitzVisit from "../components/site/blitz/BlitzVisit";
import BlitzBooking from "../components/site/blitz/BlitzBooking";

export const metadata: Metadata = {
  title: "Aerium Accelerate | Reimagine what’s possible with your data in 3 to 5 days",
  description:
    "An on-site program for manufacturers and distributors. Aerium engineers visit your team, build with your people on your real data, and deploy a real solution in 3 to 5 days.",
};

export default function AcceleratePage() {
  return (
    <SiteShell navOverlay>
      <BlitzHero />
      <BlitzAbout />
      <BlitzVisit />
      <BlitzBooking />
    </SiteShell>
  );
}
