import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Caveat, Hanken_Grotesk, Newsreader } from "next/font/google";
import { SiteFooter } from "@/components/site/site-footer";
import { profile } from "@/content/profile";
import { siteDescription, siteUrl } from "@/lib/page-metadata";
import { cn } from "@/lib/utils";
import "./globals.css";
import "./lakeside.css";

// Every route on this site must be fully static.
export const ensureStatic = "navigation";

const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" });
const hand = Caveat({ subsets: ["latin"], weight: "500", variable: "--font-hand" });
const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: "400",
  variable: "--font-newsreader",
});

// Defaults for every route. Each page sets its own description, canonical link and Open Graph
// (with og:url) through pageMetadata (lib/page-metadata.ts); the 404 page keeps these and has
// no canonical. The link-preview image is app/opengraph-image.tsx.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} (${profile.legalName}) · Software & Finance`,
    template: `%s · ${profile.name}`,
  },
  description: siteDescription,
  openGraph: {
    title: profile.name,
    description: siteDescription,
    type: "website",
  },
  // Next copies the title, description and image from Open Graph.
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#fbf8ef",
  colorScheme: "light",
};

// With JS off: hide controls that only work with JS, show the no-JS menu on
// small screens, and turn screen-reader text fallbacks into visible content.
const noJsCss = `.js-only{display:none!important}@media (width < 48rem){.nojs-menu{display:block!important}}.nojs-visible{position:static!important;width:auto!important;height:auto!important;clip:auto!important;clip-path:none!important;overflow:visible!important;white-space:normal!important;margin:0!important}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={cn(sans.variable, serif.variable, hand.variable, "antialiased")}
    >
      <head>
        <noscript>
          <style>{noJsCss}</style>
        </noscript>
      </head>
      <body id="top">
        <a
          href="#main"
          className="sr-only rounded-(--control-radius) border border-frame-border bg-frame px-4 py-2 text-sm font-medium text-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
        >
          Skip to content
        </a>
        {/* Each page renders the header (it knows its section) and <main id="main">. */}
        {children}
        <SiteFooter />
        {process.env.VERCEL_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
