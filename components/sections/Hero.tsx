import type { Dictionary } from "@/content/types";
import { ButtonLink } from "@/components/ui/Button";
import { CutPanel } from "@/components/hero/CutPanel";

interface HeroProps {
  dict: Dictionary;
}

export function Hero({ dict }: HeroProps) {
  const h = dict.hero;

  return (
    <section id="hero" className="relative overflow-hidden border-b border-rule">
      <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative z-10 flex flex-col justify-center gap-6 bg-paper px-6 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28">
          <p className="eyebrow">{h.eyebrow}</p>
          <h1 className="h-hero">
            {h.headlineBefore} <span className="text-copper-ink">{h.headlineAccent}</span>
            {h.headlineAfter ? ` ${h.headlineAfter}` : ""}
          </h1>
          <p className="lede">{h.subhead}</p>

          <div className="flex flex-wrap gap-3 pt-2">
            <ButtonLink href="?#cta">{h.primaryCta}</ButtonLink>
            <ButtonLink href="#story" variant="secondary">
              {h.secondaryCta}
            </ButtonLink>
          </div>

          <ul className="flex flex-wrap gap-2 pt-4">
            {h.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-rule px-3 py-1 text-xs text-muted">
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex items-center justify-center bg-graphite-900 px-6 py-16 lg:-ml-10 lg:py-20">
          <CutPanel alt={h.caption} />
        </div>
      </div>
    </section>
  );
}
