import type { Lang } from './ui';

export const ROUTES = {
  home: { id: '/', en: '/en/' },
  services: { id: '/layanan/', en: '/en/services/' },
  work: { id: '/portofolio/', en: '/en/portfolio/' },
  contact: { id: '/kontak/', en: '/en/contact/' },
} as const;

export type RouteKey = keyof typeof ROUTES;

export function route(lang: Lang, key: RouteKey): string {
  return ROUTES[key][lang];
}

export function projectRoute(lang: Lang, slug: string): string {
  return lang === 'id' ? `/portofolio/${slug}/` : `/en/portfolio/${slug}/`;
}

/** Menyeragamkan path menjadi diawali dan diakhiri "/" */
export function normalizePath(pathname: string): string {
  let path = pathname.split('?')[0].split('#')[0];
  path = path.replace(/\/index\.html$/, '/');
  if (!path.startsWith('/')) path = `/${path}`;
  if (!path.endsWith('/')) path = `${path}/`;
  return path;
}

export function langFromPath(pathname: string): Lang {
  const path = normalizePath(pathname);
  return path === '/en/' || path.startsWith('/en/') ? 'en' : 'id';
}

/** Mengembalikan path padanan dalam bahasa lain untuk language switcher. */
export function alternatePath(pathname: string): string {
  const path = normalizePath(pathname);

  for (const key of Object.keys(ROUTES) as RouteKey[]) {
    if (ROUTES[key].id === path) return ROUTES[key].en;
    if (ROUTES[key].en === path) return ROUTES[key].id;
  }

  const idProject = path.match(/^\/portofolio\/([^/]+)\/$/);
  if (idProject) return `/en/portfolio/${idProject[1]}/`;

  const enProject = path.match(/^\/en\/portfolio\/([^/]+)\/$/);
  if (enProject) return `/portofolio/${enProject[1]}/`;

  // Fallback: halaman 404 atau path tak dikenal kembali ke beranda bahasa lain.
  return path === '/en/' || path.startsWith('/en/') ? '/' : '/en/';
}

export function projectSlugFromPath(pathname: string): string | undefined {
  const path = normalizePath(pathname);
  const match = path.match(/^\/(?:en\/)?portfolio\/([^/]+)\/$/) ?? path.match(/^\/portofolio\/([^/]+)\/$/);
  return match?.[1];
}
