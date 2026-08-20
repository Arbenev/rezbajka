"use client";

import { useRef, type KeyboardEvent } from "react";
import { PanelImage } from "@/components/ui/PanelImage";
import type { StoryPanel } from "@/content/types";

interface PanelStripProps {
  panels: readonly StoryPanel[];
  hint: string;
}

// Shared by every strip panel — all nine share one crop frame from the source PDF.
const ASPECT_W = 1734;
const ASPECT_H = 983;

export function PanelStrip({ panels, hint }: PanelStripProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  function scrollByItem(dir: 1 | -1) {
    const el = trackRef.current;
    if (!el) return;
    const item = el.querySelector<HTMLElement>("[data-panel-item]");
    const step = item ? item.offsetWidth + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollByItem(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollByItem(-1);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div
        ref={trackRef}
        role="region"
        aria-label={hint}
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="scroll-x flex snap-x snap-mandatory gap-5 pb-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-copper-fill focus-visible:outline-offset-4"
      >
        {panels.map((p) => (
          <figure
            key={p.id}
            data-panel-item
            className="flex w-[78vw] shrink-0 snap-center flex-col gap-3 sm:w-[360px]"
          >
            <div
              className="overflow-hidden rounded-[var(--radius-card)] bg-paper-raised shadow-[var(--shadow-card)]"
              style={{ aspectRatio: `${ASPECT_W} / ${ASPECT_H}` }}
            >
              <PanelImage
                base={`/panels/${p.id}`}
                alt={p.alt}
                width={700}
                height={Math.round((700 * ASPECT_H) / ASPECT_W)}
                sizes="(min-width: 640px) 360px, 78vw"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="text-sm leading-relaxed text-muted">{p.caption}</figcaption>
          </figure>
        ))}
      </div>
      <p className="text-xs text-muted">{hint}</p>
    </div>
  );
}
