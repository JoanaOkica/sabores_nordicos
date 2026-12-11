/**
 * Catalogue categories.
 *
 * These are the client's OWN categories, taken from their Instagram highlights
 * and current catalogue. They are information architecture, not content, so
 * they live in code and are reviewed in a pull request — unlike the products
 * themselves, which the shop edits in data/catalogo.csv.
 *
 * NOTE — "Snus sem tabaco" is deliberately absent. Nicotine products carry
 * Portuguese advertising and distance-selling restrictions (Lei n.º 37/2007 and
 * the amendments that extended it to nicotine products without tobacco). It
 * stays in-store only until the client's lawyer clears it.
 * See docs/LEGAL.md.
 */

export type CategoriaId =
  | 'mercearia'
  | 'refrigerados'
  | 'congelados'
  | 'temperos'
  | 'conservas'
  | 'molhos'
  | 'bebidas'
  | 'snacks'
  | 'casa'
  | 'veggie'
  | 'portugueses';

export interface Categoria {
  id: CategoriaId;
  /** URL segment, PT site */
  slugPt: string;
  /** URL segment, EN site */
  slugEn: string;
  namePt: string;
  nameEn: string;
  /** One honest line. No "descubra o melhor". */
  blurbPt: string;
  blurbEn: string;
}

export const CATEGORIAS: readonly Categoria[] = [
  {
    id: 'mercearia',
    slugPt: 'mercearia',
    slugEn: 'pantry',
    namePt: 'Mercearia',
    nameEn: 'Pantry',
    blurbPt:
      'Farinhas, aveias, knäckebröd, misturas para bolos, café e tudo o que dura na prateleira.',
    blurbEn: 'Flours, oats, knäckebröd, baking mixes, coffee — everything that keeps on the shelf.',
  },
  {
    id: 'refrigerados',
    slugPt: 'refrigerados',
    slugEn: 'chilled',
    namePt: 'Refrigerados',
    nameEn: 'Chilled',
    blurbPt:
      'Queijos, manteigas, patés de tubo, fiambres e lácteos. É a categoria mais procurada por clientes portugueses.',
    blurbEn:
      'Cheese, butter, tube spreads, cold cuts and dairy. The category Portuguese customers ask for most.',
  },
  {
    id: 'congelados',
    slugPt: 'congelados',
    slugEn: 'frozen',
    namePt: 'Congelados',
    nameEn: 'Frozen',
    blurbPt:
      'Almôndegas, salsichas, pão, peixe e bagas. Só em loja — não há forma honesta de os enviar.',
    blurbEn:
      'Meatballs, sausages, bread, fish and berries. In-store only — there is no honest way to ship these.',
  },
  {
    id: 'temperos',
    slugPt: 'temperos-e-especiarias',
    slugEn: 'spices',
    namePt: 'Temperos e especiarias',
    nameEn: 'Spices & seasoning',
    blurbPt: 'Cardamomo, endro, aneto, canela, misturas para peixe e para carne de caça.',
    blurbEn: 'Cardamom, dill, caraway, cinnamon, and the blends for fish and game.',
  },
  {
    id: 'conservas',
    slugPt: 'conservas',
    slugEn: 'preserves',
    namePt: 'Conservas',
    nameEn: 'Preserves',
    blurbPt: 'Arenque em todas as curas, bolinhos de peixe, caviar de tubo, patés.',
    blurbEn: 'Herring in every cure, fish balls, tube caviar, pâtés.',
  },
  {
    id: 'molhos',
    slugPt: 'molhos-e-condimentos',
    slugEn: 'sauces',
    namePt: 'Molhos e condimentos',
    nameEn: 'Sauces & condiments',
    blurbPt: 'Molho de arandos, mostardas doces, remoulade, molhos para almôndegas.',
    blurbEn: 'Lingonberry jam, sweet mustards, remoulade, meatball gravy.',
  },
  {
    id: 'bebidas',
    slugPt: 'bebidas',
    slugEn: 'drinks',
    namePt: 'Bebidas',
    nameEn: 'Drinks',
    blurbPt: 'Refrigerantes, xaropes de baga, cervejas sem álcool, chás e cafés.',
    blurbEn: 'Soft drinks, berry cordials, alcohol-free beers, teas and coffees.',
  },
  {
    id: 'snacks',
    slugPt: 'chips-doces-e-snacks',
    slugEn: 'snacks',
    namePt: 'Chips, doces e snacks',
    nameEn: 'Chips, sweets & snacks',
    blurbPt: 'Batatas fritas de sabores que não existem cá, alcaçuz, chocolates e gomas.',
    blurbEn: 'Crisp flavours you will not find here, liquorice, chocolate and pick-and-mix.',
  },
  {
    id: 'casa',
    slugPt: 'casa-e-higiene',
    slugEn: 'home',
    namePt: 'Casa e higiene',
    nameEn: 'Home & personal care',
    blurbPt: 'Velas, guardanapos, produtos de limpeza, pasta de dentes e sabonetes.',
    blurbEn: 'Candles, napkins, cleaning products, toothpaste and soap.',
  },
  {
    id: 'veggie',
    slugPt: 'veggie-e-vegan',
    slugEn: 'veggie-vegan',
    namePt: 'Veggie e vegan',
    nameEn: 'Veggie & vegan',
    blurbPt: 'Alternativas vegetais nórdicas — almôndegas, patés, bebidas de aveia.',
    blurbEn: 'Nordic plant-based alternatives — meatballs, spreads, oat drinks.',
  },
  {
    id: 'portugueses',
    slugPt: 'produtos-portugueses',
    slugEn: 'portuguese',
    namePt: 'Produtos portugueses',
    nameEn: 'Portuguese products',
    blurbPt: 'Sim, também vendemos cá de casa. Sobretudo para quem vem buscar as duas coisas.',
    blurbEn: 'Yes, we sell Portuguese goods too — mostly for customers who come for both.',
  },
] as const;

const BY_ID = new Map(CATEGORIAS.map((c) => [c.id, c]));

export function categoriaById(id: string): Categoria | undefined {
  return BY_ID.get(id as CategoriaId);
}

export function categoriaBySlug(slug: string, lang: 'pt' | 'en'): Categoria | undefined {
  return CATEGORIAS.find((c) => (lang === 'pt' ? c.slugPt : c.slugEn) === slug);
}

export function categoriaSlug(c: Categoria, lang: 'pt' | 'en'): string {
  return lang === 'pt' ? c.slugPt : c.slugEn;
}

export function categoriaName(c: Categoria, lang: 'pt' | 'en'): string {
  return lang === 'pt' ? c.namePt : c.nameEn;
}

export function categoriaBlurb(c: Categoria, lang: 'pt' | 'en'): string {
  return lang === 'pt' ? c.blurbPt : c.blurbEn;
}
