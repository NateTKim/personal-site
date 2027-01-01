import { alphaeon } from "@/content/work";
import { BeforeAfterChart } from "@/components/home/before-after-chart";
import { WindowFrame } from "@/components/site/window-frame";
import { SpeedupCallout } from "./speedup-callout";
import { eyebrow, pane, splitPanes, secondPane } from "./panes";

/** Alphaeon Credit's visual, built from the resume's numbers only. */
export function AlphaeonVisual() {
  return (
    <WindowFrame size="sm" bodyClassName={splitPanes}>
      <figure className={pane}>
        <figcaption className={eyebrow}>Time per task, before and after</figcaption>
        <SpeedupCallout value={alphaeon.speedup} label={alphaeon.speedupLabel} />
        <BeforeAfterChart id="alphaeon-time" rows={alphaeon.time} />
        <p className="text-xs leading-5 text-subtle-foreground">
          &ldquo;Under 15 sec&rdquo; is drawn at 15 seconds, its upper bound. &ldquo;3&ndash;5 min&rdquo; is
          drawn as a range: solid to 3 minutes, hatched to 5.
        </p>
      </figure>
      <figure className={secondPane}>
        <figcaption className={eyebrow}>Scope</figcaption>
        <p className="text-lg">
          <span className="block display-type text-5xl text-data">{alphaeon.ticketCount}</span>
          {alphaeon.ticketLabel}
        </p>
        <p className="text-lg">
          <span className="block display-type text-5xl text-data">{alphaeon.testGrowth}</span>growth in the
          Playwright test suite
        </p>
        <p className="mt-auto text-sm text-muted-foreground">{alphaeon.stacks.join(" · ")}</p>
      </figure>
    </WindowFrame>
  );
}
