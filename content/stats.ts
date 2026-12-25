// The stats strip under the hero, each figure tagged with its source.
//   [M] = content/master-resume.txt (master of 2026-12-25: section › entry, bullet n)
//   [N] = Nate's own wording or decision, relayed by the lead

export type StatPart = {
  /** The number that counts up; the rendered HTML always holds the final value. */
  value: number;
  prefix?: string;
  suffix?: string;
};

export type Stat = {
  key: string;
  parts: readonly StatPart[];
  label: string;
  /** A second, plainer line under the label. */
  note?: string;
  /** A visible TODO while a figure waits for Nate's update. */
  todo?: string;
};

export const stats: readonly Stat[] = [
  {
    // [M] Alphaeon Credit, bullet 4
    key: "tickets",
    parts: [{ value: 30, suffix: "+" }],
    label: "tickets delivered across four repositories at Alphaeon Credit",
  },
  {
    // [M] Alphaeon Credit, bullet 2
    key: "fraud-tool",
    parts: [{ value: 20, suffix: "×+" }],
    label: "faster fraud reviews at Alphaeon Credit",
    note: "About 5 minutes to under 15 seconds",
  },
  {
    // [M] CodeForGood, bullet 1 and timeline
    key: "codeforgood",
    parts: [{ value: 67 }],
    label: "CodeForGood members after the Fall 2026 relaunch",
  },
  {
    // [M] Alphaeon Credit, bullet 3
    key: "playwright",
    parts: [{ value: 67, suffix: "%" }],
    label: "growth in Alphaeon’s Playwright end-to-end test suite",
    note: "15+ TypeScript tests added",
  },
];
