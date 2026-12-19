/**
 * Скіни: «Вечірня вітрина» (головний, з макета клієнта) і три з брифу «Палітурня — варіанти 01, 04, 05». Кожен має свої тексти першого екрана
 * та ілюстрацію; кольори й шрифти — у src/styles/skins.css під [data-skin="…"].
 */
export type SkinId = 'evening' | 'tram' | 'morning' | 'gazette';

export interface Skin {
  id: SkinId;
  number: string;
  name: string;
  short: string;
  mood: string;
  headline: string;
  lead: string;
  caption: string;
  illustration: string;
  illustrationAlt: string;
  /** Слово із заголовка, яке пишемо курсивом. */
  em?: string;
  /** Напис на головній кнопці, якщо інший, ніж типовий. */
  cta?: string;
}

export const skins: Skin[] = [
  {
    id: 'evening', number: '06', name: 'Вечірня вітрина', short: 'Вечір', mood: 'Мальована вітрина майстерні',
    headline: 'Книжки, які хочеться зберегти.', em: 'зберегти',
    lead: 'Ремонтуємо старі книжки, реставруємо сімейні видання, оправляємо дипломи, церковні книги й документи.',
    caption: 'Вітрина майстерні ввечері.',
    cta: 'Показати книжку',
    illustration: 'illustrations/evening/hero.webp',
    illustrationAlt: 'Освітлена вітрина палітурні ввечері: старий палітурний прес, полиці з книжками у шкіряних оправах, вивіска «Палітурня», мокра бруківка',
  },
  {
    id: 'tram', number: '01', name: 'За рогом, у Львові', short: 'Місто', mood: 'Ілюстрована міська історія',
    headline: 'Де книжки отримують нове життя.',
    lead: 'Палітурна майстерня у Львові. Бережемо те, що має значення: від улюбленої книжки до важливих документів.',
    caption: 'Між трамвайними коліями та книжковими історіями.',
    illustration: 'illustrations/tram.svg',
    illustrationAlt: 'Львівська вулиця з трамваєм, бруківкою і філіжанкою кави на столику',
  },
  {
    id: 'morning', number: '04', name: 'Кава й чистий аркуш', short: 'Ранок', mood: 'Світлий сучасний editorial',
    headline: 'Кожна книжка має свою історію.',
    lead: 'Допомагаємо зберегти її. Від сімейного видання до першого диплома — палітурні роботи у Львові.',
    caption: 'Добрі речі люблять увагу.',
    illustration: 'illustrations/morning.svg',
    illustrationAlt: 'Дві книжки в полотняних оправах і філіжанка кави на столі у світлі з вікна',
  },
  {
    id: 'gazette', number: '05', name: 'Львівська книжкова газета', short: 'Газета', mood: 'Редакційна ретро-естетика',
    headline: 'Добрі книжки не старіють.',
    lead: 'Львівська палітурна майстерня: відновлюємо книжки, оправляємо дипломи, дбаємо про церковні та архівні видання.',
    caption: 'Невеликі історії великого ремесла.',
    illustration: 'illustrations/gazette.svg',
    illustrationAlt: 'Гравюра: львівська вулиця з трамваєм і кавою на столику',
  },
];

export const defaultSkin: SkinId = 'evening';
