import siteConfig from '../../site.config.json';

export const site = siteConfig;

/**
 * A value is "set" when it's a non-empty string and not still a placeholder
 * (e.g. "{{FULL_NAME}}"). Used to hide buttons / links / media until the
 * owner fills in the real value in site.config.json.
 */
export function has(value: string | null | undefined): boolean {
  if (!value) return false;
  if (typeof value !== 'string') return true;
  if (value.trim() === '') return false;
  if (value.includes('{{')) return false;
  return true;
}

/**
 * Resolve an asset path from site.config.json against the Astro base path,
 * so things like `/resume.pdf` keep working on GitHub Pages project sites.
 * Full URLs are passed through untouched.
 */
export function asset(path: string | null | undefined): string {
  if (!path || !has(path)) return '';
  if (/^https?:\/\//i.test(path)) return path;
  const base = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');
  return base + path.replace(/^\//, '');
}

/**
 * Resolve an external URL. If someone pastes "linkedin.com/in/foo" without a
 * scheme, we prepend "https://" so the browser doesn't treat it as a relative
 * path (which would produce localhost:4321/linkedin.com/...).
 */
export function url(value: string | null | undefined): string {
  if (!has(value)) return '';
  if (/^https?:\/\//i.test(value)) return value;
  return 'https://' + value;
}
