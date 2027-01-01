"use client";

import { useState } from "react";
import Link from "next/link";
import { hero } from "@/content/profile";
import { Lakeside } from "./lakeside";

export function Hero({ children }: { children: React.ReactNode }) {
  const [preview, setPreview] = useState<number | null>(null);
  function previewScreen(screen: number) {
    const reset = () => setPreview(null);
    return {
      onMouseEnter: () => setPreview(screen),
      onMouseLeave: reset,
      onFocus: () => setPreview(screen),
      onBlur: reset,
    };
  }
  return (
    <section className="intro" aria-labelledby="hero-title">
      <div className="intro-copy">
        <h1 id="hero-title">
          <span className="hand">{hero.lead}</span>
          {hero.name}
          <span className="period">.</span>
        </h1>
        <p>{hero.sub}</p>
        <p>
          I built{" "}
          <Link prefetch={false} {...previewScreen(1)} href="/work/orin" className="ink-link">
            Orin
          </Link>{" "}
          to make financial filings easier to read. I also lead{" "}
          <Link prefetch={false} {...previewScreen(2)} href="/work/codeforgood" className="ink-link">
            CodeForGood
          </Link>{" "}
          at UW–Madison.
        </p>
        {children}
      </div>
      <Lakeside preview={preview} />
    </section>
  );
}
