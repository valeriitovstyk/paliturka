/**
 * Відомості про майстерню: одне джерело для всього сайту.
 *
 * TODO(клієнт): усе, що позначено `todo: true` або `assumed: true`, — заглушки.
 * Замініть на справжні дані. Коли з'явиться бекенд, цей файл стане
 * відповіддю API `GET /api/site` (див. src/lib/content.ts).
 */
export interface Hours {
  days: string;      // підпис для людей
  key: string;       // для system.js: mon, tue-fri, sat,sun ...
  time: string;
}

export interface SiteInfo {
  name: string;
  nameIsAssumed: boolean;
  tagline: string;
  city: string;
  /** Вулиця і район, без номера будинку. null = ще не відомо. */
  street: string | null;
  district: string | null;
  email: string;
  /** null = телефон ще не дали; на сторінці його тоді немає. */
  phone: string | null;
  instagram: string | null;
  timezone: string;
  hours: Hours[];
  hoursAssumed: boolean;
  /** Куди форма надсилає заявку. Порожньо = mailto. */
  orderEndpoint: string;
  /** Показувати відвідувачам перемикач скінів. */
  showSkinSwitcher: boolean;
}

export const site: SiteInfo = {
  name: 'Палітурня',          // TODO(клієнт): робоча назва з брифу
  nameIsAssumed: true,
  tagline: 'Палітурна майстерня у Львові',
  city: 'Львів',
  street: null,               // TODO(клієнт): напр. «вулиця Лесі Українки»
  district: null,             // TODO(клієнт): напр. «Старе місто»
  email: 'hello@paliturnia.example', // TODO(клієнт): справжня пошта
  phone: null,                // TODO(клієнт)
  instagram: null,            // TODO(клієнт)
  timezone: 'Europe/Kyiv',
  hours: [
    { days: 'Будні', key: 'mon-fri', time: '10:00–19:00' },
    { days: 'Субота', key: 'sat', time: '11:00–16:00' },
    { days: 'Неділя', key: 'sun', time: 'Вихідний' },
  ],
  hoursAssumed: true,         // TODO(клієнт): справжні години
  orderEndpoint: import.meta.env.PUBLIC_ORDER_ENDPOINT ?? '',
  showSkinSwitcher: true,     // перемикач для відвідувачів; false — один скін (defaultSkin)
};
