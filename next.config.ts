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
      { source: "/implementation-and-pricing", destination: "/implementation", permanent: true },
      { source: "/industries/design-to-manufacture", destination: "/industries/custom-contract-manufacturing", permanent: true },
      // Keep saved industry links pointed at the corresponding workflow tab.
      { source: "/industries/transformer-manufacturers", destination: "/industries/power-and-electrical#transformers", permanent: true },
      { source: "/industries/switchgear-manufacturers", destination: "/industries/power-and-electrical#switchgear", permanent: true },
      { source: "/industries/electric-motor-manufacturers", destination: "/industries/power-and-electrical#motors", permanent: true },
      { source: "/industries/control-panel-manufacturers", destination: "/industries/power-and-electrical#panels", permanent: true },
      { source: "/industries/custom-electrical-assemblies", destination: "/industries/power-and-electrical#assemblies", permanent: true },
      { source: "/industries/metal-fabrication", destination: "/industries/custom-contract-manufacturing#fabrication", permanent: true },
      { source: "/industries/precision-machining", destination: "/industries/custom-contract-manufacturing#machining", permanent: true },
      { source: "/industries/custom-machinery", destination: "/industries/custom-contract-manufacturing#machinery", permanent: true },
      { source: "/industries/other-electrical-products", destination: "/industries/power-and-electrical#assemblies", permanent: true },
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
      // These sections now live on the homepage. The retired solution pages
      // and calculator have no equivalent, so their URLs return a real 404.
      { source: "/platform", destination: "/#platform", permanent: true },
      { source: "/security/data-protection", destination: "/#security", permanent: true },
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
