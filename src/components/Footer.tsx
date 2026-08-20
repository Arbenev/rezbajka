import { IconMail, IconSpark, IconTelegram, IconWhatsapp } from "./icons";

const NAV = [
  { href: "#services", label: "Услуги" },
  { href: "#process", label: "Как мы работаем" },
  { href: "#portfolio", label: "Портфолио" },
  { href: "#audience", label: "Для кого" },
  { href: "#reviews", label: "Отзывы" },
  { href: "#faq", label: "Вопросы" },
];

export function Footer() {
  return (
    <footer className="glass-dark relative text-cream">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-10">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-cream/90 text-ink">
                <IconSpark className="h-4 w-4" />
              </span>
              <span className="font-display text-xl font-semibold tracking-tight">
                Резбайка
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
              Мастерская дизайн-файлов для лазерной резки и 3D печати.
              Придумываем эскизы — режете и печатаете вы, вашими руками или
              руками ваших партнёров.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cream/40">
              Навигация
            </p>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-cream/75 transition-colors hover:text-cream"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cream/40">
              Связаться
            </p>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href="mailto:hello@rezbajka.ru"
                  className="inline-flex items-center gap-2 text-sm text-cream/75 transition-colors hover:text-cream"
                >
                  <IconMail className="h-4 w-4" />
                  hello@rezbajka.ru
                </a>
              </li>
              <li>
                <a
                  href="https://t.me/rezbajka"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-cream/75 transition-colors hover:text-cream"
                >
                  <IconTelegram className="h-4 w-4" />
                  Telegram
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/79990000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-cream/75 transition-colors hover:text-cream"
                >
                  <IconWhatsapp className="h-4 w-4" />
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-cream/10 pt-6 text-xs text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Резбайка. Все права защищены.</p>
          <p>Сделано с уважением к станкам и капелькой сказки</p>
        </div>
      </div>
    </footer>
  );
}
