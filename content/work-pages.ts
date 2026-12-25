// Copy for the five /work/<slug> pages, each fact tagged with its source.
//   [M] = content/master-resume.txt (master of 2026-12-25: section › entry, bullet n)
//   [N] = Nate's own wording or decision, relayed by the lead
// Entries summarize the cited sources in public-facing language.
// Titles, summaries and the card visuals' data live in ./work.ts.

import { profile } from "./profile";
import { chewy, type WorkSlug } from "./work";

export type WorkResult = {
  /** The number the line leads with, drawn in the accent color. */
  figure: string;
  /** The rest of the line, read straight after the figure. */
  text: string;
};

export type WorkPage = {
  /** The master's section the entry sits in, shown above the title. */
  section: string;
  /** The title's one italic-serif phrase: a role or an organization, never a claim. */
  italic: string;
  /** The meta line, as the master states it: role · location · dates. */
  meta: { role: string; location: string; dates: string };
  context: readonly string[];
  /** Context set as a notice (with an info icon), e.g. a disclaimer. */
  contextIsNotice?: boolean;
  built: readonly string[];
  results: readonly WorkResult[];
  /** "Methods" where the work is analysis, not software. */
  stackLabel: "Stack" | "Methods";
  stack: readonly string[];
  /** External links shown under the meta line. */
  links?: readonly { href: string; label: string }[];
  /** Added to the card summary in the page's meta description. */
  descriptionNote?: string;
};

export const workPages: Record<WorkSlug, WorkPage> = {
  // -------------------------------------------------------------------------
  // Experience › Alphaeon Credit
  // -------------------------------------------------------------------------
  alphaeon: {
    section: "Experience", // [M] Experience
    italic: "Software Engineer Intern", // [M] Experience › Alphaeon Credit
    // [M] Experience › Alphaeon Credit: "Software Engineer Intern · Newport Beach, CA · May 2026 – Aug 2026"
    meta: { role: "Software Engineer Intern", location: "Newport Beach, CA", dates: "May 2026 – Aug 2026" },
    // [M] Experience › Alphaeon Credit, bullets 1–4 and adoption note
    context: [
      "At Alphaeon Credit, a manual step held up automated tests, and managers had to wait for help with routine fraud reviews. I worked on both bottlenecks during my summer internship.",
      "Alphaeon’s patient-financing platform supported $560M+ in annual credit sales across 12,500+ provider locations.",
    ],
    built: [
      "I automated the step with a Ruby API built in Grape. That saved three to five minutes of manual work.",
      "I built a self-service React tool that let managers handle fraud requests directly. I tested it with Jest and RSpec.",
      "I added 15+ TypeScript tests to the Playwright suite and refactored shared navigation helpers to make the tests easier to maintain.",
    ],
    results: [
      { figure: "30+", text: "tickets delivered across four repositories." },
      { figure: "20+", text: "end-to-end tests could run without the manual step." },
      {
        figure: "20×+",
        text: "faster turnaround for fraud requests. At least three managers used the tool daily during my internship.",
      },
      { figure: "67%", text: "growth in the Playwright end-to-end suite." },
    ],
    stackLabel: "Stack",
    // [M] Alphaeon Credit, bullets 1–4
    stack: ["Ruby on Rails", "Grape", "React", "TypeScript", "Playwright", "RSpec", "Jest"],
  },

  // -------------------------------------------------------------------------
  // Leadership & Activities › CodeForGood
  // -------------------------------------------------------------------------
  codeforgood: {
    section: "Leadership & Activities", // [M] Leadership & Activities
    italic: "President", // [M] Leadership & Activities › CodeForGood
    // [M] Leadership & Activities › CodeForGood: "President · Madison, WI · Jan 2026 – Present"
    meta: { role: "President", location: "Madison, WI", dates: "Jan 2026 – Present" },
    // [M] Leadership & Activities › CodeForGood, timeline and bullets 1–4
    context: [
      "I joined CodeForGood as a volunteer in September 2024. The club went dormant the next January. A year later, I began rebuilding it around semester-long software projects for community partners.",
    ],
    built: [
      "I recruited a six-person executive board. We meet weekly to coordinate student recruitment, operations and partner outreach.",
      "I contacted 30+ organizations and pitched projects in person, securing nine semester-long projects for the relaunch.",
      "I organized teams of five to seven students, each with a project manager. I meet with the managers weekly to track delivery of React dashboards and data pipelines built with Python and SQL.",
    ],
    results: [
      {
        figure: "67",
        text: "members joined in Fall 2026 after the September relaunch drew 120+ interest signups.",
      },
      { figure: "9", text: "teams took on semester-long client projects in Fall 2026." },
      { figure: "≈90%", text: "weekly attendance across teams that fall." },
    ],
    stackLabel: "Stack",
    stack: ["React", "Python", "SQL"], // [M] CodeForGood, bullet 3
  },

  // -------------------------------------------------------------------------
  // Projects › Orin. No users, traffic or customers are implied anywhere.
  // -------------------------------------------------------------------------
  orin: {
    section: "Projects", // [M] Projects
    italic: "Founder & Full-Stack Developer", // [M] Projects › Orin
    // [M] Projects › Orin: "Founder & Full-Stack Developer · readorin.com · May 2026 – Present"
    meta: { role: "Founder & Full-Stack Developer", location: "readorin.com", dates: "May 2026 – Present" },
    // [M] Projects › Orin, bullets 1–5 and technical reference
    context: [
      "Companies can use different tags for the same financial metric. A second filing can also amend an earlier one. I built Orin to help readers see what a company reported and how its business changed over time.",
    ],
    built: [
      "I mapped inconsistent XBRL tags in SEC EDGAR filings to common metrics such as revenue, diluted earnings per share and operating income. I removed duplicates from amended filings and labeled missing values “not reported.”",
      "I wrote a function that combines six weighted financial signals into a Business Health score from 1 to 10. The same inputs always produce the same score.",
      "Separately, I used the Claude API to explain the extracted metrics in plain English. Orin also highlights risks in management’s discussion and analysis, risk disclosures and footnotes.",
      "I cached analyses in Supabase by filing accession number. The server combines simultaneous requests for the same analysis, validates inputs and rate-limits requests by IP address.",
    ],
    results: [
      {
        figure: "5",
        text: "companies in my validation set. I checked filings from Apple, JPMorgan, Walmart, Rivian and Realty Income to see how extraction handled a bank, a real estate investment trust and an unprofitable growth company alongside other businesses.",
      },
    ],
    stackLabel: "Stack",
    // [M] Orin, bullet 1 and technical reference
    stack: ["Next.js", "TypeScript", "Supabase Postgres", "Clerk", "Vercel", "Claude API"],
    links: [
      { href: profile.orin, label: "readorin.com" }, // [M] Projects › Orin
      { href: profile.orinRepo, label: "Source on GitHub" }, // [N] the public repo
    ],
  },

  // -------------------------------------------------------------------------
  // Leadership & Activities › Capital Management Club: the Chewy pitch.
  // A student club pitch, not investment advice.
  // -------------------------------------------------------------------------
  chewy: {
    section: "Leadership & Activities", // [M] Leadership & Activities
    italic: "Capital Management Club", // [M] Leadership & Activities › Capital Management Club
    // [M] Capital Management Club, role, historical pitch date and bullets 1–2
    meta: { role: "Associate Member", location: "Madison, WI", dates: "April 2026" },
    context: [chewy.disclaimer],
    contextIsNotice: true,
    built: [
      "I combined a discounted cash flow model with a comparable-company valuation of Chewy (NYSE: CHWY). The thesis depended on recurring Autoship revenue, rising margins and long-term growth in pet spending.",
    ],
    results: [
      {
        figure: "$34.92",
        text: "was my April 2026 target, about 30% above the $26.87 reference price at the time.",
      },
      {
        figure: "100+",
        text: "Capital Management Club members heard the pitch and my reasoning behind the assumptions.",
      },
    ],
    stackLabel: "Methods",
    stack: ["DCF", "Comparable-company valuation"],
    descriptionNote: chewy.disclaimer, // [N]
  },

  // -------------------------------------------------------------------------
  "business-software": {
    section: "Experience", // [M] Experience
    italic: "Software Engineer Intern", // [M] Experience › Business-Software
    meta: { role: "Software Engineer Intern", location: "Chicago, IL", dates: "May 2025 – Sep 2025" },
    // [M] Experience › Business-Software, bullets 1–3
    context: [
      "A routine administrative task took ten minutes and required manual updates. I built a dashboard so administrators could manage vendors and domain objects directly.",
      "The Business-Software marketplace had 1M+ downloads and connected 1,000+ vendors and buyers.",
    ],
    built: [
      "I built and deployed the dashboard in React and Laravel and developed features that used SQL to read and update records.",
      "I worked with designers in Figma and a product manager to deliver interface updates and bug fixes, from implementation through deployment.",
    ],
    results: [{ figure: "10×", text: "faster turnaround for administrators, from ten minutes to one." }],
    stackLabel: "Stack",
    // [M] Business-Software, bullets 1–3
    stack: ["React", "Laravel", "SQL", "Figma"],
  },
};
