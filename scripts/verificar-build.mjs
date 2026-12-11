#!/usr/bin/env node
/**
 * Post-build assertions.
 *
 * The Content-Security-Policy in public/_headers has no 'unsafe-inline'. That
 * is only safe to ship while the build genuinely emits no inline script and no
 * inline style — and a single `is:inline` added by a future contributor would
 * break every page silently, in production, for everyone, with nothing in the
 * build log.
 *
 * So the assumption is tested rather than assumed. These checks run in CI
 * before anything is deployed.
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';

const DIST = 'dist';
const falhas = [];
const avisos = [];

function ficheiros(dir, ext) {
  const out = [];
  for (const nome of readdirSync(dir)) {
    const caminho = join(dir, nome);
    if (statSync(caminho).isDirectory()) out.push(...ficheiros(caminho, ext));
    else if (extname(caminho) === ext) out.push(caminho);
  }
  return out;
}

if (!existsSync(DIST)) {
  console.error('\n  x  Não há dist/. Corra `npm run build` primeiro.\n');
  process.exit(2);
}

const paginas = ficheiros(DIST, '.html');

for (const pagina of paginas) {
  const html = readFileSync(pagina, 'utf8');

  // 1. Inline <script> with executable content. A JSON-LD data block is not a
  //    script the browser runs and is explicitly allowed.
  const scripts = html.match(/<script\b[^>]*>[\s\S]*?<\/script>/gi) ?? [];
  for (const s of scripts) {
    const abre = s.slice(0, s.indexOf('>') + 1);
    const corpo = s.slice(abre.length, s.lastIndexOf('<\/script>'));
    const ehJsonLd = /type\s*=\s*["']application\/ld\+json["']/i.test(abre);
    if (!ehJsonLd && corpo.trim() !== '') {
      falhas.push(`${pagina}: <script> em linha com código. A CSP não permite 'unsafe-inline'.`);
    }
  }

  // 2. Inline <style>.
  if (/<style\b[^>]*>[\s\S]*?\S[\s\S]*?<\/style>/i.test(html)) {
    falhas.push(`${pagina}: <style> em linha. A CSP não permite 'unsafe-inline'.`);
  }

  // 3. Inline event handlers.
  const handler = html.match(/\s+on[a-z]+\s*=\s*["']/i);
  if (handler) {
    falhas.push(`${pagina}: atributo de evento em linha (${handler[0].trim()}). Bloqueado pela CSP.`);
  }

  // 4. Anything loaded from another origin. Every byte this site serves comes
  //    from this site: no CDN fonts, no analytics, no embedded map.
  for (const m of html.matchAll(/\s(?:src|href)\s*=\s*["'](https?:\/\/[^"']+)["']/gi)) {
    const url = m[1];
    const tag = html.slice(Math.max(0, m.index - 200), m.index);
    const subrecurso = /<(?:script|link|img|iframe|video|audio|source|embed|object)\b[^>]*$/i.test(tag);
    if (subrecurso && !/rel\s*=\s*["'](?:canonical|alternate|me)["']/i.test(tag)) {
      falhas.push(`${pagina}: carrega ${url} de outra origem. A CSP bloqueia e a política de privacidade deixa de ser verdadeira.`);
    }
  }

  // 5. target="_blank" without rel=noopener — reverse tabnabbing.
  for (const m of html.matchAll(/<a\b[^>]*target\s*=\s*["']_blank["'][^>]*>/gi)) {
    if (!/rel\s*=\s*["'][^"']*noopener/i.test(m[0])) {
      falhas.push(`${pagina}: target="_blank" sem rel="noopener" em ${m[0].slice(0, 90)}…`);
    }
  }

  // 6. Every page must declare a language and a canonical URL.
  if (!/<html[^>]+lang=/i.test(html)) falhas.push(`${pagina}: <html> sem lang.`);
  if (!/<link[^>]+rel=["']canonical["']/i.test(html)) avisos.push(`${pagina}: sem canonical.`);
}

// 7. The security headers file has to survive into the deploy.
for (const obrigatorio of ['_headers', '_redirects', 'robots.txt', '.well-known/security.txt']) {
  if (!existsSync(join(DIST, obrigatorio))) falhas.push(`dist/${obrigatorio} não foi publicado.`);
}
const headers = existsSync(join(DIST, '_headers')) ? readFileSync(join(DIST, '_headers'), 'utf8') : '';
for (const termo of ['Content-Security-Policy', 'Strict-Transport-Security', 'X-Content-Type-Options']) {
  if (!headers.includes(termo)) falhas.push(`dist/_headers não tem ${termo}.`);
}
// Only the directive lines, not the comments that explain why they look like this.
const directivas = headers
  .split('\n')
  .filter((l) => !l.trimStart().startsWith('#'))
  .join('\n');
if (/unsafe-inline|unsafe-eval/.test(directivas)) {
  falhas.push("dist/_headers: a CSP tem 'unsafe-inline' ou 'unsafe-eval'. Resolver a causa, não a política.");
}

console.log(`\n  Verificação do build — ${paginas.length} páginas`);
for (const a of avisos) console.log(`    aviso  ${a}`);
if (falhas.length === 0) {
  console.log('    Sem problemas. Pode publicar.\n');
} else {
  console.log('');
  for (const f of falhas) console.log(`    x  ${f}`);
  console.log('');
  process.exitCode = 1;
}
