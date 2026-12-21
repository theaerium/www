// A separate Railway deployment owns everything below /research.
// /zone distinguishes proxy requests from direct links on the old host.
export const researchOrigin =
  process.env.RESEARCH_ORIGIN ??
  (process.env.NODE_ENV === "development"
    ? "http://localhost:3001"
    : "https://research.aeriumhq.com");
