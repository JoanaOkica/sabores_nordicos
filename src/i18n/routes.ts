/**
 * Localised routes.
 *
 * PT lives at the root (it is the primary market), EN under /en. Slugs are
 * translated rather than shared — "/en/shop" earns its own search results,
 * "/en/loja" does not. Every link in the site goes through these helpers, so
 * a renamed route cannot leave a dead link behind.
 */
import { categoriaSlug, type Categoria } from '../data/categorias.ts';

export type Lang = 'pt' | 'en';
export const LANGS: readonly Lang[] = ['pt', 'en'];

export type PageKey =
  | 'home'
  | 'loja'
  | 'promocoes'
  | 'cabazes'
  | 'sobre'
  | 'visitar'
  | 'tgtg'
  | 'receitas'
  | 'contactos'
  | 'lista'
  | 'privacidade';

const PATHS: Record<PageKey, Record<Lang, string>> = {
  home: { pt: '/', en: '/en' },
  loja: { pt: '/loja', en: '/en/shop' },
  promocoes: { pt: '/promocoes', en: '/en/offers' },
  cabazes: { pt: '/cabazes', en: '/en/hampers' },
  sobre: { pt: '/sobre', en: '/en/about' },
  visitar: { pt: '/visitar', en: '/en/visit' },
  tgtg: { pt: '/too-good-to-go', en: '/en/too-good-to-go' },
  receitas: { pt: '/receitas', en: '/en/recipes' },
  contactos: { pt: '/contactos', en: '/en/contact' },
  lista: { pt: '/lista', en: '/en/list' },
  privacidade: { pt: '/privacidade', en: '/en/privacy' },
};

export function path(key: PageKey, lang: Lang): string {
  return PATHS[key][lang];
}

export function categoriaPath(c: Categoria, lang: Lang): string {
  return `${PATHS.loja[lang]}/${categoriaSlug(c, lang)}`;
}

export function produtoPath(sku: string, lang: Lang): string {
  return lang === 'pt' ? `/produto/${sku}` : `/en/product/${sku}`;
}

export function receitaPath(slug: string, lang: Lang): string {
  return `${PATHS.receitas[lang]}/${slug}`;
}

/** The locale-prefixed base, used for the 404 page and for canonical URLs. */
export function langBase(lang: Lang): string {
  return lang === 'pt' ? '' : '/en';
}
