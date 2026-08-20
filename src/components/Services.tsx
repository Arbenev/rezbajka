import { SectionHeading } from "./SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";
import {
  IconCheck,
  IconFence,
  IconFigure,
  IconGate,
  IconGiftBox,
  IconLamp,
  IconOrganizer,
  IconVase,
} from "./icons";
import type { ComponentType, SVGProps } from "react";

type Track = {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  tint: string;
  title: string;
  description: string;
  bullets: string[];
  items: { icon: ComponentType<SVGProps<SVGSVGElement>>; label: string }[];
};

const TRACKS: Track[] = [
  {
    icon: IconFence,
    tint: "bg-amber-soft/70 text-amber-dark",
    title: "Лазерная резка",
    description:
      "Индивидуальные панели заборов и ворот — под ваш участок, вкус и чувство юмора. Немного сказочно, всегда узнаваемо.",
    bullets: [
      "Эскиз с учётом стиля дома и участка",
      "Векторный файл DXF/AI, готовый к резке",
      "Проверка на технологичность под ваш станок",
    ],
    items: [
      { icon: IconFence, label: "Панели забора" },
      { icon: IconGate, label: "Ворота и калитки" },
    ],
  },
  {
    icon: IconVase,
    tint: "bg-sage-soft/70 text-sage",
    title: "3D печать",
    description:
      "Файлы для печати подарочной упаковки, предметов интерьера и фигурок персонажей — с мультяшным сходством и характером.",
    bullets: [
      "3D-модель, оптимизированная под FDM/SLA печать",
      "Проверка на прочность, поддержки и посадку деталей",
      "Файлы STL/OBJ + рекомендации по печати",
    ],
    items: [
      { icon: IconGiftBox, label: "Подарочная упаковка" },
      { icon: IconOrganizer, label: "Органайзеры" },
      { icon: IconLamp, label: "Светильники" },
      { icon: IconFigure, label: "Фигурки персонажей" },
    ],
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          kicker="Что мы делаем"
          title="Два направления, один почерк"
          description="Мы не режем и не печатаем сами — мы придумываем и готовим файл так, чтобы результат совпал с картинкой в вашей голове."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {TRACKS.map((track) => (
            <Reveal key={track.title} className="h-full">
              <article className="glass relative flex h-full flex-col rounded-[1.75rem] p-7 sm:p-9">
                <span
                  className={`grid h-14 w-14 place-items-center rounded-2xl ${track.tint}`}
                >
                  <track.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight">
                  {track.title}
                </h3>
                <p className="mt-3 text-ink-soft leading-relaxed">
                  {track.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {track.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ink/85 text-cream">
                        <IconCheck className="h-3 w-3" />
                      </span>
                      <span className="text-sm leading-relaxed text-ink/85">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>

                <RevealGroup className="mt-7 flex flex-wrap gap-2 border-t border-white/50 pt-6">
                  {track.items.map((item) => (
                    <RevealItem key={item.label}>
                      <span className="glass-soft inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold text-ink/80">
                        <item.icon className="h-4 w-4 text-ink/60" />
                        {item.label}
                      </span>
                    </RevealItem>
                  ))}
                </RevealGroup>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
