/**
 * The catalogue's rules.
 *
 * Pure functions over text: no filesystem, no bundler features, no imports
 * that only work inside Astro. src/data/catalogo.ts feeds it the embedded CSV
 * at build time and scripts/validar-catalogo.mjs feeds it the file from disk,
 * so the shop's data is checked by exactly the code the site is built from.
 *
 * Source of truth: /data/catalogo.csv — one file, editable in Excel, in Google
 * Sheets or straight in GitHub's web editor. See docs/GERIR-CATALOGO.md.
 *
 * Everything that comes out of that file is validated here, at build time.
 * A malformed row stops the build with a line number instead of shipping a
 * broken page, and no value reaches a template without having been checked
 * against a closed set (category ids, ISO country codes, stock states) or a
 * strict pattern (sku, price, date).
 *
 * Why validate at all, if the CSV is "ours"? Because it will not always be:
 * the whole point of the setup is that a non-developer edits it, possibly via
 * a spreadsheet exported from the web. Treat it as input.
 */
import { parseCsv, csvToRecords } from '../lib/csv.ts';
import { CATEGORIAS, categoriaById, type CategoriaId } from './categorias.ts';
import type { Lang } from '../i18n/routes.ts';

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

/** ISO 3166-1 alpha-2, restricted to the countries this shop actually sells. */
export type Pais = 'SE' | 'DK' | 'NO' | 'FI' | 'IS' | 'PT';

/**
 * Availability.
 *
 * `catalogo` is the honest default for an importer with irregular stock: "we
 * normally carry this, we confirm when you ask". Without it the only options
 * are to claim stock we have not verified or to mark half the shop as out —
 * and the brief is explicit that a catalogue full of "esgotado" is worse than
 * no catalogue at all.
 */
export type Estado = 'loja' | 'catalogo' | 'encomenda' | 'esgotado';

export interface Produto {
  sku: string;
  categoria: CategoriaId;
  /** Name on the original package, e.g. "Knäckebröd". Always shown first. */
  nomeOriginal: string;
  nomePt: string;
  nomeEn: string;
  pais: Pais | null;
  /** In euros. `null` means "ask in store" — never a placeholder number. */
  preco: number | null;
  unidade: string | null;
  estado: Estado;
  descricaoPt: string;
  descricaoEn: string;
  usoPt: string;
  usoEn: string;
  promo: { preco: number; fim: string } | null;
  destaque: boolean;
}

export const PAISES: readonly Pais[] = ['SE', 'DK', 'NO', 'FI', 'IS', 'PT'];

export const NOME_PAIS: Record<Pais, Record<Lang, string>> = {
  SE: { pt: 'Suécia', en: 'Sweden' },
  DK: { pt: 'Dinamarca', en: 'Denmark' },
  NO: { pt: 'Noruega', en: 'Norway' },
  FI: { pt: 'Finlândia', en: 'Finland' },
  IS: { pt: 'Islândia', en: 'Iceland' },
  PT: { pt: 'Portugal', en: 'Portugal' },
};

const ESTADOS: readonly Estado[] = ['loja', 'catalogo', 'encomenda', 'esgotado'];

/* -------------------------------------------------------------------------- */
/* Validation                                                                 */
/* -------------------------------------------------------------------------- */

const SKU_RE = /^[a-z0-9][a-z0-9-]{1,47}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
/** C0/C1 control characters, which have no business in a product name. */
const CONTROL_RE = /[\u0000-\u0008\u000b-\u001f\u007f-\u009f]/;

const MAX = {
  nome: 120,
  descricao: 400,
  uso: 400,
  unidade: 24,
} as const;

class CatalogoError extends Error {
  constructor(line: number, sku: string, message: string) {
    super(`data/catalogo.csv, linha ${line}${sku ? ` (sku "${sku}")` : ''}: ${message}`);
    this.name = 'CatalogoError';
  }
}

function text(
  raw: string,
  max: number,
  { line, sku, field, required }: { line: number; sku: string; field: string; required: boolean },
): string {
  const value = raw.replace(/\s+/g, ' ').trim();
  if (required && value === '') throw new CatalogoError(line, sku, `"${field}" é obrigatório.`);
  if (value.length > max)
    throw new CatalogoError(
      line,
      sku,
      `"${field}" tem ${value.length} caracteres; o máximo é ${max}.`,
    );
  if (CONTROL_RE.test(value))
    throw new CatalogoError(line, sku, `"${field}" contém caracteres de controlo.`);
  return value;
}

function money(raw: string, line: number, sku: string, field: string): number | null {
  const v = raw.trim().replace(',', '.').replace('€', '').trim();
  if (v === '') return null;
  if (!/^\d{1,5}(\.\d{1,2})?$/.test(v))
    throw new CatalogoError(
      line,
      sku,
      `"${field}" = "${raw}" não é um preço válido. Use 4.20 ou 4,20 — sem símbolo de euro.`,
    );
  const n = Number(v);
  if (!Number.isFinite(n) || n < 0 || n > 9999)
    throw new CatalogoError(line, sku, `"${field}" está fora do intervalo aceitável.`);
  return Math.round(n * 100) / 100;
}

/* -------------------------------------------------------------------------- */
/* Load                                                                       */
/* -------------------------------------------------------------------------- */

export function parseCatalogo(csvText: string): Produto[] {
  const records = csvToRecords(parseCsv(csvText));
  const seen = new Set<string>();
  const produtos: Produto[] = [];

  records.forEach((r, idx) => {
    const line = idx + 2; // +1 for the header, +1 for 1-based lines
    const sku = (r['sku'] ?? '').trim().toLowerCase();

    if (!SKU_RE.test(sku))
      throw new CatalogoError(
        line,
        sku,
        '"sku" tem de ser minúsculas, números e hífenes (ex.: matjessill, gravad-lax).',
      );
    if (seen.has(sku)) throw new CatalogoError(line, sku, 'este "sku" está repetido.');
    seen.add(sku);

    const categoria = (r['categoria'] ?? '').trim();
    if (!categoriaById(categoria))
      throw new CatalogoError(
        line,
        sku,
        `"categoria" = "${categoria}" não existe. Válidas: ${CATEGORIAS.map((c) => c.id).join(', ')}.`,
      );

    const estado = (r['estado'] ?? 'catalogo').trim() as Estado;
    if (!ESTADOS.includes(estado))
      throw new CatalogoError(line, sku, `"estado" = "${estado}". Válidos: ${ESTADOS.join(', ')}.`);

    const paisRaw = (r['pais'] ?? '').trim().toUpperCase();
    if (paisRaw !== '' && !PAISES.includes(paisRaw as Pais))
      throw new CatalogoError(
        line,
        sku,
        `"pais" = "${paisRaw}". Válidos: ${PAISES.join(', ')} (ou vazio).`,
      );

    const preco = money(r['preco'] ?? '', line, sku, 'preco');
    const promoPreco = money(r['promo_preco'] ?? '', line, sku, 'promo_preco');
    const promoFim = (r['promo_fim'] ?? '').trim();

    if (promoPreco !== null) {
      if (!DATE_RE.test(promoFim))
        throw new CatalogoError(
          line,
          sku,
          'uma promoção precisa de "promo_fim" no formato AAAA-MM-DD. Sem data de fim a promoção nunca acaba, e isso é uma armadilha.',
        );
      if (Number.isNaN(Date.parse(`${promoFim}T23:59:59Z`)))
        throw new CatalogoError(line, sku, `"promo_fim" = "${promoFim}" não é uma data válida.`);
      if (preco === null)
        throw new CatalogoError(
          line,
          sku,
          'para mostrar uma promoção é preciso haver "preco" normal — senão não há desconto visível.',
        );
      if (promoPreco >= preco)
        throw new CatalogoError(
          line,
          sku,
          `"promo_preco" (${promoPreco}) tem de ser menor do que "preco" (${preco}).`,
        );
    } else if (promoFim !== '') {
      throw new CatalogoError(line, sku, 'tem "promo_fim" mas não tem "promo_preco".');
    }

    const f = { line, sku, required: true };
    produtos.push({
      sku,
      categoria: categoria as CategoriaId,
      nomeOriginal: text(r['nome_original'] ?? '', MAX.nome, { ...f, field: 'nome_original' }),
      nomePt: text(r['nome_pt'] ?? '', MAX.nome, { ...f, field: 'nome_pt' }),
      nomeEn: text(r['nome_en'] ?? '', MAX.nome, { ...f, field: 'nome_en' }),
      pais: paisRaw === '' ? null : (paisRaw as Pais),
      preco,
      unidade:
        text(r['unidade'] ?? '', MAX.unidade, {
          line,
          sku,
          field: 'unidade',
          required: false,
        }) || null,
      estado,
      descricaoPt: text(r['descricao_pt'] ?? '', MAX.descricao, { ...f, field: 'descricao_pt' }),
      descricaoEn: text(r['descricao_en'] ?? '', MAX.descricao, { ...f, field: 'descricao_en' }),
      usoPt: text(r['uso_pt'] ?? '', MAX.uso, { ...f, field: 'uso_pt' }),
      usoEn: text(r['uso_en'] ?? '', MAX.uso, { ...f, field: 'uso_en' }),
      promo: promoPreco !== null ? { preco: promoPreco, fim: promoFim } : null,
      destaque: (r['destaque'] ?? '').trim() === '1',
    });
  });

  if (produtos.length === 0)
    throw new Error('data/catalogo.csv não tem produtos. O site não é publicado vazio.');

  return produtos;
}

export function parseAtualizado(metaText: string): string {
  try {
    const meta = JSON.parse(metaText) as { atualizado?: unknown };
    const v = typeof meta.atualizado === 'string' ? meta.atualizado : '';
    return DATE_RE.test(v) ? v : '';
  } catch {
    return '';
  }
}
