import fs from "node:fs";
import path from "node:path";
import { PanelImage } from "@/components/ui/PanelImage";
import { Sparks } from "./Sparks";

function readOutline() {
  const file = fs.readFileSync(path.join(process.cwd(), "public/panels/hero-outline.svg"), "utf8");
  const viewBoxMatch = file.match(/viewBox="([^"]+)"/);
  const dMatch = file.match(/\sd="([^"]+)"/);
  if (!viewBoxMatch || !dMatch) {
    throw new Error("hero-outline.svg is missing a viewBox or path — run `npm run panels`");
  }
  const [, , vw, vh] = viewBoxMatch[1].split(" ").map(Number);
  return { viewBox: viewBoxMatch[1], d: dMatch[1], vw, vh };
}

interface CutPanelProps {
  alt: string;
  className?: string;
}

/**
 * The hero's signature: a real Rezbajka panel (the gate from the fence
 * commission) that cuts itself in on load, then rests with a warm glow
 * shining through its own laser-cut voids and a slow perspective sway —
 * "vрtenje" from the reference video, "pokačivanje" from the brief, same
 * motion. No 3D library: the panel is flat, so a CSS perspective + rotateY
 * is physically honest, not a fake.
 *
 * Every layer's animation is pure CSS (see globals.css) plus one SMIL
 * <animateMotion> for the traveling cut head — nothing here depends on
 * client JS, so the reveal starts the instant the browser paints, no
 * hydration wait. The traveling head reuses the outline path by #id
 * (<mpath href>) instead of duplicating ~54KB of path data a second time.
 */
export function CutPanel({ alt, className = "" }: CutPanelProps) {
  const { viewBox, d, vw, vh } = readOutline();
  const intrinsicWidth = 700;
  const intrinsicHeight = Math.round((intrinsicWidth * vh) / vw);

  return (
    <div className={`hero-stage relative mx-auto w-full max-w-sm ${className}`.trim()}>
      <div className="hero-glow absolute inset-0" aria-hidden="true" />

      <div className="hero-rotor relative" style={{ aspectRatio: `${vw} / ${vh}` }}>
        <PanelImage
          base="/panels/hero-panel"
          alt={alt}
          width={intrinsicWidth}
          height={intrinsicHeight}
          loading="eager"
          sizes="(min-width: 1024px) 420px, 70vw"
          className="absolute inset-0 h-full w-full object-contain"
        />

        <svg viewBox={viewBox} className="absolute inset-0 h-full w-full" aria-hidden="true">
          <path
            id="hero-cut-path"
            d={d}
            className="hero-cut-path"
            fill="none"
            stroke="var(--spark)"
            strokeWidth="3"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            style={{ filter: "drop-shadow(0 0 6px var(--spark))" }}
          />
          <circle
            r="4.5"
            fill="var(--spark)"
            className="hero-cut-head"
            style={{ filter: "drop-shadow(0 0 8px var(--spark))" }}
          >
            <animateMotion dur="3s" repeatCount="1" fill="freeze" keyPoints="0;1" keyTimes="0;1" calcMode="linear">
              <mpath href="#hero-cut-path" />
            </animateMotion>
          </circle>
        </svg>

        <Sparks />
      </div>
    </div>
  );
}
