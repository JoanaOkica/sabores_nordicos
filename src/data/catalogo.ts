/**
 * The catalogue, loaded.
 *
 * The CSV is pulled in with Vite's `?raw` so that it is embedded in the build
 * output. Reading it from disk at render time would work in `astro dev` and
 * then fail in the built bundle, which is exactly the class of bug that only
 * shows up in production.
 *
 * All the rules live in ./catalogo-parse.ts, which touches no filesystem and
 * no bundler feature. That is what lets scripts/validar-catalogo.mjs — plain
 * Node, no build step — check the shop's data with the identical code the site
 * is built from. One set of rules, two callers, no drift.
 */
import csvText from '../../data/catalogo.csv?raw';
import metaText from '../../data/catalogo.meta.json?raw';
import { parseCatalogo, parseAtualizado, type Produto } from './catalogo-parse.ts';
import { CATEGORIAS, type CategoriaId } from './categorias.ts';
import type { Lang } from '../i18n/routes.ts';

export type { Produto, Estado, Pais } from './catalogo-parse.ts';
export { PAISES, NOME_PAIS } from './catalogo-parse.ts';

export const PRODUTOS: readonly Produto[] = parseCatalogo(csvText);
export const CATALOGO_ATUALIZADO: string = parseAtualizado(metaText);

const BY_SKU = new Map(PRODUTOS.map((p) => [p.sku, p]));

export function produtoBySku(sku: string): Produto | undefined {
  return BY_SKU.get(sku);
}

export function produtosDaCategoria(id: CategoriaId): Produto[] {
  return PRODUTOS.filter((p) => p.categoria === id);
}

export function contarPorCategoria(): Record<CategoriaId, number> {
  const out = {} as Record<CategoriaId, number>;
  for (const c of CATEGORIAS) out[c.id] = 0;
  for (const p of PRODUTOS) out[p.categoria] += 1;
  return out;
}

/**
 * Promotions live and die by date, decided at build time.
 *
 * A static site does not notice midnight on its own, so a nightly rebuild is
 * scheduled in .github/workflows/reconstruir-diario.yml. Without it an expired
 * promotion would sit on the page until the next edit — which is how a shop
 * ends up arguing with a customer over a price it stopped offering in March.
 */
export function promocoesAtivas(now: Date = new Date()): Produto[] {
  const hoje = now.toISOString().slice(0, 10);
  return PRODUTOS.filter((p) => p.promo !== null && p.promo.fim >= hoje);
}

export function destaques(): Produto[] {
  return PRODUTOS.filter((p) => p.destaque);
}

/** Related products: same category, never the product itself, stable order. */
export function relacionados(p: Produto, limit = 4): Produto[] {
  return produtosDaCategoria(p.categoria)
    .filter((o) => o.sku !== p.sku)
    .slice(0, limit);
}

export function nomeProduto(p: Produto, lang: Lang): string {
  return lang === 'pt' ? p.nomePt : p.nomeEn;
}
export function descricaoProduto(p: Produto, lang: Lang): string {
  return lang === 'pt' ? p.descricaoPt : p.descricaoEn;
}
export function usoProduto(p: Produto, lang: Lang): string {
  return lang === 'pt' ? p.usoPt : p.usoEn;
}

export function paisesPresentes(): import('./catalogo-parse.ts').Pais[] {
  const presentes = new Set(PRODUTOS.map((p) => p.pais).filter((p) => p !== null));
  return (['SE', 'DK', 'NO', 'FI', 'IS', 'PT'] as const).filter((c) => presentes.has(c));
}
