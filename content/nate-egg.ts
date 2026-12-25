// The NATE easter egg in the Orin demo (/work/orin): Orin's results layout, filled from the
// master resume instead of an SEC filing. It is labeled as a joke wherever it appears.
//   [M] = content/master-resume.txt (master of 2026-12-25: section › entry, bullet n)
//   [D] = the demo itself (lib/orin/demo-data.ts: the samples are real Orin output)
// The jokes and labels are hand-written and carry no facts. Every number, date and tool
// below has a source tag. Platform figures are always labeled as the platform's.
// "–\u2060Madison": the word joiner (U+2060) keeps "UW–Madison" on one line at the dash.

export const nateEgg = {
  notice: {
    lead: "You found the easter egg. This one is a joke.",
    rest: "Same layout as Orin, built only from my resume instead of an SEC filing. NATE is not a stock.",
  },

  header: {
    title: "Nathanael Kim", // [M] Header
    ticker: "NATE",
    // [M] the earliest entry starts Jun 2021 (Experience › Concordia University Chicago)
    meta: "December 2026 résumé · highlights since June 2021",
    hrefLabel: "Open public résumé (PDF)",
  },

  health: {
    // [M] Education: "GPA: 3.64/4.00 · Dean's List"
    score: "3.64",
    outOf: "/4.00",
    label: "Dean’s List",
    timeframe: "Based on this resume. GPA from the University of Wisconsin–\u2060Madison.",
    // [M] Education: "University of Wisconsin–Madison ... Expected May 2028 · Bachelor of Business
    // Administration: Finance, Investment & Banking · Additional Major: Computer Science"
    why: "Nate is earning a Bachelor of Business Administration in Finance, Investment & Banking, with an additional major in Computer Science, at the University of Wisconsin–\u2060Madison. Expected May 2028.",
    factors: [
      // [M] Experience › Alphaeon Credit, bullet 3
      { key: "e2e", direction: "up", sentiment: "positive", label: "Playwright E2E suite", detail: "+67%" },
      // [M] Alphaeon Credit, bullet 1
      {
        key: "automation",
        direction: "up",
        sentiment: "positive",
        label: "Unblocked E2E tests",
        detail: "20+ tests",
      },
      // [M] Alphaeon Credit, bullet 2
      {
        key: "fraud",
        direction: "down",
        sentiment: "positive",
        label: "Fraud request time",
        detail: "~5 min → under 15 sec",
      },
      // [M] Experience › Business-Software, bullet 1
      {
        key: "admin",
        direction: "down",
        sentiment: "positive",
        label: "Admin task time",
        detail: "10 min → 1 min",
      },
      // [M] Leadership & Activities › CodeForGood, timeline and bullet 1
      {
        key: "cfg",
        direction: "up",
        sentiment: "positive",
        label: "CodeForGood",
        detail: "67 members · Fall 2026",
      },
    ],
    disclaimer:
      "Not a stock rating, a prediction, or a recommendation to buy, sell, or hold. A recommendation to hire is fine.",
  },

  miss: {
    items: [
      // [M] CodeForGood, bullet 1
      "Nate helped revive CodeForGood. In Fall 2026, 120+ students expressed interest and 67 joined.",
      // [D] the four samples; [M] Projects › Orin, bullet 1: "Built and launched Orin, a full-stack
      // web app (Next.js/TypeScript, Supabase Postgres, Clerk auth, Vercel CI/CD)"
      "The four samples in this demo are real Orin output. Nate built and launched Orin with Next.js, TypeScript, Supabase Postgres, Clerk auth and Vercel CI/CD.",
      // [M] Alphaeon Credit, bullet 1
      "At Alphaeon Credit, Nate automated a manual step that took three to five minutes and held up 20+ end-to-end tests.",
    ],
    caption: "Orin’s reading of its own builder. A starting point for questions, not a verdict.",
  },

  stats: [
    // [M] Alphaeon Credit, bullet 4
    { label: "Tickets", explain: "4 repositories", value: "30+", change: null },
    // [M] Alphaeon Credit, bullet 3
    { label: "Growth", explain: "Playwright E2E suite", value: "+67%", change: 0.67 },
    // [M] Education: "GPA: 3.64/4.00"
    { label: "GPA", explain: "out of 4.00", value: "3.64", change: null },
  ],

  // Selected public roles, ordered by start date.
  timeline: [
    // [M] Experience › Concordia University Chicago: "Software Development Intern · River Forest,
    // IL · Jun 2021 – Aug 2023"
    { dates: "Jun 2021 – Aug 2023", what: "Concordia University Chicago, Software Development Intern" },
    // [M] Experience › Gen 1 Capital (Next Gen Internship): "AI Business Research Intern ·
    // Chicago, IL · May 2023 – Aug 2023"
    {
      dates: "May 2023 – Aug 2023",
      what: "Gen 1 Capital (Next Gen Internship), AI Business Research Intern",
    },
    // [M] Experience › Business-Software: "May 2025 – Sep 2025"
    {
      dates: "May 2025 – Sep 2025",
      what: "Business-Software, Software Engineer Intern",
    },
    // [M] Leadership & Activities › CodeForGood: "Jan 2026 – Present"
    { dates: "Jan 2026 – Present", what: "CodeForGood, President" },
    // [M] Leadership & Activities › Capital Management Club: "Jan 2026 – Present"
    { dates: "Jan 2026 – Present", what: "Capital Management Club, Associate Member" },
    // [M] Experience › Alphaeon Credit: "May 2026 – Aug 2026"
    { dates: "May 2026 – Aug 2026", what: "Alphaeon Credit, Software Engineer Intern" },
    // [M] Projects › Orin: "May 2026 – Present"
    { dates: "May 2026 – Present", what: "Orin, Founder & Full-Stack Developer" },
  ],

  numbers: [
    // [M] Alphaeon Credit, bullet 2
    { label: "Fraud request speed-up", explain: "~5 min to under 15 sec", value: "20×+" },
    // [M] Business-Software, bullet 2
    { label: "Platform downloads", explain: "Business-Software’s platform, not Nate’s", value: "1M+" },
    // [M] CodeForGood, bullet 2 and timeline
    { label: "Client projects", explain: "Fall 2026", value: "9" },
    // [M] CodeForGood, bullet 2
    { label: "Organizations contacted", explain: "to find them", value: "30+" },
    // [M] CodeForGood, bullet 3
    { label: "Tracked attendance", explain: "Fall 2026 teams", value: "~90%" },
    // [M] Capital Management Club, bullet 2
    { label: "Chewy pitch audience", explain: "Capital Management Club", value: "100+" },
  ],

  summary: {
    intro: [
      // [M] four internships (Concordia University Chicago, Gen 1 Capital, Business-Software,
      // Alphaeon Credit), Leadership & Activities › CodeForGood and Capital Management Club, and
      // Projects › Orin. The earliest entry starts Jun 2021.
      "This report covers four internships, CodeForGood, Capital Management Club and Orin through December 2026.",
      // [M] Skills: Languages and Frameworks
      "Nate writes Python, Java, TypeScript, JavaScript, Ruby and SQL, and builds with React, Next.js, Ruby on Rails, Grape and Laravel.",
    ],
    notable: [
      // [M] CodeForGood, timeline and bullet 4
      "Led the Fall 2026 CodeForGood relaunch with a six-person executive board",
      // [M] Capital Management Club, bullets 1 and 2
      "Pitched an April 2026 valuation of Chewy (NYSE: CHWY) to 100+ Capital Management Club members",
      // [M] Projects › Orin, bullet 1 and dates
      "Built and launched Orin, starting May 2026",
      // [M] Experience › Alphaeon Credit, dates and bullet 4
      "Software Engineer Intern at Alphaeon Credit, May 2026 – Aug 2026: 30+ tickets across four repositories",
    ],
  },

  footer: "All numbers come straight from Nate’s resume. The jokes are hand-written. Not investment advice.",
} as const;
