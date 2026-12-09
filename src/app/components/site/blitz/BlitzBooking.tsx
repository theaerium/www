"use client";

import { useEffect, useState, type FormEvent } from "react";
import { getCalApi } from "@calcom/embed-react";
import { CAL_LINK } from "../routes";

const NAMESPACE = "blitz-scoping";
const BURGUNDY = "#6B0F1A";
const TIMEFRAMES = ["This month", "Next month", "Next quarter", "Not sure yet"];

/**
 * Short scoping form. Submitting opens Aerium's existing Cal.com scheduler in a
 * modal with the visitor's answers carried into the booking notes.
 */
export default function BlitzBooking() {
  const [companyError, setCompanyError] = useState(false);

  useEffect(() => {
    (async () => {
      const cal = await getCalApi({ namespace: NAMESPACE });
      cal("ui", {
        theme: "light",
        cssVarsPerTheme: { light: { "cal-brand": BURGUNDY }, dark: { "cal-brand": BURGUNDY } },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, []);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const company = value("company");
    if (!company) {
      setCompanyError(true);
      event.currentTarget.querySelector<HTMLInputElement>("#bz-company")?.focus();
      return;
    }
    const notes = [
      "Aerium Accelerate scoping call",
      `Company: ${company}`,
      value("site") && `Site: ${value("site")}`,
      value("workflow") && `Workflow: ${value("workflow")}`,
      value("when") && `Preferred timing: ${value("when")}`,
    ]
      .filter(Boolean)
      .join("\n");
    const cal = await getCalApi({ namespace: NAMESPACE });
    cal("modal", { calLink: CAL_LINK, config: { layout: "month_view", notes } });
  };

  return (
    <section className="bz-book" id="book">
      <div className="bz-book-inner" data-reveal="stagger">
        <h2 className="b-h2">Learn how Accelerate works</h2>
        <form className="bz-form" onSubmit={onSubmit} noValidate>
          <div className="bz-form-row">
            <label className="bz-field">
              <span>Company</span>
              <input
                id="bz-company"
                name="company"
                autoComplete="organization"
                aria-invalid={companyError}
                aria-describedby={companyError ? "bz-company-error" : undefined}
                onInput={() => setCompanyError(false)}
              />
              {companyError && (
                <span id="bz-company-error" className="bz-field-error">
                  Add your company so we know who to call.
                </span>
              )}
            </label>
            <label className="bz-field">
              <span>
                Site location <em>(optional)</em>
              </span>
              <input name="site" placeholder="City or region" autoComplete="address-level2" />
            </label>
          </div>
          <label className="bz-field">
            <span>What workflow should we tackle?</span>
            <textarea name="workflow" rows={3} placeholder="For example, getting new RFQs to a first estimate faster." />
          </label>
          <label className="bz-field">
            <span>When would you like to run Accelerate?</span>
            <select name="when" defaultValue="">
              <option value="">Select a timeframe</option>
              {TIMEFRAMES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <div>
            <button type="submit" className="b-btn b-btn-burgundy">
              Book a scoping call
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
