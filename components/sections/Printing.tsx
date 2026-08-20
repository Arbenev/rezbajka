import type { Dictionary } from "@/content/types";
import { Section } from "@/components/ui/Section";
import { SectionLabelCard } from "@/components/ui/SectionLabelCard";
import { ContentCard } from "@/components/ui/ContentCard";
import { CardGrid } from "@/components/ui/CardGrid";
import { TreeOfLife } from "@/components/ornaments/TreeOfLife";
import { BoxIcon, LampIcon, FigureIcon } from "@/components/ui/icons";

const ICONS = [BoxIcon, LampIcon, FigureIcon];

interface PrintingProps {
  dict: Dictionary;
}

export function Printing({ dict }: PrintingProps) {
  const p = dict.printing;

  return (
    <Section id="printing">
      <p className="eyebrow mb-6">{p.eyebrow}</p>
      <CardGrid
        label={
          <SectionLabelCard
            title={p.labelTitle}
            text={p.labelText}
            icon={<TreeOfLife className="h-full w-full" />}
          />
        }
      >
        {p.categories.map((cat, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <ContentCard
              key={cat.title}
              icon={<Icon className="h-5 w-5" />}
              title={cat.title}
              description={cat.description}
              chips={cat.examples}
              href={cat.href}
              linkLabel={cat.linkLabel}
            />
          );
        })}
      </CardGrid>
    </Section>
  );
}
