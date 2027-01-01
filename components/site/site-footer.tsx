import { ArrowUpRight, ArrowUp } from "lucide-react";
import { profile } from "@/content/profile";
import { CopyEmail } from "@/components/copy-email";
import { Sketch } from "./sketch";

export function SocialLinks({ email = false }: { email?: boolean }) {
  return (
    <div className="social">
      {email && (
        <a href={`mailto:${profile.email}`}>
          Email <ArrowUpRight aria-hidden />
        </a>
      )}
      {[
        ["GitHub", profile.github],
        ["LinkedIn", profile.linkedin],
      ].map(([name, url]) => (
        <a key={name} href={url} target="_blank" rel="noopener noreferrer">
          {name} <ArrowUpRight aria-hidden />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      ))}
      {!email && (
        <a href={profile.resume}>
          Résumé <ArrowUpRight aria-hidden />
        </a>
      )}
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="wrap site-end">
      <section id="contact" aria-labelledby="contact-title">
        <div>
          <h2 id="contact-title" className="chapter">
            Say <em>hello.</em>
          </h2>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a className="ink-link text-lg sm:text-2xl" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <CopyEmail />
          </div>
          <SocialLinks />
        </div>
        <Sketch name="boat" />
      </section>
      <div className="flex items-center justify-between border-t py-6 text-sm text-muted-foreground">
        <span>Built by {profile.name}</span>
        <a className="inline-flex items-center gap-1" href="#top">
          Back to top <ArrowUp aria-hidden size={15} />
        </a>
      </div>
    </footer>
  );
}
