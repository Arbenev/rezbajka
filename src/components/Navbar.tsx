"use client";

import { useEffect, useState } from "react";
import { Button } from "./Button";
import { IconClose, IconMenu, IconSpark } from "./icons";

const LINKS = [
  { href: "#services", label: "Услуги" },
  { href: "#portfolio", label: "Портфолио" },
  { href: "#audience", label: "Для кого" },
  { href: "#reviews", label: "Отзывы" },
  { href: "#faq", label: "Вопросы" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass-soft border-b border-white/40"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-10">
        <a href="#top" className="flex items-center gap-2 shrink-0">
          <span className="glass-dark grid h-9 w-9 place-items-center rounded-full text-cream">
            <IconSpark className="h-[18px] w-[18px]" />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight">
            Резбайка
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-ink/70 transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:+79990000000"
            className="text-sm font-semibold text-ink/70 hover:text-ink transition-colors"
          >
            +7 (999) 000-00-00
          </a>
          <Button href="#contact" size="md">
            Обсудить проект
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          className="glass grid h-10 w-10 place-items-center rounded-full text-ink lg:hidden"
        >
          {open ? (
            <IconClose className="h-5 w-5" />
          ) : (
            <IconMenu className="h-5 w-5" />
          )}
        </button>
      </nav>

      {open && (
        <div className="glass-strong border-t border-white/40 px-5 pb-8 pt-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-semibold text-ink/80 hover:bg-cream-soft hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-3">
            <a
              href="tel:+79990000000"
              className="text-sm font-semibold text-ink/70"
            >
              +7 (999) 000-00-00
            </a>
            <Button
              href="#contact"
              size="md"
              className="justify-center"
              onClick={() => setOpen(false)}
            >
              Обсудить проект
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
