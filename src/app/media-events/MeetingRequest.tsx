"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { useLanguage } from "@/lib/i18n/language";
import { ArrowIcon } from "../components/site/sections";
import type { CalendarEvent } from "./calendar";
import { meetingDays, validTime, meetingLocation } from "./meeting-time";
import styles from "./meeting.module.css";

export default function MeetingRequest({ event, close }: { event: CalendarEvent; close: () => void }) {
  const { language, t } = useLanguage();
  const locale = language === "fr" ? "fr-CA" : "en-US";
  const location = meetingLocation(event.location, language === "fr");
  const dialog = useRef<HTMLDialogElement>(null);
  const [days] = useState(() => meetingDays(event));
  const [date, setDate] = useState(days[0] ?? "");
  const [time, setTime] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const day = (value: string) =>
    new Intl.DateTimeFormat(locale, {
      weekday: "short",
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    }).format(new Date(value));
  const zone = date
    ? new Intl.DateTimeFormat(locale, { timeZone: event.zone, timeZoneName: "long" })
        .formatToParts(new Date(date + "T12:00:00Z"))
        .find((p) => p.type === "timeZoneName")?.value
    : "";
  useEffect(() => {
    const d = dialog.current!;
    const prior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    d.showModal();
    return () => {
      d.close();
      document.body.style.overflow = prior;
    };
  }, []);
  useEffect(() => {
    if (sent) dialog.current?.querySelector("h2")?.focus();
  }, [sent]);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    setError("");
    const start = date + "T" + time;
    if (!validTime(event, start)) {
      setError(t("Choose a future time during the conference."));
      return;
    }
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    setPending(true);
    try {
      const result = await fetch("/api/conference-meetings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, eventKey: event.eventKey, start, zone: event.zone, language }),
        signal: AbortSignal.timeout(15000),
      });
      if (result.status === 202 && (await result.json()).received === true) {
        setSent(true);
        return;
      }
      if (result.status === 409)
        setError(
          t("This time is no longer available. Refresh the page to check the latest conference dates."),
        );
      else if (result.status === 400) setError(t("Check your contact information and meeting time."));
      else if (result.status === 429) setError(t("Please wait a minute before trying again."));
      else throw new Error();
    } catch {
      setError(t("We couldn’t save your request. Please try again."));
    } finally {
      setPending(false);
    }
  }

  return createPortal(
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-labelledby="request-heading"
      onCancel={(e) => {
        e.preventDefault();
        if (!pending) close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget && !pending) close();
      }}
    >
      <div className={styles.panel}>
        <button
          type="button"
          className={styles.close}
          disabled={pending}
          onClick={close}
          aria-label={t("Close")}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M3 3L15 15M3 15L15 3" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
        <div className={styles.eyebrow}>{event.name}</div>
        <h2 id="request-heading" tabIndex={-1}>
          {sent ? t("Request received") : t("Meet us there")}
        </h2>
        {sent ? (
          <div className={styles.success} role="status">
            <strong>
              {day(date)} ·{" "}
              {new Intl.DateTimeFormat(locale, {
                hour: "numeric",
                minute: "2-digit",
                timeZone: "UTC",
              }).format(new Date(date + "T" + time + "Z"))}
            </strong>
            <span>{[location, zone].filter(Boolean).join(" · ")}</span>
            <p>{t("We’ll email you to confirm a time and meeting place. Your meeting isn’t booked yet.")}</p>
            <button type="button" className="b-btn b-btn-burgundy" onClick={close}>
              {t("Done")}
            </button>
          </div>
        ) : days.length === 0 ? (
          <p>{t("This conference has ended.")}</p>
        ) : (
          <form className={styles.form} onSubmit={submit}>
            <fieldset disabled={pending} className={styles.fields}>
              <p>{t("Choose a time to meet in person. Our team will confirm by email.")}</p>
              <div className={styles.when}>
                <label>
                  {t("Preferred day")}
                  <select
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      setError("");
                    }}
                    required
                  >
                    {days.map((d) => (
                      <option key={d} value={d}>
                        {day(d)}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  {t("Preferred time")}
                  <input
                    type="time"
                    value={time}
                    required
                    onChange={(e) => {
                      setTime(e.target.value);
                      setError("");
                    }}
                  />
                </label>
                <small>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                    stroke="currentColor"
                    fill="none"
                  >
                    <circle cx="8" cy="8" r="6.5" />
                    <path d="M8 4v4l3 1.5" />
                  </svg>
                  {[location, zone].filter(Boolean).join(" · ")}
                </small>
              </div>
              <div className={styles.pair}>
                <label>
                  {t("Full name")}
                  <input name="name" autoComplete="name" maxLength={100} required pattern=".*\S.*" />
                </label>
                <label>
                  {t("Work email")}
                  <input type="email" name="email" autoComplete="email" maxLength={254} required />
                </label>
              </div>
              <label>
                {t("Company")}
                <input name="company" autoComplete="organization" maxLength={100} required pattern=".*\S.*" />
              </label>
              <label>
                {t("What would you like to discuss? (optional)")}
                <textarea name="note" maxLength={500} rows={2} />
              </label>
              <input hidden aria-hidden="true" tabIndex={-1} name="website" autoComplete="off" />
              {error && (
                <div role="alert" className={styles.error}>
                  {error}
                </div>
              )}
              <button type="submit" className="b-btn b-btn-burgundy" disabled={pending}>
                {pending ? t("Sending…") : t("Request a meeting")}
                <ArrowIcon size={16} />
              </button>
            </fieldset>
          </form>
        )}
      </div>
    </dialog>,
    document.body,
  );
}
