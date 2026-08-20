import type { Dictionary } from "@/content/types";
import { Section, SectionHead } from "@/components/ui/Section";
import { PanelStrip } from "@/components/story/PanelStrip";

interface StoryProps {
  dict: Dictionary;
}

export function Story({ dict }: StoryProps) {
  const s = dict.story;

  return (
    <Section id="story">
      <div className="flex flex-col gap-10">
        <SectionHead eyebrow={s.eyebrow} title={s.title} lede={s.intro} />

        <PanelStrip panels={s.panels} hint={s.stripHint} />

        <div className="flex flex-col gap-6 border-t border-rule pt-8">
          <p className="eyebrow">{s.factsTitle}</p>
          <div className="grid gap-6 sm:grid-cols-3">
            {s.facts.map((f) => (
              <div key={f.label} className="flex flex-col gap-1">
                <p className="num text-2xl font-bold text-ink">{f.value}</p>
                <p className="text-sm text-muted">{f.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
