#!/usr/bin/env node
/**
 * Dependency vulnerability scan against OSV.dev.
 *
 *   npm run osv
 *
 * `npm audit` only knows the GitHub Advisory Database. OSV aggregates that
 * plus GitHub, Go, PyPI, Rust and distro feeds, and it usually knows about a
 * problem first. Running both is cheap and they disagree often enough to be
 * worth it.
 *
 * Reads package-lock.json — the exact tree that gets installed — not
 * package.json, which only describes what is allowed.
 *
 * Exits 1 on any vulnerability that is not listed in .osv-ignore.json, so it
 * can gate a deploy. Entries there need a reason and a date; see
 * docs/SEGURANCA.md.
 */
import { readFileSync, existsSync } from 'node:fs';

const ENDPOINT = 'https://api.osv.dev/v1/querybatch';
const LOTE = 500;

function pacotes() {
  const lock = JSON.parse(readFileSync('package-lock.json', 'utf8'));
  const out = new Map();
  for (const [caminho, info] of Object.entries(lock.packages ?? {})) {
    if (!caminho.startsWith('node_modules/')) continue;
    if (info.link || !info.version) continue;
    const nome = caminho.slice(caminho.lastIndexOf('node_modules/') + 'node_modules/'.length);
    out.set(`${nome}@${info.version}`, { nome, versao: info.version });
  }
  return [...out.values()];
}

function ignorados() {
  if (!existsSync('.osv-ignore.json')) return new Map();
  const bruto = JSON.parse(readFileSync('.osv-ignore.json', 'utf8'));
  return new Map((bruto.aceites ?? []).map((e) => [e.id, e]));
}

const lista = pacotes();
const aceites = ignorados();
const achados = [];

for (let i = 0; i < lista.length; i += LOTE) {
  const fatia = lista.slice(i, i + LOTE);
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      queries: fatia.map((p) => ({
        package: { name: p.nome, ecosystem: 'npm' },
        version: p.versao,
      })),
    }),
  });

  if (!res.ok) {
    console.error(`\n  x  OSV respondeu ${res.status}. Não foi possível verificar.\n`);
    process.exit(2);
  }

  const dados = await res.json();
  (dados.results ?? []).forEach((r, idx) => {
    const pacote = fatia[idx];
    for (const v of r.vulns ?? []) {
      if (aceites.has(v.id)) continue;
      achados.push({ ...pacote, id: v.id });
    }
  });
}

console.log(`\n  OSV: ${lista.length} pacotes verificados, ${aceites.size} avisos aceites.`);

if (achados.length === 0) {
  console.log('  Sem vulnerabilidades conhecidas.\n');
} else {
  console.log(`\n  ${achados.length} vulnerabilidade(s):\n`);
  for (const a of achados) {
    console.log(`    ${a.nome}@${a.versao}  ${a.id}`);
    console.log(`      https://osv.dev/vulnerability/${a.id}`);
  }
  console.log(
    '\n  Corrigir, ou — se não houver correcção e o risco não for alcançável —\n' +
      '  registar em .osv-ignore.json com motivo e data. Ver docs/SEGURANCA.md.\n',
  );
  process.exitCode = 1;
}
