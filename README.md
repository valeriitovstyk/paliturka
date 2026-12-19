# Палітурня — сайт палітурної майстерні у Львові

Статичний сайт на [Astro](https://astro.build). Зараз його можна розмістити на GitHub Pages, а пізніше перенести на сервер з бекендом і базою, не переписуючи сторінки.

## Запуск

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # готовий сайт у dist/
```

Потрібен Node 22 або новіший.

## Що де лежить

```
src/
  data/site.ts        назва, адреса, контакти, години; showSkinSwitcher — перемикач скінів
  data/services.ts    каталог послуг і ціни (згодом — таблиця в базі)
  data/skins.ts       три скіни: тексти першого екрана, ілюстрації; defaultSkin
  lib/content.ts      шар доступу до даних: компоненти беруть дані тільки звідси
  lib/order-form.ts   перевірка і надсилання форми заявки
  components/         SkinBar, Header, Hero, Services, Process, Contact, Footer
  layouts/Base.astro  <head>, шрифти, вибір скіна до першого малювання
  styles/base.css     сітка й компоненти на токенах
  styles/skins.css    кольори, шрифти й форми кожного скіна: [data-skin="tram|morning|gazette"]
public/
  illustrations/      ілюстрації з концепцій 01, 04, 05
  favicon.svg
.github/workflows/deploy.yml   автоматичне розгортання на GitHub Pages
```

## Скіни

Головний — «Акварельний Львів» (`watercolor`). Він, «Гербарій» і «Книжкова аристократія» мають власну артдирекцію й окремі файли стилів у `src/styles/themes/`:
`watercolor`, `botanic`, `aristocrat`; «Вечірня вітрина» (`evening`) і три перші скіни описані в `src/styles/skins.css`.
Їхні шрифти підключено локально (WOFF2 з @fontsource). Ілюстрації, яких ще бракує, і промпти до них описано в `docs/ASSETS.md`:
досить покласти файл із вказаною назвою в `public/illustrations/…`, і тема покаже його сама.
Перемикач — службова кнопка «Вигляд сайту» в лівому нижньому куті; її можна сховати до маленької точки.

- `tram` — 01 «За рогом, у Львові», `morning` — 04 «Кава й чистий аркуш», `gazette` — 05 «Львівська книжкова газета».
- Відвідувач перемикає скін угорі сторінки; вибір запам’ятовується в браузері. Посилання на конкретний скін: `?skin=gazette`.
- Новий скін: додайте запис у `src/data/skins.ts` і блок `html[data-skin="…"]` у `src/styles/skins.css`.
- Лишити один скін: `showSkinSwitcher: false` і потрібний `defaultSkin`.

## Що треба заповнити (TODO)

Усі заглушки позначені `TODO(клієнт)` у коді:

- `src/data/site.ts`: назва (зараз робоча — «Палітурня»), вулиця й район, пошта, телефон, Instagram, години роботи.
- `src/data/services.ts`: справжні ціни (усі теперішні — припущення).
- Фото майстерні й робіт: ілюстрації концептуальні; згодом їх можна замінити фото (у `src/data/skins.ts`).
- `public/share.jpg`: картинка для посилань у соцмережах (1200×630).

## Розгортання на GitHub Pages

1. Створіть репозиторій на GitHub і завантажте туди цю папку.
2. У репозиторії відкрийте Settings → Pages → Source і виберіть «GitHub Actions».
3. Після кожного push у `main` сайт збирається і публікується сам.
4. Форма заявки: зареєструйтесь у сервісі форм (Formspree, Basin тощо) і додайте адресу, яку він дасть, у Settings → Secrets and variables → Actions → Variables як `PUBLIC_ORDER_ENDPOINT`. Поки цієї змінної немає, форма відкриває поштову програму відвідувача.

## Перехід на бекенд і базу

Архітектуру зроблено так, щоб змінювалось мінімум:

1. **Сервер:** `npm i @astrojs/node` і в `astro.config.mjs` додайте `adapter: node({ mode: 'standalone' })`. Сторінки можуть лишатися статичними (`prerender`), а серверними стануть тільки API-маршрути.
2. **База:** наприклад, PostgreSQL з Drizzle ORM. Таблиці повторюють типи з `src/data/*.ts`:
   - `services (id, title, text, for_whom, price, sort)`
   - `orders (id, name, contact, service_id, message, status, created_at)`
3. **Дані:** у `src/lib/content.ts` замініть повернення статичних масивів на запити до бази. Компоненти лишаються як є.
4. **Заявки:** додайте `src/pages/api/orders.ts` (POST, з `export const prerender = false`), а `PUBLIC_ORDER_ENDPOINT` поставте `/api/orders`. Форма вже надсилає `FormData` і чекає JSON-відповідь.
5. Згодом можна додати адмінку (`/admin`) для цін і заявок.
