"use client";

import { useBookingCalendar } from "./useBookingCalendar";
import Cal from "@calcom/embed-react";
import { CAL_LINK } from "./routes";

const NAMESPACE = "15-minute-demo";

export default function CalEmbed() {
  useBookingCalendar(NAMESPACE, "demo_booking");

  return (
    <Cal
      namespace={NAMESPACE}
      calLink={CAL_LINK}
      style={{ width: "100%" }}
      config={{ layout: "month_view", theme: "light" }}
    />
  );
}
