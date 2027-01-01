import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { WorkMeta } from "@/content/work";
import { Reveal } from "@/components/site/reveal";
import { Sketch } from "@/components/site/sketch";

/**
 * Separator for "role · dates · summary": a dot for the eye, hidden from screen
 * readers (the parts are read in order, without it). No extra text, so copied
 * text reads "role · dates · summary". A no-break space keeps the dot on the
 * line of the item before it. Also used by the /work pages' and /info's meta lines.
 */
export function MetaSep() {
  return (
    <>
      <span aria-hidden className="text-subtle-foreground">
        &nbsp;·
      </span>{" "}
    </>
  );
}

export function WorkCard({ meta }: { meta: WorkMeta }) {
  const last = meta.title.lastIndexOf(" ") + 1;
  const split = Math.max(last, meta.title.lastIndexOf("-") + 1);
  return (
    <Reveal as="article" className="work-item">
      <Sketch name={meta.slug} />
      <div>
        <h3>
          <Link prefetch={false} href={meta.href} aria-describedby={meta.slug + "-summary"}>
            {meta.title.slice(0, split)}
            <span className="whitespace-nowrap">
              {meta.title.slice(split)}
              <ArrowRight size={22} aria-hidden />
            </span>
          </Link>
        </h3>
        <p id={meta.slug + "-summary"}>{meta.summary}</p>
      </div>
      <div className="work-role">
        {meta.role}
        <span>{meta.dates}</span>
      </div>
    </Reveal>
  );
}
