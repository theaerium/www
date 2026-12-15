"use client";

import { TranslatedText } from "@/lib/i18n/translated-text";
import { useLanguage } from "@/lib/i18n/language";
import {
  ACCELERATE_FIELD_LIMITS,
  ACCELERATE_TIMEFRAMES,
} from "@/lib/accelerate-intake";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { getCalApi } from "@calcom/embed-react";
import { CAL_LINK } from "../routes";

const NAMESPACE = "blitz-scoping";
const BURGUNDY = "#6B0F1A";

export default function BlitzBooking() {
  const { t: localize } = useLanguage();
  const [companyError, setCompanyError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [calendarError, setCalendarError] = useState(false);
  const lastSubmission = useRef<{ answers: string; id: string; saved: boolean } | null>(null);

  useEffect(() => {
    getCalApi({ namespace: NAMESPACE }).then((cal) => {
      cal("ui", {
        theme: "light",
        cssVarsPerTheme: {
          light: { "cal-brand": BURGUNDY },
          dark: { "cal-brand": BURGUNDY },
        },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    }).catch(() => {
      // If preload fails, submitting the form can still save the answers.
    });
  }, []);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const answers = {
      company: value("company"),
      site: value("site"),
      workflow: value("workflow"),
      when: value("when"),
    };
    const { company, site, workflow, when } = answers;
    if (!company) {
      setCompanyError(true);
      event.currentTarget
        .querySelector<HTMLInputElement>("#bz-company")
        ?.focus();
      return;
    }

    setSubmitting(true);
    setSaveError(false);
    setCalendarError(false);
    const serializedAnswers = JSON.stringify(answers);
    if (lastSubmission.current?.answers !== serializedAnswers) {
      lastSubmission.current = {
        answers: serializedAnswers,
        id: crypto.randomUUID(),
        saved: false,
      };
    }
    const submission = lastSubmission.current;

    const notes = [
      "Aerium Accelerate scoping call",
      `Company: ${company}`,
      site && `Site: ${site}`,
      workflow && `Workflow: ${workflow}`,
      when && `Preferred timing: ${when}`,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      if (!submission.saved) {
        const response = await fetch("/api/accelerate/submissions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...answers, submissionId: submission.id }),
          signal: AbortSignal.timeout(12_000),
        });
        submission.saved = response.ok;
        setSaveError(!submission.saved);
      }
    } catch {
      setSaveError(true);
    }

    try {
      const cal = await getCalApi({ namespace: NAMESPACE });
      cal("modal", {
        calLink: CAL_LINK,
        config: { layout: "month_view", notes },
      });
    } catch {
      setCalendarError(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bz-book" id="book">
      <div className="bz-book-inner" data-reveal="stagger">
        <h2 className="b-h2">
          <TranslatedText>{"Learn how Accelerate works"}</TranslatedText>
        </h2>
        <form className="bz-form" onSubmit={onSubmit} aria-busy={submitting} noValidate>
          <div className="bz-form-row">
            <label className="bz-field">
              <span>
                <TranslatedText>{"Company"}</TranslatedText>
              </span>
              <input
                id="bz-company"
                name="company"
                maxLength={ACCELERATE_FIELD_LIMITS.company}
                autoComplete="organization"
                aria-invalid={companyError}
                aria-describedby={companyError ? "bz-company-error" : undefined}
                onInput={() => setCompanyError(false)}
              />
              {companyError && (
                <span id="bz-company-error" className="bz-field-error">
                  <TranslatedText>
                    {"Add your company so we know who to call."}
                  </TranslatedText>
                </span>
              )}
            </label>
            <label className="bz-field">
              <span>
                <TranslatedText>{"Site location"}</TranslatedText>{" "}
                <em>
                  <TranslatedText>{"(optional)"}</TranslatedText>
                </em>
              </span>
              <input
                name="site"
                maxLength={ACCELERATE_FIELD_LIMITS.site}
                placeholder={localize("City or region")}
                autoComplete="address-level2"
              />
            </label>
          </div>
          <label className="bz-field">
            <span>
              <TranslatedText>
                {"What workflow should we tackle?"}
              </TranslatedText>
            </span>
            <textarea
              name="workflow"
              rows={3}
              maxLength={ACCELERATE_FIELD_LIMITS.workflow}
              placeholder={localize(
                "For example, getting new RFQs to a first estimate faster.",
              )}
            />
          </label>
          <label className="bz-field">
            <span>
              <TranslatedText>
                {"When would you like to run Accelerate?"}
              </TranslatedText>
            </span>
            <select name="when" defaultValue="">
              <option value="">
                <TranslatedText>{"Select a timeframe"}</TranslatedText>
              </option>
              {ACCELERATE_TIMEFRAMES.map((t) => (
                <option key={t} value={t}>
                  {localize(t)}
                </option>
              ))}
            </select>
          </label>
          <div>
            <button type="submit" className="b-btn b-btn-burgundy" disabled={submitting}>
              {submitting ? localize("Opening the scheduler…") : localize("Book a scoping call")}
            </button>
          </div>
          {saveError && (
            <p className="bz-field-error" role="status">
              <TranslatedText>{"We couldn’t save your details here. You can still book a call."}</TranslatedText>
            </p>
          )}
          {calendarError && (
            <p className="bz-field-error" role="status">
              <TranslatedText>{"The scheduler couldn’t open. Please try again."}</TranslatedText>
            </p>
          )}
          <p>
            <TranslatedText>{"Aerium saves these details when you continue to scheduling."}</TranslatedText>
          </p>
        </form>
      </div>
    </section>
  );
}
