"use client";

import { useLanguage } from "@/lib/i18n/language";
import { useState } from "react";
import MeetingRequest from "./MeetingRequest";
import { meetingLocation } from "./meeting-time";
import { ArrowIcon, ExternalIcon, SiteLink } from "../components/site/sections";
import type { CalendarEvent as Event } from "./calendar";
import styles from "./calendar.module.css";

function dates(e: Event, fr: boolean, year = true) {
  return new Intl.DateTimeFormat(fr ? "fr-CA" : "en-US", {
    month: year ? "long" : "short",
    day: "numeric",
    year: year ? "numeric" : undefined,
    timeZone: "UTC",
  })
    .formatRange(new Date(e.start), new Date(e.end))
    .replace(/\s*–\s*/g, "–")
    .replace(/\s+/g, " ");
}
function time(value: string, fr: boolean) {
  return new Intl.DateTimeFormat(fr ? "fr-CA" : "en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  })
    .format(new Date(value + "Z"))
    .replace(/\s+/g, " ");
}

function Pin() {
  return (
    <svg
      width="16"
      height="16"
      aria-hidden
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M16.5 8.4c0 4.2-6.5 9.9-6.5 9.9S3.5 12.6 3.5 8.4a6.5 6.5 0 1 1 13 0Z" />
      <circle cx="10" cy="8.2" r="2.1" />
    </svg>
  );
}

function Roles({ event: e, past = false }: { event: Event; past?: boolean }) {
  const { t } = useLanguage();
  const labels = past
    ? {
        Attending: t("Attended"),
        Presenting: t("Spoke"),
        Sponsoring: t("Sponsored"),
        Exhibiting: t("Exhibited"),
        Hosting: t("Hosted"),
      }
    : {
        Attending: t("Attending"),
        Presenting: t("Speaking"),
        Sponsoring: [t("Sponsoring"), e.tier].filter(Boolean).join(" · "),
        Exhibiting: t("Exhibiting"),
        Hosting: t("Event host"),
      };
  return (
    <span className={styles.roles}>
      {e.roles.map((r) => (
        <span key={r} data-active={r !== "Attending"}>
          {labels[r]}
        </span>
      ))}
    </span>
  );
}

function Actions({ event: e, featured }: { event: Event; featured: boolean }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  return (
    <div className={styles.actions}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label={t("Meet us there") + " · " + e.name}
        className={featured ? "b-btn b-btn-white" : styles.meet}
      >
        {t("Meet us there")}
        <ArrowIcon size={16} />
      </button>
      {open && <MeetingRequest event={e} close={() => setOpen(false)} />}
      {e.website && (
        <SiteLink href={e.website} aria-label={t("Event details") + " · " + e.name} className={styles.more}>
          {t("Event details")}
          <ExternalIcon />
        </SiteLink>
      )}
    </div>
  );
}

function Program({ event: e }: { event: Event }) {
  const { t, language } = useLanguage();
  return (
    <>
      {e.roles.includes("Exhibiting") && (e.booth || e.hall || e.floorPlan) && (
        <div className={styles.program}>
          <strong>{[e.booth && t("Booth " + e.booth), e.hall].filter(Boolean).join(" · ")}</strong>
          {e.floorPlan && (
            <SiteLink href={e.floorPlan}>
              {t("Floor plan")}
              <ExternalIcon />
            </SiteLink>
          )}
        </div>
      )}
      {e.roles.includes("Presenting") &&
        e.sessions?.map((s, i) => (
          <div className={styles.program} key={i}>
            <strong>
              {s.url ? (
                <SiteLink href={s.url}>
                  {s.title || t("Session with Aerium")}
                  <ExternalIcon />
                </SiteLink>
              ) : (
                s.title || t("Session with Aerium")
              )}
            </strong>
            <span>
              {[s.speaker, s.start && time(s.start, language === "fr"), s.room].filter(Boolean).join(" · ")}
            </span>
          </div>
        ))}
    </>
  );
}

export default function CalendarView({ upcoming, past }: { upcoming: Event[]; past: Event[] }) {
  const { language, t } = useLanguage();
  const fr = language === "fr";
  const [next, ...rest] = upcoming;
  function description(e: Event, featured = false) {
    const custom = fr ? e.customFr : e.custom;
    if (!custom && e.roles.length === 1) {
      const role = e.roles[0];
      if (role === "Sponsoring" || (role === "Attending" && !featured)) return null;
    }
    const copy = fr ? e.descriptionFr : e.description;
    return copy ? <p>{copy}</p> : null;
  }
  const location = (e: Event) => meetingLocation(e.location, fr);
  const key = (e: Event) => e.start + e.name;
  return (
    <section className={`b-section b-stone ${styles.calendar}`} id="events">
      <div className="b-wrap">
        <div className={styles.heading}>
          <div>
            <div className="b-eyebrow">{t("Events")}</div>
            <h2 className="b-h2">{t("Meet us on the road")}</h2>
          </div>
          {!!past.length && (
            <a href="#past-events">
              {t("Past events")} <ArrowIcon size={16} />
            </a>
          )}
        </div>
        {next ? (
          <article className={styles.feature}>
            <div className={styles.featureCopy}>
              <div className={styles.featureHeading}>
                <div className={styles.label}>{t("Next event")}</div>
                <Roles event={next} />
              </div>
              <h3>{next.name}</h3>
              <div className={styles.metadata}>
                <span>{dates(next, fr)}</span>
                {next.location && (
                  <span>
                    <Pin />
                    {location(next)}
                  </span>
                )}
              </div>
              {description(next, true)}
              <Program event={next} />
              <Actions event={next} featured />
            </div>
          </article>
        ) : (
          <p className="b-body-copy">{t("Our next events will appear here once confirmed.")}</p>
        )}
        {!!rest.length && (
          <div className={styles.upcoming}>
            {rest.map((e) => (
              <article key={key(e)} className={styles.row}>
                <div className={styles.date}>
                  <span>{dates(e, fr, e.start.slice(0, 4) !== e.end.slice(0, 4))}</span>
                  {e.start.slice(0, 4) === e.end.slice(0, 4) && <small>{e.start.slice(0, 4)}</small>}
                </div>
                <div className={styles.main}>
                  <div className={styles.metadata}>
                    {e.location && (
                      <span>
                        <Pin />
                        {location(e)}
                      </span>
                    )}
                    <Roles event={e} />
                  </div>
                  <h3>{e.name}</h3>
                  {description(e)}
                  <Program event={e} />
                </div>
                <Actions event={e} featured={false} />
              </article>
            ))}
          </div>
        )}
        {!!past.length && (
          <section className={styles.past} id="past-events">
            <h2>{t("Past events")}</h2>
            {past.map((e) => (
              <article key={key(e)}>
                <span>{dates(e, fr)}</span>
                <h3>{e.name}</h3>
                <span>{location(e)}</span>
                <Roles event={e} past />
              </article>
            ))}
          </section>
        )}
      </div>
    </section>
  );
}
