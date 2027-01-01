import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { CommandTrigger } from "@/components/command/command-trigger";

export function SiteHeader({ active }: { active: "work" | "info" | null }) {
  return (
    <header className="masthead">
      <div className="wrap">
        <Link href="/" className="signature" aria-label={"NK. — " + profile.name + " home"}>
          NK<span>.</span>
        </Link>
        <nav aria-label="Primary">
          <Link href="/#work" className={active === "work" ? "current" : undefined}>
            Work
          </Link>
          <Link href="/info" aria-current={active === "info" ? "page" : undefined}>
            About
          </Link>
          <a href="#contact" className="hidden md:inline-flex">
            Contact
          </a>
          <a href={profile.resume} className="inline-flex">
            Résumé <ArrowUpRight className="hidden md:block" aria-hidden size={15} />
          </a>
        </nav>
        <CommandTrigger />
        <details className="nojs-menu relative hidden">
          <summary className="menu-trigger">Menu</summary>
          <div className="absolute top-full right-0 grid w-40 gap-3 border bg-background p-4 shadow-md">
            <a href={profile.github}>GitHub</a>
            <a href={profile.linkedin}>LinkedIn</a>
            <a href="#contact">Contact</a>
          </div>
        </details>
      </div>
    </header>
  );
}
