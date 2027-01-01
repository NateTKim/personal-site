import { SocialLinks } from "@/components/site/site-footer";
import type { ResolvingMetadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/site/hero";
import { SiteHeader } from "@/components/site/site-header";
import { WorkCard } from "@/components/work/work-card";
import { profile } from "@/content/profile";
import { workOrder } from "@/content/work";
import { pageMetadata, siteDescription } from "@/lib/page-metadata";

export function generateMetadata(_: PageProps<"/">, parent: ResolvingMetadata) {
  return pageMetadata(parent, {
    path: "/",
    description: siteDescription,
    openGraph: { title: profile.name + " · Software & Finance", type: "website" },
  });
}

export default function Home() {
  return (
    <>
      <SiteHeader active={null} />
      <main id="main" tabIndex={-1} className="wrap flex-1 outline-none">
        <Hero>
          <SocialLinks email />
        </Hero>
        <section id="work" aria-labelledby="work-title">
          <h2 id="work-title" className="chapter">
            Selected <em>work</em>
          </h2>
          {workOrder.map((meta) => (
            <WorkCard key={meta.slug} meta={meta} />
          ))}
        </section>
        <div className="more-info">
          <Link href="/info">
            More about me <ArrowRight size={19} aria-hidden />
          </Link>
        </div>
      </main>
    </>
  );
}
