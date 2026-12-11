/**
 * The catalogue as JSON, for the reservation list.
 *
 * This file is the trusted half of the list: the browser stores skus, this
 * endpoint supplies the names, prices and URLs that get rendered. It is built
 * from data/catalogo.csv like everything else, so it cannot drift from the
 * pages, and it is static, so there is no request-time code to attack.
 */
import { PRODUTOS, nomeProduto } from '../data/catalogo.ts';
import { produtoPath, type Lang } from '../i18n/routes.ts';
import { SITE } from './site.mjs';

export function catalogoJson(lang: Lang): string {
  const fmt = new Intl.NumberFormat(lang === 'pt' ? 'pt-PT' : 'en-IE', {
    style: 'currency',
    currency: 'EUR',
  });

  const itens: Record<string, { n: string; o: string; u: string; p: string | null; e: string }> = {};
  for (const p of PRODUTOS) {
    const preco = p.promo ? p.promo.preco : p.preco;
    itens[p.sku] = {
      n: nomeProduto(p, lang),
      o: p.nomeOriginal,
      u: produtoPath(p.sku, lang),
      p: preco === null ? null : fmt.format(preco),
      e: p.estado,
    };
  }

  const textos =
    lang === 'pt'
      ? {
          qtd: 'Qt.',
          remover: 'Retirar',
          nota: 'Nota',
          assunto: 'Pedido de reserva — Maravilhas Nórdicas',
        }
      : {
          qtd: 'Qty',
          remover: 'Remove',
          nota: 'Note',
          assunto: 'Reservation request — Maravilhas Nórdicas',
        };

  return JSON.stringify({ itens, whatsapp: SITE.whatsapp, email: SITE.email, textos });
}
