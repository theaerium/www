import { TranslatedText } from "@/lib/i18n/translated-text";
import { routes } from "../routes";
import { RuledColumns, SectionIntro, SiteLink } from "../sections";

/** The three platform layers, in the same order and wording family as the homepage. */
const LAYERS = [
  {
    title: "Foundation",
    body: "Connects every system you run, API or not, into one live model of the business.",
  },
  {
    title: "Forge",
    body: "Custom models trained on your data and history, deployed securely in your environment.",
  },
  {
    title: "Workforce",
    body: "AI agents that run workflows end to end, with your people approving the calls that matter.",
  },
];

/** A short explainer of what Aerium is, for visitors who land on Accelerate first. */
export default function BlitzAbout() {
  return (
    <section id="about-aerium" className="b-section b-white bz-about">
      <div className="b-wrap">
        <SectionIntro
          eyebrow="About Aerium"
          title="Operationalizing manufacturer data to grow margin"
          lede={
            <>
              <p>
                <TranslatedText>
                  {
                    "Aerium turns the data already in your systems into faster quotes, healthier margins, and growth, built around how your team works."
                  }
                </TranslatedText>
              </p>
              <SiteLink
                href={routes.products.foundation}
                className="b-text-link bz-about-link"
              >
                <TranslatedText>{"Explore the platform"}</TranslatedText>
              </SiteLink>
            </>
          }
        />
        <RuledColumns items={LAYERS} />
      </div>
    </section>
  );
}
