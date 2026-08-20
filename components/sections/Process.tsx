import type { Dictionary } from "@/content/types";
import { Section, SectionHead } from "@/components/ui/Section";

interface ProcessProps {
  dict: Dictionary;
}

export function Process({ dict }: ProcessProps) {
  const p = dict.process;

  return (
    <Section id="process">
      <div className="flex flex-col gap-12">
        <SectionHead eyebrow={p.eyebrow} title={p.title} lede={p.lede} />

        <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="pointer-events-none absolute inset-x-0 top-6 hidden h-px bg-rule lg:block" aria-hidden="true" />
          {p.steps.map((step) => (
            <li key={step.number} className="relative flex flex-col gap-3">
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-copper-fill bg-paper font-display text-sm font-bold text-copper-ink">
                {step.number}
              </div>
              <h3 className="font-display text-base font-600">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{step.description}</p>
              <p className="mt-auto pt-1 text-xs font-medium uppercase tracking-wide text-copper-ink">
                {step.duration}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
