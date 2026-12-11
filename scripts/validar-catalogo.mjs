#!/usr/bin/env node
/**
 * Validates data/catalogo.csv and reports how complete it is.
 *
 *   npm run catalogo
 *
 * Exits non-zero on invalid data, so it gates CI before a deploy, and prints a
 * completeness table so the shop can see what is still missing (prices,
 * photographs) without reading any code.
 *
 * It imports the very same module the site builds from — there is no second
 * implementation of the rules that could drift out of step with the first.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';

const fotoDir = 'src/assets/products';

try {
  // The same module the site is built from — no second copy of the rules.
  const { parseCatalogo, parseAtualizado } = await import('../src/data/catalogo-parse.ts');
  const produtos = parseCatalogo(readFileSync('data/catalogo.csv', 'utf8'));
  const atualizado = parseAtualizado(readFileSync('data/catalogo.meta.json', 'utf8'));

  const fotos = new Set();
  if (existsSync(fotoDir)) {
    for (const f of readdirSync(fotoDir)) {
      const dot = f.lastIndexOf('.');
      if (dot > 0) fotos.add(f.slice(0, dot));
    }
  }

  const semPreco = produtos.filter((p) => p.preco === null);
  const semFoto = produtos.filter((p) => !fotos.has(p.sku));
  const hoje = new Date().toISOString().slice(0, 10);
  const promos = produtos.filter((p) => p.promo !== null && p.promo.fim >= hoje);
  const porCategoria = produtos.reduce((acc, p) => {
    acc[p.categoria] = (acc[p.categoria] ?? 0) + 1;
    return acc;
  }, {});
  const pct = (n) => `${Math.round((100 * (produtos.length - n)) / produtos.length)}%`;

  console.log(
    `\n  Catálogo válido — ${produtos.length} produtos, actualizado a ${atualizado || '(sem data)'}\n`,
  );
  console.log('  Produtos por categoria');
  for (const [k, v] of Object.entries(porCategoria)) {
    console.log(`    ${String(k).padEnd(16)} ${String(v).padStart(3)}`);
  }
  console.log('\n  Completude');
  console.log(`    preços             ${pct(semPreco.length).padStart(4)}  (${semPreco.length} sem preço)`);
  console.log(`    fotografias        ${pct(semFoto.length).padStart(4)}  (${semFoto.length} sem ficheiro em ${fotoDir}/)`);
  console.log(`    promoções activas  ${promos.length}`);

  if (semPreco.length) {
    console.log('\n  Sem preço — mostram "Preço em loja":');
    console.log(`    ${semPreco.map((p) => p.sku).join(', ')}`);
  }
  if (semFoto.length) {
    console.log('\n  Sem fotografia — mostram a placa "fotografia por publicar":');
    console.log(`    ${semFoto.map((p) => p.sku).join(', ')}`);
  }
  console.log('');
} catch (err) {
  console.error(`\n  x  ${err.message}\n`);
  process.exitCode = 1;
}
