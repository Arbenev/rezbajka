"use client";

import { useState, type FormEvent } from "react";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import {
  IconArrowUpRight,
  IconCheck,
  IconMail,
  IconTelegram,
  IconWhatsapp,
} from "./icons";

const PROJECT_TYPES = [
  "Забор или ворота",
  "Предмет интерьера",
  "Фигурка на заказ",
  "Подарочная упаковка",
  "Другое",
];

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    // TODO: подключить к бэкенду / Telegram-боту приёма заявок.
    window.setTimeout(() => setStatus("sent"), 700);
  }

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <div>
            <SectionHeading
              kicker="Контакты"
              title="Расскажите, что задумали — вернёмся с эскизом"
              description="Опишите проект в паре предложений и приложите референсы, если есть. Обычно отвечаем в течение рабочего дня."
            />

            <Reveal delay={0.15}>
              <div className="mt-10 flex flex-col gap-3">
                <a
                  href="mailto:hello@rezbajka.ru"
                  className="inline-flex items-center gap-3 text-sm font-semibold text-ink transition-colors hover:text-amber-dark"
                >
                  <span className="glass grid h-10 w-10 place-items-center rounded-full">
                    <IconMail className="h-4 w-4" />
                  </span>
                  hello@rezbajka.ru
                </a>
                <a
                  href="https://t.me/rezbajka"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-sm font-semibold text-ink transition-colors hover:text-amber-dark"
                >
                  <span className="glass grid h-10 w-10 place-items-center rounded-full">
                    <IconTelegram className="h-4 w-4" />
                  </span>
                  @rezbajka в Telegram
                </a>
                <a
                  href="https://wa.me/79990000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-sm font-semibold text-ink transition-colors hover:text-amber-dark"
                >
                  <span className="glass grid h-10 w-10 place-items-center rounded-full">
                    <IconWhatsapp className="h-4 w-4" />
                  </span>
                  WhatsApp: +7 (999) 000-00-00
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="glass-strong rounded-[1.75rem] p-6 sm:p-9">
              {status === "sent" ? (
                <div className="flex min-h-[360px] flex-col items-center justify-center gap-4 text-center">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-sage-soft/80 text-sage">
                    <IconCheck className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-xl font-semibold">
                    Заявка отправлена
                  </h3>
                  <p className="max-w-sm text-sm text-ink-soft">
                    Спасибо! Мы посмотрим референсы и вернёмся с первыми
                    идеями эскиза в течение рабочего дня.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <label className="flex flex-col gap-2 text-sm font-semibold">
                    Имя
                    <input
                      required
                      name="name"
                      type="text"
                      placeholder="Как к вам обращаться"
                      className="glass-soft rounded-xl px-4 py-3 text-sm font-normal text-ink outline-none transition-colors focus:border-amber"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-sm font-semibold">
                    Телефон или Telegram
                    <input
                      required
                      name="contact"
                      type="text"
                      placeholder="+7 999 000-00-00 или @ник"
                      className="glass-soft rounded-xl px-4 py-3 text-sm font-normal text-ink outline-none transition-colors focus:border-amber"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-sm font-semibold sm:col-span-2">
                    Тип проекта
                    <select
                      name="type"
                      defaultValue={PROJECT_TYPES[0]}
                      className="glass-soft rounded-xl px-4 py-3 text-sm font-normal text-ink outline-none transition-colors focus:border-amber"
                    >
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex flex-col gap-2 text-sm font-semibold sm:col-span-2">
                    Расскажите о проекте
                    <textarea
                      required
                      name="message"
                      rows={4}
                      placeholder="Размер участка, стиль, любимые персонажи — всё, что поможет придумать эскиз"
                      className="resize-none glass-soft rounded-xl px-4 py-3 text-sm font-normal text-ink outline-none transition-colors focus:border-amber"
                    />
                  </label>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-amber px-7 py-3.5 text-sm font-semibold text-cream transition-all duration-300 hover:bg-amber-dark hover:-translate-y-0.5 disabled:opacity-60 sm:col-span-2"
                  >
                    {status === "sending" ? "Отправляем…" : "Отправить заявку"}
                    <IconArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
