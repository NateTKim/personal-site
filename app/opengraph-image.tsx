import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { hero, withoutWordJoiners } from "@/content/profile";

const intro = withoutWordJoiners(hero.sub);
export const alt = hero.name + ". " + intro;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const [sans, serif] = await Promise.all([
  readFile(join(process.cwd(), "fonts/hanken-grotesk/HankenGrotesk-Regular.ttf")),
  readFile(join(process.cwd(), "fonts/newsreader/Newsreader-Italic.ttf")),
]);
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "#fbf8ef",
        color: "#242622",
        width: "100%",
        height: "100%",
        padding: "0 92px",
        fontFamily: "Hanken",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", width: 620 }}>
        <div
          style={{
            display: "flex",
            fontFamily: "Newsreader",
            fontStyle: "italic",
            fontSize: 144,
            letterSpacing: "-0.05em",
          }}
        >
          {hero.name}
          <span style={{ color: "#de571d" }}>.</span>
        </div>
        <div style={{ fontSize: 38, lineHeight: 1.35 }}>{intro}</div>
      </div>
      <svg width="320" height="280" viewBox="0 0 34 30">
        <rect width="34" height="30" rx="5" fill="#112521" />
        <path
          fill="#affbd0"
          d="M11 7h2v6h-2zm10 0h2v6h-2zM8 16h2v2h3v2h8v-2h3v-2h2v3h-2v1h-2v2H12v-2h-2v-1H8z"
        />
      </svg>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Hanken", data: sans, weight: 400, style: "normal" },
        { name: "Newsreader", data: serif, weight: 400, style: "italic" },
      ],
    },
  );
}
