import { TranslatedText } from "@/lib/i18n/translated-text";
import { FormattedDate } from "@/lib/i18n/formatted-text";
import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "../components/site/SiteShell";
import { ArrowLink, GrainHeader, PressSection, SectionIntro } from "../components/site/sections";
import { articlePath, getArticles, type Article } from "@/utils/content";

import { calendar } from "./calendar";
import CalendarView from "./CalendarView";

export const metadata: Metadata = {
  title: "Media & Events | Aerium",
  description: "Company news and where to meet the Aerium team.",
};

export const revalidate = 60;

function NewsMeta({ article }: { article: Article }) {
  return (
    <div className="b-news-meta">
      <span className="b-tag b-tag-accent"><TranslatedText>{article.category}</TranslatedText></span>
      {article.date && <span><FormattedDate value={article.date} /></span>}
    </div>
  );
}

export default async function MediaEventsPage() {
  const events = await calendar();
  const [featured, ...earlier] = getArticles();

  return (
    <SiteShell navOverlay>
      <GrainHeader eyebrow="Media and events" title="The latest from Aerium" aside={<a className="b-btn b-btn-white" href="#events"><TranslatedText>{"View events"}</TranslatedText> ↓</a>}>
        <p className="b-header-sub"><TranslatedText>{"Company news and where to meet the Aerium team."}</TranslatedText></p>
      </GrainHeader>

      {featured && (
        <section className="b-section b-white">
          <div className="b-wrap">
            <SectionIntro eyebrow="Company news" title="News and announcements" />
            <article className="b-news-feature" data-reveal="rise">
              <Link
                href={articlePath(featured.slug)}
                className="b-news-feature-photo"
                aria-labelledby="featured-news-title"
                style={{ ["--photo" as string]: `url(${featured.image})` }}
              />
              <div className="b-news-feature-copy">
                <div className="b-news-feature-text">
                  <NewsMeta article={featured} />
                  <h3 id="featured-news-title" className="b-news-feature-title">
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

      <CalendarView {...events} />

      <PressSection />
    </SiteShell>
  );
}
