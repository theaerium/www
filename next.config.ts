import type { NextConfig } from "next";

import { researchOrigin } from "./src/lib/research";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        // Vercel otherwise adds a trailing slash for an empty catch-all,
        // exposing the upstream path in Next's trailing-slash redirect.
        source: "/research",
        destination: `${researchOrigin}/zone/research`,
      },
      {
        source: "/research/:path+",
        destination: `${researchOrigin}/zone/research/:path+`,
      },
    ];
  },
  async redirects() {
    return [
      { source: "/company", destination: "/about", permanent: true },
      { source: "/company/careers", destination: "/careers", permanent: true },
      // Aerium Blitz was renamed Aerium Accelerate; keep links to the old page working.
      // Temporary while the name settles, so browsers don't cache it for good.
      {
        source: "/blitz",
        destination: "/accelerate",
        permanent: false,
      },
      // The demo booking page moved; keep old links from emails and print working.
      {
        source: "/demo",
        destination: "/book-a-demo",
        permanent: true,
      },
      {
        source: "/condition-and-eligibility-guidelines",
        destination: "/legal/condition-eligibility",
        permanent: true,
      },
      {
        source: "/anti-money-laundering",
        destination: "/legal/anti-money-laundering",
        permanent: true,
      },
      {
        source: "/photo-guidelines",
        destination: "/legal/photo-guidelines",
        permanent: true,
      },
      // The privacy policy lives at the root; send the old legal path and /privacy there.
      {
        source: "/legal/privacy-policy",
        destination: "/privacy-policy",
        permanent: true,
      },
      {
        source: "/privacy",
        destination: "/privacy-policy",
        permanent: true,
      },
      {
        source: "/terms-of-service",
        destination: "/legal/terms-of-service",
        permanent: true,
      },
      // Also redirect existing root-level pages to legal section
      {
        source: "/condition-eligibility",
        destination: "/legal/condition-eligibility",
        permanent: true,
      },
      // The seed round announcement moved to the markdown news template; keep the published link working.
      {
        source: "/media-events/aerium-raises-2-5-million",
        destination: "/news/aerium-raises-seed-round",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
