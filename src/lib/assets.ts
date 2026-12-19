/**
 * Optional theme pictures. A component asks for a file under public/ and gets its URL only if the
 * file is there at build time, so a theme can name the pictures it wants (see docs/ASSETS.md) and
 * show them as soon as they are added, without code changes.
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export function asset(path: string): string | null {
  return existsSync(join(process.cwd(), 'public', path)) ? `${base}${path}` : null;
}
