# Akround PR — лендинг

Лендинг для Akround PR: автоматизация бизнес-процессов на n8n и ИИ, интеграции и
разработка сайтов на заказ для малого и среднего бизнеса в Сербии.

## Стек

- React 19 + TypeScript + Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- `motion/react` — анимации и скролл-эффекты
- `hls.js` — HLS-видео в hero-секции (лениво подгружается через `import()`)
- `react-use-measure`, `clsx`, `tailwind-merge`, `lucide-react`

## Разработка

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # проверка типов + продакшн-сборка
npm run lint     # oxlint
```

## Структура

```
src/
  components/       # секции лендинга (Hero, Services, Cases, ...)
  components/ui/     # переиспользуемые UI-примитивы (GlassCard, CtaButton, ...)
  hooks/             # use-hls-video — HLS с mp4-фолбэком
  i18n/              # переводы (ru/sr-Latn) и LanguageContext
  lib/               # утилиты (cn)
```

## Мультиязычность

Два языка: русский (`ru`) и сербский латиницей (`sr`). Язык определяется по
`navigator.language` при первом визите, дальше хранится в `localStorage`.
Переключатель — в шапке сайта. Все строки лежат в `src/i18n/translations.ts`.

## Деплой в Docker на VPS

```bash
docker compose up -d --build
# сайт будет на http://<ip-сервера>:8080
```

Или вручную:

```bash
docker build -t akround-landing .
docker run -d --restart unless-stopped -p 8080:80 akround-landing
```

Собирается multi-stage: Node собирает продакшн-бандл, отдаёт его nginx
(`nginx.conf` — SPA fallback, gzip, кеширование `/assets`). Перед сервером
поставьте свой reverse-proxy (Caddy/Traefik/nginx) с TLS на 80/443 и
проксируйте на порт 8080 контейнера.

## Что нужно заменить перед запуском в продакшн

- `hello@akroundpr.rs` и ссылки на Telegram/WhatsApp в футере и финальном CTA —
  на реальные контакты компании.
- Кейсы в разделе «Кейсы» и отзывы в разделе «Отзывы» — сейчас это
  репрезентативные примеры-заглушки, замените на реальные проекты Akround PR.
- Fallback-видео `/_videos/v1/f0c78f536d5f21a047fb7792723a36f9d647daa1` должно
  быть выложено в `public/_videos/v1/...` (или на CDN) — сейчас в репозитории
  этого файла нет.
