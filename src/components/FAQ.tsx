"use client";

import { useState } from "react";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { IconChevronDown } from "./icons";

const ITEMS = [
  {
    q: "Вы сами режете и печатаете?",
    a: "Нет, мы только проектируем файлы. Резку и печать вы заказываете у своей мастерской или в нашем партнёрском списке — присылаем контакты проверенных исполнителей по запросу.",
  },
  {
    q: "В каком формате приходит готовый файл?",
    a: "Для лазерной резки — DXF или AI/SVG под ваш станок. Для 3D печати — STL или OBJ, при необходимости разбитый на детали под объём принтера.",
  },
  {
    q: "Сколько стоит разработка эскиза?",
    a: "Зависит от сложности и размера — забор с орнаментом и мини-фигурка стоят по-разному. Присылайте референсы в форме ниже, и мы вернёмся с точной оценкой в течение дня.",
  },
  {
    q: "Можно ли внести правки после эскиза?",
    a: "Да, правки на этапе эскиза бесплатны и без лимита по количеству — важно, чтобы итоговый файл совпал с тем, что вы себе представляли.",
  },
  {
    q: "Сделаете фигурку по фотографии?",
    a: "Да, это одно из любимых направлений — присылайте фото человека, питомца или персонажа, и мы предложим стилизацию с лёгким мультяшным преувеличением.",
  },
  {
    q: "Работаете ли с мастерскими на постоянной основе?",
    a: "Да, у нас есть формат абонемента для мастерских — фиксированное количество эскизов в месяц по льготной цене и приоритет в очереди.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 lg:px-10">
        <SectionHeading
          kicker="Вопросы"
          title="Частые вопросы"
          align="center"
        />

        <div className="glass-strong mt-12 divide-y divide-white/40 rounded-[1.5rem]">
          {ITEMS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <Reveal key={item.q} delay={i * 0.03}>
                <div>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-8"
                  >
                    <span className="font-display text-base font-semibold sm:text-lg">
                      {item.q}
                    </span>
                    <IconChevronDown
                      className={`h-4 w-4 shrink-0 text-ink-soft transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 text-sm leading-relaxed text-ink-soft sm:px-8">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
