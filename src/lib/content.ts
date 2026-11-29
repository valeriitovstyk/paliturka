/**
 * Шар доступу до даних. Компоненти беруть дані тільки звідси, а не напряму з src/data.
 *
 * Зараз функції повертають статичні дані (сайт збирається в HTML для GitHub Pages).
 * Коли з'явиться база, міняється тільки цей файл, напр.:
 *   export async function getServices() { return db.select().from(services).orderBy(services.sort); }
 */
import { site, type SiteInfo } from '../data/site';
import { services, type Service } from '../data/services';
import { skins, defaultSkin, type Skin, type SkinId } from '../data/skins';

export async function getSite(): Promise<SiteInfo> { return site; }
export async function getServices(): Promise<Service[]> { return services; }
export async function getSkins(): Promise<{ skins: Skin[]; defaultSkin: SkinId }> { return { skins, defaultSkin }; }

/** Посилання на мапу: з вулицею — маршрут, з районом — район, з одним містом — нічого. */
export function mapLink(s: SiteInfo): { href: string; label: string } | null {
  const q = [s.street, s.district, s.city].filter(Boolean).join(', ');
  if (s.street) return { href: `https://www.openstreetmap.org/search?query=${encodeURIComponent(q)}`, label: 'Прокласти маршрут' };
  if (s.district) return { href: `https://www.openstreetmap.org/search?query=${encodeURIComponent(q)}`, label: 'Подивитися район' };
  return null;
}
