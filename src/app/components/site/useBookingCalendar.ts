"use client";

import { useEffect } from "react";
import { getCalApi } from "@calcom/embed-react";
import { trackLead } from "@/lib/site-analytics";

const BURGUNDY = "#6B0F1A";

export function useBookingCalendar(namespace: string, kind: Parameters<typeof trackLead>[0]) {
  useEffect(() => {
    let disposed = false;
    let detach: (() => void) | undefined;
    const seen = new Set<string>();
    getCalApi({ namespace }).then((cal) => {
      if (disposed) return;
      cal("ui", {
        theme: "light",
        cssVarsPerTheme: { light: { "cal-brand": BURGUNDY }, dark: { "cal-brand": BURGUNDY } },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
      // Deduplicate Cal callbacks locally. No booking details go to Analytics.
      function booked(event: CustomEvent<{ data: { uid?: string } }>) {
        const key = event.detail.data.uid ?? namespace;
        if (seen.has(key)) return;
        seen.add(key);
        trackLead(kind);
      }
      const listener = { action: "bookingSuccessfulV2" as const, callback: booked };
      cal("on", listener);
      detach = () => cal("off", listener);
    }).catch(() => {
      // Calendar availability must never depend on analytics.
    });
    return () => { disposed = true; detach?.(); };
  }, [namespace, kind]);
}
