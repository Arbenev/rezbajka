import { Container } from '@/components/ui/container'
import { useLanguage } from '@/i18n/LanguageContext'
import { Mail, MessageCircle, Send } from 'lucide-react'

const SERVICE_HREFS = ['#services', '#services', '#services', '#services']
const COMPANY_HREFS = ['#cases', '#process', '#testimonials', '#faq']

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="relative border-t border-white/10">
      <Container className="py-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#FA93FA] via-[#C967E8] to-[#983AD6]">
                <span className="text-sm font-extrabold text-white">A</span>
              </span>
              <span className="font-display text-[15px] font-bold tracking-tight text-white">
                Akround <span className="text-white/50">PR</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">{t.footer.description}</p>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wide text-white/40 uppercase">{t.footer.servicesLabel}</p>
            <ul className="mt-4 flex flex-col gap-3">
              {t.footer.serviceLinks.map((label, i) => (
                <li key={label}>
                  <a href={SERVICE_HREFS[i]} className="text-sm text-white/65 transition-colors hover:text-white">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wide text-white/40 uppercase">{t.footer.companyLabel}</p>
            <ul className="mt-4 flex flex-col gap-3">
              {t.footer.companyLinks.map((label, i) => (
                <li key={label}>
                  <a href={COMPANY_HREFS[i]} className="text-sm text-white/65 transition-colors hover:text-white">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div id="contact-footer">
            <p className="text-xs font-semibold tracking-wide text-white/40 uppercase">{t.footer.contactsLabel}</p>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <a
                  href="mailto:hello@akroundpr.rs"
                  className="flex items-center gap-2.5 text-sm text-white/65 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.75} />
                  hello@akroundpr.rs
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center gap-2.5 text-sm text-white/65 transition-colors hover:text-white"
                >
                  <Send className="h-4 w-4" strokeWidth={1.75} />
                  Telegram
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center gap-2.5 text-sm text-white/65 transition-colors hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Akround PR. {t.footer.copyright}
          </p>
          <p className="text-xs text-white/40">{t.footer.location}</p>
        </div>
      </Container>
    </footer>
  )
}
