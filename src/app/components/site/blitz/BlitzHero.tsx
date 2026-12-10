import { TranslatedText } from "@/lib/i18n/translated-text";
import HeroMedia from "../HeroMedia";
import RollLabel from "../RollLabel";
import SplitWords from "../SplitWords";

const SLIDES = [
  {
    video: "/site/videos/metal-fabrication.mp4",
    poster: "/site/images/metal-fabrication.jpg",
    objectPosition: "60% 50%",
  },
];

export default function BlitzHero() {
  return (
    <section className="bz-hero">
      <div className="bz-hero-media" aria-hidden="true">
        <HeroMedia slides={SLIDES} />
      </div>
      <div className="bz-hero-overlay" aria-hidden="true" />
      <div className="b-wrap bz-hero-content">
        <p className="bz-hero-eyebrow">
          <TranslatedText>
            {"An on-site program for manufacturers and distributors"}
          </TranslatedText>
        </p>
        <h1 className="bz-hero-title">
          <SplitWords text="Aerium Accelerate" />
        </h1>
        <p className="bz-hero-sub">
          <TranslatedText>
            {"Reimagine what’s possible with your data in just"}
          </TranslatedText>{" "}
          <span className="whitespace-nowrap">
            <TranslatedText>{"3 to 5 days"}</TranslatedText>
          </span>
        </p>
        <a href="#book" className="b-btn b-btn-white">
          <RollLabel>Book a scoping call</RollLabel>
        </a>
      </div>
    </section>
  );
}
