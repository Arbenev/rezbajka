import type { Dictionary } from "@/content/types";
import { Section } from "@/components/ui/Section";
import { SectionLabelCard } from "@/components/ui/SectionLabelCard";
import { ContentCard } from "@/components/ui/ContentCard";
import { CardGrid } from "@/components/ui/CardGrid";
import { Rosette } from "@/components/ornaments/Rosette";
import { SparkIdeaIcon, GaugeCheckIcon, ShieldCheckIcon } from "@/components/ui/icons";

const ICONS = [SparkIdeaIcon, GaugeCheckIcon, ShieldCheckIcon];

interface WhyProps {
  dict: Dictionary;
}

export function Why({ dict }: WhyProps) {
  const w = dict.why;

  return (
    <Section id="why">
      <p className="eyebrow mb-6">{w.eyebrow}</p>
      <CardGrid
        label={
          <SectionLabelCard
            title={w.labelTitle}
            text={w.labelText}
            icon={<Rosette className="h-full w-full" />}
          />
        }
      >
        {w.points.map((point, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <ContentCard
              key={point.title}
              icon={<Icon className="h-5 w-5" />}
              title={point.title}
              description={point.description}
            />
          );
        })}
      </CardGrid>
    </Section>
  );
}
