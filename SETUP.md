# Lebedin Kofman: сайт на Astro + TinaCMS + Cloudflare

Повна інструкція для команди: `docs/team-guide.html` (українською) і `docs/team-guide-en.html` (англійською). Тут коротка технічна версія.

## Як це працює

Tina CMS (адмінка) → GitHub (коміт) → Cloudflare (збирає й публікує сайт приблизно за хвилину).

| Шлях | Що це |
|---|---|
| `content/home/home.json` | Тексти головної. Їх змінює адмінка |
| `content/site/site.json` | Телефон, меню, футер, офіси |
| `content/posts/*.md` | Статті блогу (`/blog/`). Їх створює адмінка |
| `public/uploads/` | Фото з медіатеки Tina. Усі фото контенту мають лежати тут |
| `tina/collections/*.ts` | Поля, які бачить адмінка |
| `src/components/*.astro` | Верстка: секції, шапка, форма, анімації |
| `src/styles/global.css` | Дизайн-токени, стилі, адаптив, анімації |
| `wrangler.jsonc` | Налаштування Cloudflare Workers |

## Запуск локально

Потрібні Node.js 22 і GitHub Desktop.

```bash
npm install
npm run dev
```

- Сайт: http://localhost:4321
- Адмінка: http://localhost:4321/admin
- Після Save: GitHub Desktop → Summary → Commit → Push. Cloudflare оновить сайт сам.

## Хостинг на Cloudflare

1. Cloudflare → Workers & Pages → Create → Import a repository → виберіть репозиторій.
2. Build command: `npm run build`. Deploy command: `npx wrangler deploy` (зазвичай підставляється сам).
3. Змінні (Settings → Variables and Secrets, для збірки):
   - `PUBLIC_TINA_CLIENT_ID`: Client ID з Tina Cloud
   - `TINA_TOKEN`: Read-only token з Tina Cloud
   - `PUBLIC_WEB3FORMS_KEY`: ключ з web3forms.com (на нього приходять заявки)
   - `SITE_URL`: адреса сайту, наприклад `https://lebedinkofman.com`
   - `NODE_VERSION`: `22`
   - `ALLOW_INDEXING`: `true` додавайте тільки на бойовому сайті клієнта. Без цієї змінної сайт закритий від Google (тестовий режим).
4. Tina Cloud → Site URLs: додайте адресу Cloudflare.
5. Домен: Workers & Pages → проєкт → Settings → Domains & Routes → Add → Custom domain.

Cloudflare сам ставить змінну `WORKERS_CI`. За нею `astro.config.mjs` вмикає адаптер Cloudflare; локально працює адаптер Node.

## Форма заявок

- Є `PUBLIC_WEB3FORMS_KEY`: заявки йдуть у Web3Forms і приходять листом на пошту, привʼязану до ключа. Після відправки замість полів зʼявляється повідомлення «дякуємо» (тексти: адмінка → Homepage → 9. Contact form). Без JavaScript браузер переходить на `/thanks`.
- Ключа немає: форма працює через Netlify Forms (якщо сайт на Netlify).

## Блог

Адмінка → **Blog posts** → **Add file**. Заголовок стає адресою статті (`/blog/<назва>/`). Поля: опис, дата, обкладинка, текст із заголовками, списками, посиланнями й фото. Перемикач **Draft** ховає статтю з сайту. Після Save Cloudflare перезбирає сайт, і стаття з'являється на `/blog/` приблизно за 2 хвилини.

Новий тип контенту (наприклад, кейси чи команда) додається так само: колекція в `tina/collections/`, завантажувач у `src/lib/data.ts`, острів у `src/lib/islands.ts`, сторінки в `src/pages/`.

## Індексація в Google

За замовчуванням кожен сайт закритий від пошуковиків: у сторінках є `<meta name="robots" content="noindex, nofollow">`, а всі файли (сторінки, фото, `/admin`) віддаються із заголовком `X-Robots-Tag: noindex, nofollow`. Так тестові адреси (`*.workers.dev`) не потрапляють у Google.

Запуск на домені клієнта: додайте `ALLOW_INDEXING` = `true` і `SITE_URL` у Build variables, перезберіть сайт і додайте домен у Google Search Console.

## Нотатки

- `scripts/fix-tina-paths.mjs` обходить баг Tina з пробілом у шляху до папки (наприклад, «Law firm»). Скрипт запускається автоматично після `npm install`.
- Нове поле в `tina/collections` комітьте разом із `tina/tina-lock.json`.
- Фото контенту тримайте в `public/uploads/`. Файли поза цією папкою не завантажаться в онлайн-адмінці.
- Ключі зберігайте тільки в налаштуваннях хостингу або в `.env`, ніколи не в git.
