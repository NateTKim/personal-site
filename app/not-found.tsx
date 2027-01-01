import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/site/site-header";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <>
      <SiteHeader active={null} />
      <main
        id="main"
        tabIndex={-1}
        className="flex flex-1 items-center px-(--frame-inset) pt-[calc(var(--header-h)+3rem)] pb-20 outline-none"
      >
        <div className="mx-auto w-full max-w-xl text-center">
          <svg aria-hidden className="mx-auto mb-8 w-24" viewBox="0 0 34 30">
            <rect width="34" height="30" rx="5" fill="#112521" />
            <path
              fill="#affbd0"
              d="M11 7h2v6h-2zm10 0h2v6h-2zM9 22v-3h2v-2h2v-1h8v1h2v2h2v3h-2v-2h-2v-2h-8v2h-2v2z"
            />
          </svg>
          <p className="label-text text-subtle-foreground">Error 404</p>
          <h1 className="mt-3 display-type text-4xl leading-[1.05] text-foreground sm:text-5xl">
            This page <span className="serif-italic">doesn&rsquo;t exist.</span>
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            The link may be wrong, or the page may have moved.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex h-10 items-center gap-2 rounded-(--control-radius) border border-frame-border bg-white/[0.035] px-4 text-sm text-foreground transition-colors duration-150 hover:bg-accent"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Back to the work
          </Link>
        </div>
      </main>
    </>
  );
}
