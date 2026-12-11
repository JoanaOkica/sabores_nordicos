/**
 * Recipe feed.
 *
 * Hand-rolled rather than pulled from a package: it is thirty lines, and the
 * escaping is the only part that matters. Every text node goes through
 * `escapar` — a product name with an ampersand in it must not be able to
 * produce invalid XML, let alone inject an element.
 */
import type { APIRoute } from 'astro';
import { RECEITAS, receitaSlug, receitaTitulo, receitaResumo } from '../../data/receitas.ts';
import { SITE } from '../../lib/site.mjs';

const ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&apos;',
};

function escapar(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ESCAPES[c] ?? c);
}

export const GET: APIRoute = () => {
  const itens = RECEITAS.map((r) => {
    const url = new URL(`/receitas/${receitaSlug(r, 'pt')}`, SITE.origin).href;
    return [
      '    <item>',
      `      <title>${escapar(receitaTitulo(r, 'pt'))}</title>`,
      `      <link>${escapar(url)}</link>`,
      `      <guid isPermaLink="true">${escapar(url)}</guid>`,
      `      <description>${escapar(receitaResumo(r, 'pt'))}</description>`,
      '    </item>',
    ].join('\n');
  }).join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0">',
    '  <channel>',
    `    <title>${escapar(`${SITE.name} — Receitas`)}</title>`,
    `    <link>${escapar(`${SITE.origin}/receitas`)}</link>`,
    '    <description>Receitas nórdicas e como usar os produtos que vendemos.</description>',
    '    <language>pt-PT</language>',
    itens,
    '  </channel>',
    '</rss>',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'content-type': 'application/rss+xml; charset=utf-8',
      'x-content-type-options': 'nosniff',
    },
  });
};
