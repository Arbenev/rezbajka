"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import {
  IconDeer,
  IconFence,
  IconFigure,
  IconFox,
  IconGate,
  IconGiftBox,
  IconLamp,
  IconOrganizer,
  IconOwl,
  IconVase,
} from "./icons";
import type { ComponentType, SVGProps } from "react";

type Category = "Заборы и ворота" | "Интерьер" | "Фигурки" | "Упаковка";

const CATEGORIES: Category[] = [
  "Заборы и ворота",
  "Интерьер",
  "Фигурки",
  "Упаковка",
];

type Work = {
  title: string;
  category: Category;
  format: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  tint: string;
};

const WORKS: Work[] = [
  {
    title: "Ворота «Лисья опушка»",
    category: "Заборы и ворота",
    format: "DXF · лазерная резка",
    icon: IconGate,
    tint: "bg-amber-soft/70 text-amber-dark",
  },
  {
    title: "Панель «Утренний туман»",
    category: "Заборы и ворота",
    format: "DXF · лазерная резка",
    icon: IconFence,
    tint: "bg-sage-soft/70 text-sage",
  },
  {
    title: "Калитка «Совиный дозор»",
    category: "Заборы и ворота",
    format: "AI · лазерная резка",
    icon: IconOwl,
    tint: "bg-rust/10 text-rust",
  },
  {
    title: "Ваза «Полевой узор»",
    category: "Интерьер",
    format: "STL · 3D печать",
    icon: IconVase,
    tint: "bg-sage-soft/70 text-sage",
  },
  {
    title: "Светильник «Лунная поляна»",
    category: "Интерьер",
    format: "STL · 3D печать",
    icon: IconLamp,
    tint: "bg-amber-soft/70 text-amber-dark",
  },
  {
    title: "Органайзер «Кабинет лесника»",
    category: "Интерьер",
    format: "OBJ · 3D печать",
    icon: IconOrganizer,
    tint: "bg-rust/10 text-rust",
  },
  {
    title: "Фигурка «Портрет с юмором»",
    category: "Фигурки",
    format: "STL · 3D печать",
    icon: IconFigure,
    tint: "bg-amber-soft/70 text-amber-dark",
  },
  {
    title: "Талисман «Хитрый лис»",
    category: "Фигурки",
    format: "STL · 3D печать",
    icon: IconFox,
    tint: "bg-sage-soft/70 text-sage",
  },
  {
    title: "Талисман «Благородный олень»",
    category: "Фигурки",
    format: "STL · 3D печать",
    icon: IconDeer,
    tint: "bg-rust/10 text-rust",
  },
  {
    title: "Коробка «Свадебный презент»",
    category: "Упаковка",
    format: "STL · 3D печать",
    icon: IconGiftBox,
    tint: "bg-amber-soft/70 text-amber-dark",
  },
];

export function Portfolio() {
  const [active, setActive] = useState<Category | "Все">("Все");

  const filtered = useMemo(
    () => (active === "Все" ? WORKS : WORKS.filter((w) => w.category === active)),
    [active]
  );

  return (
    <section id="portfolio" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            kicker="Портфолио"
            title="Немного примеров нашего почерка"
            description="Реальные проекты пока собираем в галерею — а пока показываем стиль и подход на характерных эскизах."
          />

          <div className="flex flex-wrap gap-2">
            {(["Все", ...CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  active === cat
                    ? "glass-dark text-cream"
                    : "glass-soft text-ink-soft hover:text-ink"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((work) => (
              <motion.article
                layout
                key={work.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="glass-convex group overflow-hidden rounded-[1.5rem]"
              >
                <div
                  className={`flex h-48 items-center justify-center ${work.tint}`}
                >
                  <work.icon className="h-20 w-20 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3" />
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-white/50 p-5">
                  <div>
                    <p className="font-display text-base font-semibold leading-snug">
                      {work.title}
                    </p>
                    <p className="mt-1 text-xs text-ink-soft">{work.format}</p>
                  </div>
                  <span className="glass-soft shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold text-ink-soft">
                    {work.category}
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
