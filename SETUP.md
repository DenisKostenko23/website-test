# Lebedin Kofman: сайт на Astro + TinaCMS + Netlify

Повна інструкція для команди з картинками й поясненнями: `docs/team-guide.html` (відкрийте в браузері). Тут коротка технічна версія.

## Як це працює

Tina CMS (адмінка) → GitHub (коміт) → Netlify (збирає й публікує сайт приблизно за хвилину).

| Шлях | Що це |
|---|---|
| `content/home/home.json` | Тексти головної. Їх змінює адмінка |
| `content/site/site.json` | Телефон, меню, футер, офіси |
| `tina/collections/*.ts` | Поля, які бачить адмінка |
| `src/components/*.astro` | Верстка: секції, шапка, форма, анімації |
| `src/styles/global.css` | Дизайн-токени, стилі, адаптив, анімації |
| `netlify.toml` | Команда збірки на Netlify |

## Запуск локально

Потрібні Node.js 22 і GitHub Desktop.

```bash
npm install
npm run dev
```

- Сайт: http://localhost:4321
- Адмінка: http://localhost:4321/admin. Натисніть Enter Edit Mode, клікніть текст, змініть його й натисніть Save.
- Після Save: GitHub Desktop → Summary → Commit → Push. Netlify оновить сайт сам.

## Запуск онлайн (новий проєкт або доробка поточного)

1. Netlify: Add new project → Import from GitHub → репозиторій → Deploy. Налаштування беруться з `netlify.toml`.
2. Форма: Forms → Enable form detection, потім Trigger deploy. Сповіщення на пошту: Forms → Form notifications → Email.
3. Tina Cloud: на app.tina.io створіть проєкт із репозиторію, скопіюйте Client ID і Read-only token.
4. Netlify → Environment variables: `PUBLIC_TINA_CLIENT_ID` і `TINA_TOKEN`.
5. У `netlify.toml` замініть `npm run build:local` на `npm run build`, потім Commit і Push. Робіть це тільки після кроку 4, інакше збірка впаде.
6. Клієнт: Tina Cloud → Collaborators → Invite. Клієнт редагує на `https://<сайт>/admin`, і кожен Save сам створює коміт.
7. Домен: Netlify → Domain management → Add a domain. Пароль знімається в Access & security.

## Нотатки

- `scripts/fix-tina-paths.mjs` обходить баг Tina з пробілом у шляху до папки (наприклад, «Law firm»). Скрипт запускається автоматично після `npm install`.
- Нове поле в `tina/collections` комітьте разом із `tina/tina-lock.json`.
- Анімації вимкнені в адмінці Tina і для людей з увімкненим Reduce motion (див. `src/components/Motion.astro`).
- Ключі зберігайте тільки в Netlify або в `.env`, ніколи не в git.
