import { LocalizedElement } from "@/lib/i18n/localized-element";

import { TranslatedText } from "@/lib/i18n/translated-text";
import { FormattedDate } from "@/lib/i18n/formatted-text";
import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "../components/site/SiteShell";
import { ArrowLink, GrainHeader, PressSection, SectionIntro } from "../components/site/sections";
import { articlePath, getArticles, type Article } from "@/utils/content";

export const metadata: Metadata = {
  title: "Media & Events | Aerium",
  description: "Company news and where to find the Aerium team on the road in 2026.",
};

// Soonest first. `tags` render as pills; "Speaking" gets the burgundy accent.
const EVENTS = [
  {
    dates: "Nov 11–13",
    year: "2026",
    title: "SOCMA Summit",
    tags: ["Booth"],
    org: "Society of Chemical Manufacturers and Affiliates",
    body: "See the Aerium workforce live on specialty chemicals workflows.",
    href: "https://www.socma.org/forms/meeting/Microsite/2026_socma_summit,0",
  },
  {
    dates: "Nov 17–18",
    year: "2026",
    title: "CME National Manufacturing Conference",
    tags: ["Speaking", "Booth"],
    org: "Canadian Manufacturers and Exporters",
    body: "We are speaking on the panel “AI and Advanced Technologies: Driving the Next Era of Manufacturing” and exhibiting on the show floor.",
    href: "https://cme-mec.ca/connection/2026-national-manufacturing-conference/",
  },
];

function NewsMeta({ article }: { article: Article }) {
  return (
    <div className="b-news-meta">
      <span className="b-tag b-tag-accent"><TranslatedText>{article.category}</TranslatedText></span>
      {article.date && <span><FormattedDate value={article.date} /></span>}
    </div>
  );
}

export default function MediaEventsPage() {
  const [featured, ...earlier] = getArticles();

  return (
    <SiteShell navOverlay>
      <GrainHeader eyebrow="Media and events" title="The latest from Aerium">
        <p className="b-header-sub"><TranslatedText>{"Company news and where to find the Aerium team on the road in 2026."}</TranslatedText></p>
      </GrainHeader>

      {featured && (
        <section className="b-section b-white">
          <div className="b-wrap">
            <SectionIntro eyebrow="Company news" title="News and announcements" />
            <article className="b-news-feature" data-reveal="rise">
              <LocalizedElement><Link href={articlePath(featured.slug)} className="b-news-feature-photo" aria-label={featured.title} style={{ ["--photo" as string]: `url(${featured.image})` }} /></LocalizedElement>
              <div className="b-news-feature-copy">
                <div className="b-news-feature-text">
                  <NewsMeta article={featured} />
                  <h3 className="b-news-feature-title">
                    <Link href={articlePath(featured.slug)}><TranslatedText>{featured.title}</TranslatedText></Link>
                  </h3>
                  <p className="b-body-copy"><TranslatedText>{featured.summary}</TranslatedText></p>
                </div>
                <ArrowLink href={articlePath(featured.slug)}><TranslatedText>{"Read the article"}</TranslatedText></ArrowLink>
              </div>
            </article>
            {earlier.length > 0 && (
              <div className="b-news-list" data-reveal="stagger">
                {earlier.map((article) => (
                  <Link key={article.slug} href={articlePath(article.slug)} className="b-news-row">
                    <NewsMeta article={article} />
                    <span className="b-news-row-title"><TranslatedText>{article.title}</TranslatedText></span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      <section className="b-section b-stone">
        <div className="b-wrap">
          <SectionIntro eyebrow="Events" title="On the calendar" lede="Come see the Aerium workforce live, or catch us on stage." />
          <div className="b-list-card" data-reveal="stagger">
            {EVENTS.map((event) => (
              <div key={event.title} className="b-event">
                <div className="b-event-date">
                  <span><TranslatedText>{event.dates}</TranslatedText></span>
                  <small><TranslatedText>{event.year}</TranslatedText></small>
                </div>
                <div className="b-event-main">
                  <div className="b-role-row-title">
                    <span className="b-event-title"><TranslatedText>{event.title}</TranslatedText></span>
                    {event.tags.map((tag) => (
                      <span key={tag} className={`b-tag ${tag === "Speaking" ? "b-tag-accent" : ""}`}>
                        <TranslatedText>{tag}</TranslatedText>
                      </span>
                    ))}
                  </div>
                  <div className="b-role-row-detail"><TranslatedText>{event.org}</TranslatedText></div>
                  <p className="b-body-copy"><TranslatedText>{event.body}</TranslatedText></p>
                </div>
                <div className="b-event-link">
                  <ArrowLink href={event.href} external><TranslatedText>{"Event details"}</TranslatedText></ArrowLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PressSection />
    </SiteShell>
  );
}
