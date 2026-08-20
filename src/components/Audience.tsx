import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import {
  IconFence,
  IconFigure,
  IconGate,
  IconGiftBox,
} from "./icons";
import type { ComponentType, SVGProps } from "react";

const SEGMENTS: {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  text: string;
}[] = [
  {
    icon: IconFence,
    title: "Мастерским металлообработки",
    text: "Расширьте каталог узоров без своего дизайнера в штате. Присылаем готовые файлы под ваш формат и толщину металла — оптом и под конкретный заказ клиента.",
  },
  {
    icon: IconGate,
    title: "Владельцам частных домов",
    text: "Забор и ворота, которых больше нет ни у кого на улице — по фото участка, любимому животному или семейной шутке. Разработаем и подготовим файл под ваш станок.",
  },
  {
    icon: IconGiftBox,
    title: "Свадебным организаторам",
    text: "Именные боксы, декор для церемонии, сувениры гостям — с фирменным стилем свадьбы. Один эскиз тиражируется под любое количество пар.",
  },
  {
    icon: IconFigure,
    title: "Частным заказчикам",
    text: "Хотите фигурку в подарок с мультяшным сходством или брендированный предмет интерьера для дома и офиса — пришлите фото и пожелания, остальное сделаем мы.",
  },
];

export function Audience() {
  return (
    <section id="audience" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          kicker="Для кого"
          title="Работаем и с мастерскими, и с частными заказчиками"
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {SEGMENTS.map((seg, i) => (
            <Reveal key={seg.title} delay={i * 0.06}>
              <div className="glass flex h-full gap-5 rounded-[1.5rem] p-6 sm:p-7">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-amber-soft/70 text-amber-dark">
                  <seg.icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold tracking-tight">
                    {seg.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {seg.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
