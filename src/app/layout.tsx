import type { Metadata } from "next";
import {
  DM_Sans,
  JetBrains_Mono,
  Instrument_Serif,
  Archivo,
  IBM_Plex_Mono,
  Inter,
  Newsreader,
} from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import AnalyticsChoice from "./components/AnalyticsChoice";
import { LanguageProvider } from "@/lib/i18n/language";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

// Marketing site typography (see design handoff): Archivo for headings/UI/body,
// IBM Plex Mono for numeric/mono readouts.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

// Burgundy redesign typography: Newsreader for display, Inter for UI/body.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aeriumhq.com"),
  alternates: { canonical: "./" },
  title: "Aerium | Industrial AI Workforce",
  description:
    "AI purpose-built for industrial manufacturers and distributors. An always-on workforce across supply chain, operations, commercial, and back office, deployed in your environment.",
  keywords: [
    "procurement",
    "supply chain",
    "savings",
    "buying",
    "manufacturing",
    "items",
  ],
  authors: [{ name: "Aerium" }],
  openGraph: {
    title: "Aerium | Industrial AI Workforce",
    description:
      "AI purpose-built for industrial manufacturers and distributors. An always-on workforce across supply chain, operations, commercial, and back office, deployed in your environment.",
    url: "./",
    siteName: "Aerium",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Aerium | Industrial AI Workforce",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aerium | Industrial AI Workforce",
    description:
      "AI purpose-built for industrial manufacturers and distributors. An always-on workforce across supply chain, operations, commercial, and back office, deployed in your environment.",
    images: ["/og-image.png"],
    creator: "@aerium",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-US" suppressHydrationWarning>
      <head>
        {/* Additional meta tags for better link previews */}
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta
          name="twitter:image:alt"
          content="Aerium - Industrial AI Workforce"
        />
      </head>
      <body
        className={`${dmSans.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable} ${archivo.variable} ${ibmPlexMono.variable} ${inter.variable} ${newsreader.variable} antialiased`}
        style={{
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        <LanguageProvider>
          {children}
          <AnalyticsChoice />
        </LanguageProvider>
        <Analytics />
        <Script
          id="apollo-tracking"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              function initApollo(){var n=Math.random().toString(36).substring(7),o=document.createElement("script");
              o.src="https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache="+n,o.async=!0,o.defer=!0,
              o.onload=function(){window.trackingFunctions.onLoad({appId:"6973ca960cffae0011ed5b56"})},
              document.head.appendChild(o)}initApollo();
            `,
          }}
        />
      </body>
    </html>
  );
}
