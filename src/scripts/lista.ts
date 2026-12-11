/**
 * The reservation list.
 *
 * The brief's phase 1: no checkout, no payment, no stock promises. The visitor
 * gathers products, we receive one structured request, nobody answers the same
 * e-mail twice.
 *
 * ── Threat model, because this is the only state the site keeps ─────────────
 * localStorage is writable by the visitor, by any extension they have
 * installed, and by anything that ever manages to run script on this origin.
 * So the rule here is: **the stored value is never text that gets rendered.**
 *
 * What is stored:  skus (/^[a-z0-9][a-z0-9-]{1,47}$/), integer quantities,
 *                  and a free-text note that is only ever written with
 *                  textContent and into a URL via encodeURIComponent.
 * What is NOT stored: product names, prices, URLs, HTML.
 *
 * Names, prices and links are read back from /produtos.json, which is
 * generated at build time from data/catalogo.csv. A sku that is not in that
 * file is dropped, not rendered. The result is that there is no path from
 * tampered storage to markup: innerHTML, insertAdjacentHTML and
 * document.write appear nowhere in this file, and the catalogue is an
 * allowlist rather than a hint.
 */

const CHAVE = 'mn.lista.v1';
const SKU_RE = /^[a-z0-9][a-z0-9-]{1,47}$/;
const MAX_ITENS = 100;
const MAX_QTD = 99;
const MAX_NOTA = 500;
/* eslint-disable-next-line no-control-regex */
const CONTROLO_RE = /[\u0000-\u0008\u000b-\u001f\u007f-\u009f]/g;

interface Item {
  sku: string;
  qtd: number;
}
interface Estado {
  itens: Item[];
  nota: string;
}

interface ProdutoRemoto {
  n: string;
  o: string;
  u: string;
  p: string | null;
  e: string;
}
interface CatalogoRemoto {
  itens: Record<string, ProdutoRemoto>;
  whatsapp: string;
  email: string;
  textos: Record<string, string>;
}

/* -------------------------------------------------------------------------- */
/* Storage                                                                    */
/* -------------------------------------------------------------------------- */

const VAZIO: Estado = { itens: [], nota: '' };

function ler(): Estado {
  let bruto: string | null = null;
  try {
    bruto = window.localStorage.getItem(CHAVE);
  } catch {
    return { ...VAZIO }; // private mode, or storage disabled. Not an error.
  }
  if (!bruto) return { ...VAZIO };

  try {
    const cru: unknown = JSON.parse(bruto);
    if (typeof cru !== 'object' || cru === null) return { ...VAZIO };

    const obj = cru as Record<string, unknown>;
    const itensCru = Array.isArray(obj['itens']) ? obj['itens'] : [];
    const vistos = new Set<string>();
    const itens: Item[] = [];

    for (const linha of itensCru) {
      if (itens.length >= MAX_ITENS) break;
      if (typeof linha !== 'object' || linha === null) continue;
      const l = linha as Record<string, unknown>;
      const sku = typeof l['sku'] === 'string' ? l['sku'] : '';
      if (!SKU_RE.test(sku) || vistos.has(sku)) continue;
      const qtdCru = Number(l['qtd']);
      const qtd =
        Number.isInteger(qtdCru) && qtdCru >= 1 && qtdCru <= MAX_QTD ? qtdCru : 1;
      vistos.add(sku);
      itens.push({ sku, qtd });
    }

    const notaCru = typeof obj['nota'] === 'string' ? obj['nota'] : '';
    const nota = notaCru.replace(CONTROLO_RE, ' ').slice(0, MAX_NOTA);

    return { itens, nota };
  } catch {
    return { ...VAZIO };
  }
}

function escrever(estado: Estado): void {
  try {
    window.localStorage.setItem(CHAVE, JSON.stringify(estado));
  } catch {
    /* Quota or privacy mode. The page keeps working; the list just does not
       survive a reload. Better than an exception the visitor cannot act on. */
  }
  anunciar();
}

function anunciar(): void {
  window.dispatchEvent(new CustomEvent('mn:lista'));
}

/* -------------------------------------------------------------------------- */
/* Public operations                                                          */
/* -------------------------------------------------------------------------- */

function temSku(estado: Estado, sku: string): boolean {
  return estado.itens.some((i) => i.sku === sku);
}

function alternar(sku: string): boolean {
  if (!SKU_RE.test(sku)) return false;
  const estado = ler();
  if (temSku(estado, sku)) {
    escrever({ ...estado, itens: estado.itens.filter((i) => i.sku !== sku) });
    return false;
  }
  if (estado.itens.length >= MAX_ITENS) return true;
  escrever({ ...estado, itens: [...estado.itens, { sku, qtd: 1 }] });
  return true;
}

function definirQtd(sku: string, qtd: number): void {
  if (!SKU_RE.test(sku)) return;
  const n = Math.min(MAX_QTD, Math.max(1, Math.trunc(qtd)));
  const estado = ler();
  escrever({
    ...estado,
    itens: estado.itens.map((i) => (i.sku === sku ? { sku, qtd: n } : i)),
  });
}

function remover(sku: string): void {
  const estado = ler();
  escrever({ ...estado, itens: estado.itens.filter((i) => i.sku !== sku) });
}

function limpar(): void {
  escrever({ ...VAZIO });
}

function guardarNota(texto: string): void {
  const estado = ler();
  escrever({ ...estado, nota: texto.replace(CONTROLO_RE, ' ').slice(0, MAX_NOTA) });
}

/* -------------------------------------------------------------------------- */
/* Add / remove buttons, anywhere on the site                                 */
/* -------------------------------------------------------------------------- */

function pintarBotoes(): void {
  const estado = ler();
  document.querySelectorAll<HTMLButtonElement>('[data-lista-add]').forEach((btn) => {
    const sku = btn.dataset['listaAdd'] ?? '';
    const dentro = temSku(estado, sku);
    btn.hidden = false;
    btn.setAttribute('aria-pressed', dentro ? 'true' : 'false');
    const rotulo = btn.querySelector<HTMLElement>('[data-lista-label]');
    if (rotulo) {
      rotulo.textContent = dentro
        ? (btn.dataset['labelAdded'] ?? '')
        : (btn.dataset['labelAdd'] ?? '');
    }
  });
}

function pintarContador(): void {
  const n = ler().itens.reduce((soma, i) => soma + i.qtd, 0);
  document.querySelectorAll<HTMLElement>('[data-lista-contador]').forEach((el) => {
    el.textContent = String(n);
  });
  document.querySelectorAll<HTMLElement>('[data-lista-contador-wrap]').forEach((el) => {
    el.hidden = n === 0;
  });
}

/* -------------------------------------------------------------------------- */
/* The /lista page                                                            */
/* -------------------------------------------------------------------------- */

let catalogo: CatalogoRemoto | null = null;

async function carregarCatalogo(url: string): Promise<CatalogoRemoto | null> {
  if (catalogo) return catalogo;
  try {
    const res = await fetch(url, { credentials: 'omit', cache: 'no-cache' });
    if (!res.ok) return null;
    const dados = (await res.json()) as CatalogoRemoto;
    if (typeof dados !== 'object' || dados === null || typeof dados.itens !== 'object') return null;
    catalogo = dados;
    return catalogo;
  } catch {
    return null;
  }
}

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  texto?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (texto !== undefined) node.textContent = texto;
  return node;
}

function mensagem(estado: Estado, cat: CatalogoRemoto, titulo: string): string {
  const linhas: string[] = [titulo, ''];
  for (const item of estado.itens) {
    const p = cat.itens[item.sku];
    if (!p) continue;
    linhas.push(`• ${item.qtd} × ${p.o}${p.n && p.n !== p.o ? ` (${p.n})` : ''}`);
  }
  if (estado.nota.trim()) {
    linhas.push('', `${cat.textos['nota'] ?? 'Nota'}: ${estado.nota.trim()}`);
  }
  return linhas.join('\n');
}

function desenharLista(raiz: HTMLElement, cat: CatalogoRemoto): void {
  const estado = ler();
  const conhecidos = estado.itens.filter((i) => Boolean(cat.itens[i.sku]));

  // Prune anything the catalogue no longer has, once, quietly.
  if (conhecidos.length !== estado.itens.length) {
    escrever({ ...estado, itens: conhecidos });
  }

  const vazio = document.querySelector<HTMLElement>('[data-lista-vazia]');
  const acoes = document.querySelector<HTMLElement>('[data-lista-acoes]');
  if (vazio) vazio.hidden = conhecidos.length > 0;
  if (acoes) acoes.hidden = conhecidos.length === 0;

  raiz.replaceChildren();

  for (const item of conhecidos) {
    const p = cat.itens[item.sku];
    if (!p) continue;

    const linha = el('li', 'border-line flex flex-wrap items-start gap-x-4 gap-y-2 border-b py-4');

    const texto = el('div', 'min-w-0 flex-1');
    const h = el('p', 'text-base');
    const link = el('a', 'no-underline hover:underline', p.o);
    link.href = p.u; // from the build-time catalogue, never from storage
    h.append(link);
    texto.append(h);
    if (p.n && p.n !== p.o) texto.append(el('p', 'text-muted text-sm', p.n));
    if (p.p) texto.append(el('p', 'tnum text-sm mt-1', p.p));
    linha.append(texto);

    const qtdWrap = el('div', 'flex items-center gap-2');
    const etiqueta = el('label', 'text-muted text-xs', cat.textos['qtd'] ?? 'Qt.');
    const input = el('input', 'border-line tnum w-16 border px-2 py-1 text-sm');
    input.type = 'number';
    input.min = '1';
    input.max = String(MAX_QTD);
    input.step = '1';
    input.value = String(item.qtd);
    input.id = `qtd-${p.u.replace(/[^a-z0-9-]/gi, '')}-${item.sku}`;
    etiqueta.htmlFor = input.id;
    input.addEventListener('change', () => {
      definirQtd(item.sku, Number(input.value));
    });
    qtdWrap.append(etiqueta, input);

    const btn = el('button', 'text-muted hover:text-falun cursor-pointer text-xs underline', cat.textos['remover'] ?? 'Remover');
    btn.type = 'button';
    btn.addEventListener('click', () => {
      remover(item.sku);
    });
    qtdWrap.append(btn);

    linha.append(qtdWrap);
    raiz.append(linha);
  }

  // Hand-off links, rebuilt from the current list every time.
  const titulo = cat.textos['assunto'] ?? 'Pedido';
  const corpo = mensagem({ ...ler(), itens: conhecidos }, cat, titulo);

  const wa = document.querySelector<HTMLAnchorElement>('[data-lista-whatsapp]');
  if (wa) wa.href = `https://wa.me/${cat.whatsapp}?text=${encodeURIComponent(corpo)}`;

  const mail = document.querySelector<HTMLAnchorElement>('[data-lista-email]');
  if (mail) {
    mail.href = `mailto:${cat.email}?subject=${encodeURIComponent(titulo)}&body=${encodeURIComponent(corpo)}`;
  }
}

/* -------------------------------------------------------------------------- */
/* Wiring                                                                     */
/* -------------------------------------------------------------------------- */

function iniciar(): void {
  document.addEventListener('click', (ev) => {
    const alvo = ev.target as HTMLElement | null;
    const btn = alvo?.closest<HTMLButtonElement>('[data-lista-add]');
    if (!btn) return;
    ev.preventDefault();
    alternar(btn.dataset['listaAdd'] ?? '');
  });

  const painel = document.querySelector<HTMLElement>('[data-lista-itens]');
  const urlCatalogo = document.querySelector<HTMLElement>('[data-lista-fonte]')?.dataset[
    'listaFonte'
  ];

  const nota = document.querySelector<HTMLTextAreaElement>('[data-lista-nota]');
  if (nota) {
    nota.value = ler().nota;
    nota.maxLength = MAX_NOTA;
    nota.addEventListener('input', () => {
      guardarNota(nota.value);
    });
  }

  document.querySelector<HTMLButtonElement>('[data-lista-limpar]')?.addEventListener('click', () => {
    limpar();
    if (nota) nota.value = '';
  });

  const repintar = (): void => {
    pintarBotoes();
    pintarContador();
    if (painel && urlCatalogo) {
      void carregarCatalogo(urlCatalogo).then((cat) => {
        if (cat) desenharLista(painel, cat);
      });
    }
  };

  window.addEventListener('mn:lista', repintar);
  // Another tab changed the list.
  window.addEventListener('storage', (ev) => {
    if (ev.key === CHAVE) repintar();
  });

  repintar();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', iniciar, { once: true });
} else {
  iniciar();
}

// This file is a module, not a classic script: it keeps its constants out of
// the global scope, where they would collide with the other bundles.
export {};
