"use client";

import Image from "next/image";
import { useState } from "react";
import dock from "@/public/lakeside.webp";

// The screen is drawn in the same coordinates at every size. The pictures are
// little personal asides, independent of the case studies and their real data.
const screens = [
  {
    caption: "try the computer",
    graphic: (
      <>
        <path className="eyes" d="M11 7h2v6h-2zm10 0h2v6h-2z" />
        <path d="M8 16h2v2h3v2h8v-2h3v-2h2v3h-2v1h-2v2H12v-2h-2v-1H8z" />
      </>
    ),
  },
  {
    caption: "reading SEC filings",
    graphic: (
      <>
        <path d="M4 22h26v1H4zM6 16h4v5H6zm6-5h4v10h-4zm6 3h4v7h-4zm6-8h4v15h-4z" />
        <path
          fill="#ff9956"
          d="M5 11h3V9h3V7h3V5h3v2h3v2h2V7h2V5h2V3h3v2h-2v2h-2v2h-2v2h-4V9h-3V7h-1v2h-3v2H9v2H5z"
        />
      </>
    ),
  },
  {
    caption: "writing code",
    graphic: (
      <path d="M3 13h2v-2h2V9h2V7h3v3h-2v2H8v2H6v1h2v2h2v2h2v3H9v-2H7v-2H5v-2H3zM22 7h3v2h2v2h2v2h2v3h-2v2h-2v2h-2v2h-3v-3h2v-2h2v-2h2v-1h-2v-2h-2v-2h-2zM18 4h3v5h-2v6h-2v6h-2v3h-3v-4h2v-6h2V8h2z" />
    ),
  },
  {
    caption: "out playing basketball",
    graphic: (
      <g className="hoops">
        <circle cx="17" cy="14" r="10" fill="#ff9956" />
        <path
          d="M17 4v20M7 14h20M10 7q8 7 0 14M24 7q-8 7 0 14"
          stroke="#112521"
          strokeWidth="1.4"
          fill="none"
        />
      </g>
    ),
  },
];

export function Lakeside({ preview }: { preview: number | null }) {
  const [index, setIndex] = useState(0);
  const screen = preview ?? index;
  const { graphic } = screens[screen];
  // Alphaeon's growing Playwright suite and the finance screen share the chart.
  const caption = preview === 1 ? "growing the test suite" : screens[screen].caption;
  return (
    <div className="lake">
      <Image
        src={dock}
        alt="A vintage computer, books and basketball on a pier overlooking Madison’s skyline."
        sizes="(max-width: 768px) min(90vw, 512px), min(50vw, 628px)"
        quality={88}
        loading="eager"
        fetchPriority="high"
      />
      <svg
        className="crt"
        key={screen}
        viewBox="0 0 34 28"
        fill="#affbd0"
        aria-hidden
        shapeRendering="crispEdges"
      >
        {graphic}
      </svg>
      <button
        type="button"
        className="js-only computer"
        aria-label={screen === 0 ? "Try the computer — change screen" : "Try the computer — " + caption}
        onClick={() => setIndex((i) => (i + 1) % screens.length)}
      >
        <span className="hand">
          {caption}
          <svg
            viewBox="0 0 48 34"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            aria-hidden
          >
            <path d="M46 29Q10 33 5 4M2 15 5 3l10 8" />
          </svg>
        </span>
      </button>
      <button
        type="button"
        className="js-only ball"
        aria-label="Show basketball on the computer"
        aria-pressed={screen === 3}
        onClick={() => setIndex((i) => (i === 3 ? 0 : 3))}
      />
      <span className="sr-only" role="status">
        {index === 0 ? "Smiling computer" : screens[index].caption}
      </span>
    </div>
  );
}
