// Facts for the work cards, each tagged with its source.
//   [M] = content/master-resume.txt (master of 2026-12-25: section › entry, bullet n)
//   [N] = Nate's own wording or decision, relayed by the lead
// Do not add a number, date, tool or outcome here without a source tag.

/** A duration as the resume states it. Seconds are only used to draw bars. */
export type Duration =
  /** A single value, e.g. "~5 minutes". */
  | { kind: "point"; seconds: number; label: string }
  /** A stated range, e.g. "3–5 minutes". Drawn as a range, never as one number. */
  | { kind: "range"; minSeconds: number; maxSeconds: number; label: string }
  /** An upper bound, e.g. "under 15 seconds". Drawn at the bound. */
  | { kind: "upTo"; seconds: number; label: string }
  /** The step no longer exists: a marker at zero with the label, never a bar or a track. */
  | { kind: "removed"; label: string };

export type TimeRow = {
  key: string;
  task: string;
  before: Duration;
  after: Duration;
};

/** The five work entries; each has a page at /work/<slug>. */
export type WorkSlug = "alphaeon" | "codeforgood" | "orin" | "chewy" | "business-software";

/** What every work card shows above its visual. */
export type WorkMeta = {
  slug: WorkSlug;
  href: string;
  title: string;
  role: string;
  dates: string;
  summary: string;
  /** A visible TODO beside the dates, while a fact waits for Nate's update. */
  todo?: string;
};

// ---------------------------------------------------------------------------
// Alphaeon Credit
// ---------------------------------------------------------------------------
const alphaeonTime: readonly TimeRow[] = [
  {
    // [M] Alphaeon Credit, bullet 2
    key: "fraud",
    task: "Fraud review request",
    before: { kind: "point", seconds: 300, label: "~5 min" },
    after: { kind: "upTo", seconds: 15, label: "under 15 sec" },
  },
  {
    // [M] Alphaeon Credit, bullet 1
    key: "automation",
    task: "Manual test step",
    before: { kind: "range", minSeconds: 180, maxSeconds: 300, label: "3–5 min" },
    after: { kind: "removed", label: "Automated" },
  },
];

export const alphaeon = {
  slug: "alphaeon",
  href: "/work/alphaeon",
  title: "Alphaeon Credit", // [M] Experience › Alphaeon Credit
  role: "Software Engineer Intern", // [M] Experience › Alphaeon Credit
  dates: "May – Aug 2026", // [M] Experience › Alphaeon Credit: "May 2026 – Aug 2026"
  // [M] Alphaeon Credit, bullets 1–4
  summary:
    "I automated a manual testing step and built a self-service tool that cut fraud review time from about five minutes to under 15 seconds.",
  time: alphaeonTime,
  // [M] Alphaeon Credit, bullets 2 and 4
  speedup: "20×+",
  speedupLabel: "faster fraud reviews, from ~5 min to under 15 sec",
  ticketCount: "30+",
  ticketLabel: "tickets across four repositories",
  testGrowth: "67%", // [M] Alphaeon Credit, bullet 3
  stacks: ["Ruby on Rails", "React", "Playwright"],
} as const satisfies WorkMeta & Record<string, unknown>;

// ---------------------------------------------------------------------------
// CodeForGood
// ---------------------------------------------------------------------------
export const codeforgood = {
  slug: "codeforgood",
  href: "/work/codeforgood",
  title: "CodeForGood", // [M] Leadership & Activities › CodeForGood
  role: "President", // [M] Leadership & Activities › CodeForGood
  dates: "Jan 2026 – Present", // [M] Leadership & Activities › CodeForGood
  // [M] CodeForGood, timeline and bullets 1–3
  summary:
    "I revived a dormant student organization and secured nine partner projects for the Fall 2026 relaunch.",
  funnel: [
    // [M] CodeForGood, bullet 1
    { key: "signups", value: 120, display: "120+", label: "interest signups" },
    { key: "members", value: 67, display: "67", label: "members in Fall 2026" },
    // [M] CodeForGood, bullet 3
    { key: "teams", value: 9, display: "9", label: "client project teams" },
  ],
  // [M] CodeForGood, bullet 2
  partners: ["Clean Lake Alliance", "100state", "WiscNet", "Animal Advocacy", "Food For Thought"],
} as const satisfies WorkMeta & Record<string, unknown>;

// ---------------------------------------------------------------------------
// Orin
// ---------------------------------------------------------------------------
export const orin = {
  slug: "orin",
  href: "/work/orin",
  title: "Orin", // [M] Projects › Orin
  role: "Founder & Full-Stack Developer", // [M] Projects › Orin
  dates: "May 2026 – Present", // [M] Projects › Orin
  // [M] Orin, bullets 1–4
  summary:
    "I built Orin to turn SEC filings into financial metrics, a rules-based health score and plain-English explanations.",
  site: "readorin.com", // [M] Projects › Orin
  // [N] public/orin/results.png: a historical readorin.com example.
  caption: "Historical example · Apple’s fiscal 2026 Form 10-K",
  // Describes what the screenshot shows (Orin's output for Apple, not Nate's figures).
  alt: "Archived Orin result for Apple's fiscal 2026 10-K: a business health score of 8 out of 10, revenue, growth and earnings per share, a “What most people miss” section and a revenue trend chart.",
} as const satisfies WorkMeta & Record<string, unknown>;

// ---------------------------------------------------------------------------
// Chewy equity research. A student club pitch, not investment advice.
// ---------------------------------------------------------------------------
export const chewy = {
  slug: "chewy",
  href: "/work/chewy",
  title: "Chewy equity research", // [N]
  role: "Capital Management Club", // [M] Leadership & Activities › Capital Management Club
  dates: "April 2026", // [N] from the pitch deck's cover slide
  // [M] Capital Management Club, bullets 1–2
  summary:
    "In April 2026, I pitched Chewy to 100+ club members using discounted cash flow and comparable-company valuations.",
  // [M] Capital Management Club, bullet 1
  rating: "April 2026 thesis · Buy",
  ticker: "NYSE: CHWY",
  priceTarget: { value: 34.92, label: "$34.92" },
  sharePrice: { value: 26.87, label: "$26.87" },
  upside: "~30%",
  // [M] Capital Management Club, bullet 2
  assumptions: [
    { key: "autoship", title: "Autoship-driven recurring revenue" },
    { key: "margins", title: "Margin expansion" },
    { key: "pet-spending", title: "Long-term growth in pet spending" },
  ],
  // [M] Capital Management Club, bullet 2
  assumptionsNote: "Defended when pitching the thesis to 100+ club members.",
  disclaimer: "April 2026 student pitch. This historical thesis is not a current recommendation.", // [N]
} as const satisfies WorkMeta & Record<string, unknown>;

// ---------------------------------------------------------------------------
// Business-Software
// ---------------------------------------------------------------------------
const businessSoftwareTime: readonly TimeRow[] = [
  {
    // [M] Experience › Business-Software, bullet 1
    key: "admin",
    task: "Vendor administration",
    before: { kind: "point", seconds: 600, label: "10 min" },
    after: { kind: "point", seconds: 60, label: "1 min" },
  },
];

export const businessSoftware = {
  slug: "business-software",
  href: "/work/business-software",
  title: "Business-Software", // [M] Experience › Business-Software
  role: "Software Engineer Intern", // [M] Experience › Business-Software
  dates: "May – Sep 2025", // [M] Experience › Business-Software: "May 2025 – Sep 2025"
  // [M] Business-Software, bullet 1
  summary: "I built a React and Laravel dashboard that cut a routine admin task from ten minutes to one.",
  time: businessSoftwareTime,
  // [M] Business-Software, bullet 1
  speedup: "10x",
  speedupLabel: "faster: 10 min to 1 min",
  // [M] Business-Software, bullet 2
  platformLabel: "The platform",
  platform: [
    { key: "downloads", display: "1M+", label: "downloads" },
    { key: "vendors-buyers", display: "1,000+", label: "vendors and buyers" },
  ],
  platformNote: "Marketplace totals",
} as const satisfies WorkMeta & Record<string, unknown>;

/** The work, in the order the home page shows it (and the ⌘K menu lists it). */
export const workOrder: readonly WorkMeta[] = [alphaeon, codeforgood, orin, businessSoftware, chewy];
