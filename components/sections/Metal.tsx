import type { Dictionary } from "@/content/types";
import { Section } from "@/components/ui/Section";
import { SectionLabelCard } from "@/components/ui/SectionLabelCard";
import { ContentCard } from "@/components/ui/ContentCard";
import { CardGrid } from "@/components/ui/CardGrid";
import { Rosette } from "@/components/ornaments/Rosette";
import { FenceIcon, GateIcon, ScreenIcon } from "@/components/ui/icons";

const ICONS = [FenceIcon, GateIcon, ScreenIcon];

interface MetalProps {
  dict: Dictionary;
}

export function Metal({ dict }: MetalProps) {
  const m = dict.metal;

  return (
    <Section id="metal">
      <p className="eyebrow mb-6">{m.eyebrow}</p>
      <CardGrid
        label={
          <SectionLabelCard
            title={m.labelTitle}
            text={m.labelText}
            icon={<Rosette className="h-full w-full" />}
          />
        }
      >
        {m.cards.map((card, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <ContentCard
              key={card.title}
              icon={<Icon className="h-5 w-5" />}
              title={card.title}
              description={card.description}
              href={card.href}
              linkLabel={card.linkLabel}
            />
          );
        })}
      </CardGrid>
    </Section>
  );
}
