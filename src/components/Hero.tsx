"use client";

import { motion } from "framer-motion";
import { Button } from "./Button";
import { Reveal } from "./Reveal";
import { LaserScene } from "./LaserScene";
import { IconFox, IconSpark } from "./icons";

const TRUST = [
  "180+ файлов передано в работу",
  "Мастерские по всей России",
  "Эскиз за 2–4 дня",
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10 lg:px-10">
        <div>
          <Reveal>
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">
              <IconSpark className="h-3.5 w-3.5 text-amber" />
              Мастерская дизайн-файлов
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 font-display text-[2.5rem] font-medium leading-[1.08] tracking-tight text-balance sm:text-6xl lg:text-[3.75rem]">
              Заборы со сказкой.
              <br />
              Фигурки с характером.
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-soft sm:text-lg">
              Придумываем и прорисовываем файлы для лазерной резки и 3D
              печати — от ажурных ворот с лисой в узоре до фигурки, в
              которой узнают именно вас. Вы получаете готовый файл — резать
              и печатать можно хоть завтра.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Button href="#contact" size="lg" withArrow>
                Обсудить проект
              </Button>
              <a
                href="#portfolio"
                className="text-sm font-semibold text-ink underline decoration-amber/50 decoration-2 underline-offset-4 transition-colors hover:decoration-amber"
              >
                Посмотреть портфолио
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <dl className="mt-12 grid max-w-lg grid-cols-1 gap-4 border-t border-line pt-6 sm:grid-cols-3 sm:gap-2">
              {TRUST.map((item) => (
                <div key={item} className="flex items-start gap-2.5 sm:block">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber sm:hidden" />
                  <dd className="text-sm font-semibold leading-snug text-ink/80">
                    {item}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="relative">
          <div className="relative mx-auto aspect-[4/4.3] w-full max-w-md">
            <div className="glass-strong absolute inset-0 overflow-hidden rounded-[2rem]">
              <div className="flex h-full flex-col items-center justify-center gap-5 px-6 pb-24">
                <span className="glass-soft rounded-full px-4 py-1.5 text-xs font-semibold text-ink-soft">
                  Файл для лазерной резки
                </span>
                <LaserScene className="h-40 w-full text-ink/85 sm:h-48" />
                <div className="flex items-center gap-2">
                  {["DXF", "AI", "SVG"].map((fmt) => (
                    <span
                      key={fmt}
                      className="glass-soft rounded-full px-3 py-1 text-[11px] font-semibold text-ink-soft"
                    >
                      {fmt}
                    </span>
                  ))}
                </div>
              </div>
              <div className="glass-soft absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl px-4 py-3">
                <div>
                  <p className="font-display text-sm font-semibold">
                    Панель «Полночный дозор»
                  </p>
                  <p className="text-xs text-ink-soft">DXF · для ЧПУ и лазера</p>
                </div>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-amber-soft/80 text-amber-dark">
                  <IconSpark className="h-4 w-4" />
                </span>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="glass-strong absolute -right-6 -top-6 flex w-44 items-center gap-3 rounded-2xl px-4 py-3 sm:-right-10"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sage-soft/80 text-sage">
                <IconFox className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold leading-tight">
                  Фигурка на 3D печать
                </p>
                <p className="text-xs text-ink-soft">похож на 146%</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
              className="glass-dark absolute -bottom-6 -left-4 rounded-2xl px-4 py-3 text-cream sm:-left-8"
            >
              <p className="font-display text-2xl font-semibold leading-none">
                3–7
              </p>
              <p className="mt-1 text-xs text-cream/70">дней до файла</p>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
