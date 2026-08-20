# Резбайка

Лендинг мастерской дизайн-файлов для лазерной резки и 3D печати.

## Стек

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- Framer Motion

## Разработка

```bash
npm install
npm run dev
```

## Продакшн-сборка

```bash
npm run build
node .next/standalone/server.js
```

## Docker

Образ собирается в несколько стадий и запускает Next.js в режиме `standalone`.

```bash
docker compose up -d --build
```

Сайт будет доступен на порту `3000`. На VPS поставьте перед контейнером
реверс-прокси (nginx / Caddy / Traefik) для HTTPS и домена.

## Что нужно донастроить перед продакшном

- Контакты (телефон, e-mail, Telegram, WhatsApp) в `Navbar.tsx`, `Hero.tsx`,
  `ContactForm.tsx`, `Footer.tsx` — сейчас плейсхолдеры.
- Приём заявок в `ContactForm.tsx` — форма сейчас только показывает
  подтверждение на клиенте, нужно подключить отправку (API-роут,
  Telegram-бот или сторонний сервис).
- Реальные фото/рендеры вместо иллюстративных SVG-иконок в портфолио.
