import Image from "next/image";
import sketches from "@/public/sketches.webp";
import type { WorkSlug } from "@/content/work";

export function Sketch({ name }: { name: WorkSlug | "boat" }) {
  return (
    <span className={"sketch " + name} aria-hidden>
      {/* One shared request per viewport. The sheet is three illustrations wide. */}
      <Image
        src={sketches}
        alt=""
        sizes="(max-width: 640px) 222px, (max-width: 768px) 384px, 816px"
        quality={88}
      />
    </span>
  );
}
