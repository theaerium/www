type Dates = { start: string; end: string; zone: string };

// Public inputs and Internal meetings both use wall-clock times at the venue.
export function localMinute(zone: string, now = new Date()) {
  const parts = new Intl.DateTimeFormat("sv-SE", {
    timeZone: zone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (name: string) => parts.find((p) => p.type === name)?.value;
  return get("year") + "-" + get("month") + "-" + get("day") + "T" + get("hour") + ":" + get("minute");
}

export function meetingDays(event: Dates, now = new Date()) {
  const today = localMinute(event.zone, now).slice(0, 10);
  const days: string[] = [];
  for (let i = Date.parse(event.start); i <= Date.parse(event.end); i += 86400000) {
    const day = new Date(i).toISOString().slice(0, 10);
    if (day >= today) days.push(day);
  }
  return days;
}

export function validTime(event: Dates, start: string, now = new Date()) {
  const day = start.slice(0, 10);
  if (day < event.start || day > event.end || start <= localMinute(event.zone, now)) return false;
  const wall = Date.parse(start + "Z");
  if (!Number.isFinite(wall)) return false;
  // Compare the local projection before and after a clock change to exclude
  // skipped minutes and ambiguous times.
  const offsets = new Set(
    [-1, 1].map((n) => {
      const sample = wall + n * 86400000;
      return Date.parse(localMinute(event.zone, new Date(sample)) + "Z") - sample;
    }),
  );
  return (
    [...offsets].filter((offset) => localMinute(event.zone, new Date(wall - offset)) === start).length === 1
  );
}

export function meetingLocation(value: string, fr: boolean) {
  return value.replace(/, United States$/, "").replace(/, Florida$/, fr ? ", Floride" : ", Florida");
}
