// Facts for /info, each tagged with its source.
//   [M] = content/master-resume.txt (master of 2026-12-25: section › entry, bullet n)
//   [N] = Nate's own wording or decision, relayed by the lead
// Entries summarize the cited sources in public-facing language.
// "–\u2060Madison": the word joiner (U+2060) keeps "UW–Madison" on one line at the dash.

import type { StaticImageData } from "next/image";
import nateImage1 from "@/public/info/nate_image_1.jpg";
import nateImage2 from "@/public/info/nate_image_2.jpg";

export type InfoBullet = {
  text: string;
  /** Set apart after the text, e.g. to say a figure is the platform's, not Nate's. */
  note?: string;
};

export type InfoEntry = {
  key: string;
  /** The organization, as the master names it. */
  org: string;
  role: string;
  /** The master's location slot (a website for Orin). */
  location: string;
  locationHref?: string;
  dates: string;
  /** Its /work page, if it has one. */
  href?: string;
  /** Read after the org by screen readers when the link's destination needs naming. */
  hrefHint?: string;
  bullets: readonly InfoBullet[];
  /** A notice under the bullets (e.g. "Not investment advice"). */
  notice?: string;
};

// [M] Header: "Nathanael (Nate) Kim". [N] Just the name, with no italic phrase (Nate's choice,
// 2026-11-26: the exception to one italic phrase per headline). `italic`, when set, follows
// `lead`, so `lead` then ends with a space.
export const headline: { lead: string; italic?: string } = { lead: "Nathanael Kim." };

// [M] Header: "Nathanael (Nate) Kim"; the sections are the page's own.
export const infoDescription =
  "Nate Kim studies finance and computer science at UW–Madison. Read about his software projects, work with community partners and research writing.";

export type InfoPhoto = {
  key: string;
  src: StaticImageData;
  alt: string;
  /** CSS object-position that keeps Nate in frame if the slot crops the photo. */
  position: string;
};

// [N] Nate's photos, 2026-11-20: privacy-safe web copies in public/info/ (EXIF stripped).
// Never reference the originals in content/photos/. Alt text from the lead.
export const photos: readonly InfoPhoto[] = [
  {
    key: "photo-1",
    src: nateImage1,
    alt: "Nate smiling on a suspension bridge walkway at sunset, with cables overhead and a river and city skyline in the background.",
    position: "50% 45%", // centered, face about 45% down
  },
  {
    key: "photo-2",
    src: nateImage2,
    alt: "Nate in a white cap and sunglasses, standing on a layered rock ledge above the sea under a hazy sky.",
    position: "72% 62%", // small, on the rock ledge at the right
  },
];

// [N] December 25 About brief. [M] Education, Experience, Orin and CodeForGood.
export const about = {
  text: [
    "I study finance and computer science at UW–\u2060Madison. I like taking apart a business problem and figuring out where software could help.",
    "I’ve worked on production software at Alphaeon Credit and Business-Software. I built Orin to make financial filings easier to read. I also revived CodeForGood, where student teams build software with community partners.",
    "I’m interested in product development and entrepreneurship. I like working with people who are excited to build useful things. Outside of that, I’m usually playing basketball.",
  ],
} as const;

const platformNote = "These figures describe the platform.";

export const experience: readonly InfoEntry[] = [
  {
    // [M] Experience › Alphaeon Credit: "Software Engineer Intern · Newport Beach, CA · May 2026 – Aug 2026"
    key: "alphaeon",
    org: "Alphaeon Credit",
    role: "Software Engineer Intern",
    location: "Newport Beach, CA",
    dates: "May 2026 – Aug 2026",
    href: "/work/alphaeon",
    bullets: [
      {
        // [M] Alphaeon Credit, bullet 4
        text: "Delivered 30+ tickets across four repositories using Ruby on Rails, React and Playwright.",
      },
      {
        // [M] Alphaeon Credit, bullet 1
        text: "Used Ruby and Grape to automate a step that took three to five minutes and blocked 20+ end-to-end tests.",
      },
      {
        // [M] Alphaeon Credit, bullet 2
        text: "Built a self-service fraud review tool that reduced turnaround from about five minutes to under 15 seconds.",
      },
      {
        // [M] Alphaeon Credit, bullet 3
        text: "Added 15+ TypeScript tests, expanding the Playwright suite by 67%.",
      },
    ],
  },
  {
    // [M] Experience › Business-Software
    key: "business-software",
    org: "Business-Software",
    role: "Software Engineer Intern",
    location: "Chicago, IL",
    dates: "May 2025 – Sep 2025",
    href: "/work/business-software",
    bullets: [
      {
        // [M] Business-Software, bullet 1
        text: "Built a React and Laravel dashboard for managing vendors and domain objects. The dashboard cut a ten-minute task to one minute.",
      },
      {
        // [M] Business-Software, bullet 2
        text: "Integrated SQL-backed features into a marketplace with 1M+ downloads and 1,000+ vendors and buyers.",
        note: platformNote,
      },
      {
        // [M] Business-Software, bullet 3
        text: "Worked with designers in Figma and a product manager to ship interface updates and bug fixes.",
      },
    ],
  },
  {
    // [M] Experience › Gen 1 Capital (Next Gen Internship): "AI Business Research Intern ·
    // Chicago, IL · May 2023 – Aug 2023"
    key: "gen1",
    org: "Gen 1 Capital (Next Gen Internship)",
    role: "AI Business Research Intern",
    location: "Chicago, IL",
    dates: "May 2023 – Aug 2023",
    bullets: [
      {
        // [M] Gen 1 Capital, bullet 1
        text: "Explored how AI could support education and business with five professors and industry experts.",
      },
      {
        // [M] Gen 1 Capital, bullets 2–3
        text: "Designed and presented a business model for matching students with tutors, weighing accessibility, personalization and market potential.",
      },
    ],
  },
  {
    // [M] Experience › Concordia University Chicago: "Software Development Intern · River
    // Forest, IL · Jun 2021 – Aug 2023"
    key: "concordia",
    org: "Concordia University Chicago",
    role: "Software Development Intern",
    location: "River Forest, IL",
    dates: "Jun 2021 – Aug 2023",
    bullets: [
      {
        // [M] Concordia University Chicago, bullet 1
        text: "Built a Swift prototype in Xcode to teach networking concepts. A professor used it with 50+ students and spent 40% less time explaining the concepts.",
      },
    ],
  },
];

export const projects: readonly InfoEntry[] = [
  {
    // [M] Projects › Orin: "Founder & Full-Stack Developer · readorin.com · May 2026 – Present"
    key: "orin",
    org: "Orin",
    role: "Founder & Full-Stack Developer",
    location: "readorin.com",
    locationHref: "https://readorin.com",
    dates: "May 2026 – Present",
    href: "/work/orin",
    bullets: [
      {
        // [M] Orin, bullets 1–4
        text: "Built a financial data app that extracts metrics from SEC filings. Orin calculates a Business Health score from six signals and uses those metrics to explain the filing in plain English.",
      },
    ],
  },
  {
    // [M] Projects › Personal website, bullets 1–2 and release reference
    key: "website",
    org: "Personal website",
    role: "Independent portfolio project",
    location: "nathanaelkim.com",
    dates: "December 2026 release",
    href: "/",
    hrefHint: "Portfolio homepage",
    bullets: [
      {
        text: "Built this interactive Next.js portfolio with case studies, impact charts, keyboard shortcuts and an embedded Orin demo.",
      },
      {
        text: "Improved reliability, accessibility and security in December 2026. That release passed 61 browser tests and three HTTP tests.",
      },
    ],
  },
];

export const leadership: readonly InfoEntry[] = [
  {
    // [M] Leadership & Activities › CodeForGood: "President · Madison, WI · Jan 2026 – Present"
    key: "codeforgood",
    org: "CodeForGood",
    role: "President",
    location: "Madison, WI",
    dates: "Jan 2026 – Present",
    href: "/work/codeforgood",
    bullets: [
      {
        // [M] CodeForGood, timeline and bullet 1
        text: "Started rebuilding the dormant club in January 2026. The September relaunch drew 120+ interest signups and 67 members that fall.",
      },
      {
        // [M] CodeForGood, bullets 2–3
        text: "Contacted 30+ organizations and secured nine semester-long projects. I coordinate teams of five to seven students, each with a project manager.",
      },
      {
        // [M] CodeForGood, bullet 4
        text: "I recruited and now lead a six-person executive board. I also meet weekly with project managers.",
      },
    ],
  },
  {
    // [M] Leadership & Activities › Capital Management Club: "Associate Member · Madison, WI ·
    // Jan 2026 – Present"
    key: "cmc",
    org: "Capital Management Club",
    role: "Associate Member",
    location: "Madison, WI",
    dates: "Jan 2026 – Present",
    href: "/work/chewy",
    hrefHint: "Chewy equity research",
    bullets: [
      {
        // [M] Capital Management Club, bullets 1–2
        text: "Presented my April 2026 Chewy valuation to 100+ club members. My $34.92 target implied about 30% upside from the $26.87 reference price at the time.",
      },
    ],
    notice: "April 2026 student pitch. This historical thesis is not a current recommendation.", // [N] as on /work/chewy
  },
];

// [M] Education
export const education = {
  school: "University of Wisconsin–\u2060Madison",
  location: "Madison, WI",
  dates: "Expected May 2028",
  lines: [
    "Bachelor of Business Administration in Finance, Investment & Banking · Additional Major: Computer Science",
    "GPA: 3.64/4.00 · Dean’s List",
    "Illinois State Seal of Biliteracy (Spanish) · Bloomberg Market Concepts Certification",
  ],
} as const;

// [M] Education › Relevant coursework — completed, December 25, 2026
export const coursework = [
  {
    key: "computer-science",
    label: "Computer Science",
    courses: [
      "Programming I (CS 200) · Advanced standing",
      "Programming II–III (CS 300, 400)",
      "Introduction to Computer Engineering (CS 252)",
      "Machine Organization and Programming (ECE 354)",
      "Introduction to Algorithms (CS 577)",
      "Introduction to Artificial Intelligence (CS 540)",
      "Building User Interfaces (CS 571)",
    ],
  },
  {
    key: "finance-business",
    label: "Finance & Business",
    courses: [
      "Finance Industry Fundamentals (FIN 200)",
      "Introduction to Finance (FIN 300)",
      "Financial Markets and Institutions (FIN 305)",
      "Investment Theory (FIN 320)",
      "Introductory Financial Accounting (ACCT I S 100)",
      "Introductory Managerial Accounting (ACCT I S 211)",
      "Financial Reporting I (ACCT I S 301)",
      "Skills for Business Analysis (GEN BUS 106)",
      "Personal and Professional Foundations in Business (GEN BUS 110)",
      "Business Analytics I–II (GEN BUS 306, 307)",
      "Microeconomics (ECON 101)",
      "Macroeconomics (ECON 102)",
    ],
  },
  {
    key: "math-statistics",
    label: "Mathematics & Statistics",
    courses: [
      "Calculus (MATH 221, 222) · Advanced standing",
      "Discrete Mathematics (MATH 240)",
      "Elementary Matrix and Linear Algebra (MATH 340)",
      "Introductory Statistics for Science and Engineering (STAT 324)",
    ],
  },
] as const;

export const writing = [
  {
    key: "alphafold",
    // [M] Publications: "Unfolding the Future: How AlphaFold 3 Redefines Protein Structure
    // Prediction." Journal of Undergraduate Science & Technology, UW–Madison, 2025.
    title: "Unfolding the Future: How AlphaFold 3 Redefines Protein Structure Prediction",
    venue: "Journal of Undergraduate Science & Technology, UW–\u2060Madison",
    coAuthor: "Co-authored with Allen Zhao", // [M] Publication
    issue: "Vol. X, Issue II, Spring/Summer 2025", // [N] from the issue; [M] the year
    href: "https://drive.google.com/file/d/1tpSQ3IFCPbYTfhTaUXy3XrCgjfJS5vFI/view", // [N] the full issue
    // [N] the issue's contents list the article at page 21; the printed folios run four behind the
    // PDF's own page numbers, so it starts on page 25 of the 37-page PDF.
    linkLabel: "Read it: full issue PDF, page 21 (PDF page 25)",
  },
] as const;

// [M] Skills & credentials and Experience › Business-Software.
export const skills = [
  { label: "Languages", items: "Python, Java, TypeScript, JavaScript, Ruby, SQL, Swift, PHP" },
  { label: "Frameworks", items: "React, Next.js, Ruby on Rails, Grape, Laravel, Tailwind CSS, Motion" },
  {
    label: "Data, infra & AI",
    items: "PostgreSQL, Supabase, REST APIs, SEC EDGAR/XBRL, Clerk, Vercel, Docker, GitHub CI/CD, Claude API",
  },
  { label: "Testing", items: "Playwright, RSpec, Jest" },
  {
    label: "Finance & analytics",
    items:
      "DCF and comparable-company analysis, Excel, financial statement analysis, regression analysis, Bloomberg Market Concepts",
  },
  { label: "Tools", items: "Git, Figma, Xcode, Claude Code, Codex" },
  { label: "Spoken", items: "Spanish (Illinois State Seal of Biliteracy)" },
] as const;
