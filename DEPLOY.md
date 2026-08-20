# Деплой на VPS

Два контейнера через Docker Compose: `app` (Next.js, порт наружу не
публикуется) и `caddy` (реверс-прокси, 80/443, автоматический TLS).

## Перед первым запуском

1. На сервере установлен Docker и плагин Compose (`docker compose version`
   должен отвечать).
2. A-запись домена указывает на IP сервера — Caddy получит сертификат
   Let's Encrypt автоматически при первом реальном заходе на домен, но для
   этого DNS должен уже резолвиться.
3. Порты 80 и 443 на сервере свободны и открыты в файрволе.

## Первый запуск

```bash
git clone https://github.com/Arbenev/rezbajka.git
cd rezbajka
cp .env.example .env
```

Откройте `.env` и заполните:

- `SITE_DOMAIN` — ваш домен, например `rezbajka.rs`
- `NEXT_PUBLIC_SITE_URL` — тот же домен со схемой: `https://rezbajka.rs`
- `FORM_ENDPOINT` — адрес Formspree (`https://formspree.io/f/xxxxxxx`) или
  Web3Forms (`https://api.web3forms.com/submit`)
- `FORM_ACCESS_KEY` — только для Web3Forms; для Formspree оставьте пустым

Запустите:

```bash
docker compose up -d --build
```

Первая сборка займёт пару минут. Проверьте состояние:

```bash
docker compose ps
docker compose logs -f app
```

`app` должен перейти в `healthy` — это значит `/api/health` отвечает.
Откройте сайт по домену: Caddy должен сам получить сертификат при первом
запросе (может занять до минуты).

## Обновление

```bash
git pull
docker compose up -d --build
```

Старый контейнер `app` останавливается только после того, как новый пройдёт
healthcheck, поэтому простоя между версиями практически нет.

## Проверка без домена

Пока DNS не настроен, приложение можно проверить напрямую на сервере:

```bash
docker compose exec app node -e "fetch('http://localhost:3000/api/health').then(r=>r.text()).then(console.log)"
```

## Диагностика

- **Caddy не получает сертификат**: `docker compose logs caddy` — обычно
  это DNS ещё не резолвится или порт 80/443 занят/закрыт файрволом.
- **`app` не переходит в healthy**: `docker compose logs app` — часто это
  забытая переменная в `.env` или ошибка сборки Next.js.
- **Заявки с формы не доходят**: проверьте `FORM_ENDPOINT`/`FORM_ACCESS_KEY`
  в `.env` и посмотрите `docker compose logs app` — при не настроенном
  `FORM_ENDPOINT` в проде `/api/lead` отвечает 503 и пишет об этом в лог,
  а не тратит заявки впустую.
