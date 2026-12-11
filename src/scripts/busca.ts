/**
 * Catalogue search and filters.
 *
 * Everything is already in the HTML — sixty-one products is a page, not a
 * database — so filtering is a matter of hiding nodes, not fetching anything.
 * No network request, no API, no spinner, and it keeps working with the
 * network off.
 *
 * The visitor's query never touches innerHTML: it is lowercased, stripped of
 * diacritics and compared against a pre-computed string in a data attribute.
 * The only thing written back to the page is a count, as a number.
 */
const FORM = '[data-busca-form]';

function normalizar(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim();
}

function iniciar(): void {
  const form = document.querySelector<HTMLFormElement>(FORM);
  if (!form) return;

  const campo = form.querySelector<HTMLInputElement>('[data-busca-q]');
  const soLoja = form.querySelector<HTMLInputElement>('[data-busca-stock]');
  const paises = Array.from(form.querySelectorAll<HTMLInputElement>('[data-busca-pais]'));
  const cartoes = Array.from(document.querySelectorAll<HTMLElement>('[data-busca-item]'));
  const contador = document.querySelector<HTMLElement>('[data-busca-contador]');
  const vazio = document.querySelector<HTMLElement>('[data-busca-vazio]');
  const limpar = form.querySelector<HTMLButtonElement>('[data-busca-limpar]');

  // The controls are inert markup until this runs, so nothing is offered that
  // cannot work. Same contract as the add-to-list button.
  form.hidden = false;

  function aplicar(): void {
    const q = normalizar(campo?.value ?? '');
    const escolhidos = paises.filter((c) => c.checked).map((c) => c.value);
    const apenasLoja = soLoja?.checked === true;
    let visiveis = 0;

    for (const cartao of cartoes) {
      const texto = cartao.dataset['busca'] ?? '';
      const pais = cartao.dataset['pais'] ?? '';
      const estado = cartao.dataset['estado'] ?? '';

      const passaTexto = q === '' || texto.includes(q);
      const passaPais = escolhidos.length === 0 || escolhidos.includes(pais);
      const passaStock = !apenasLoja || estado === 'loja' || estado === 'catalogo';
      const mostrar = passaTexto && passaPais && passaStock;

      cartao.hidden = !mostrar;
      if (mostrar) visiveis += 1;
    }

    if (contador) contador.textContent = String(visiveis);
    if (vazio) vazio.hidden = visiveis > 0;
    if (limpar) {
      limpar.hidden = q === '' && escolhidos.length === 0 && !apenasLoja;
    }
  }

  campo?.addEventListener('input', aplicar);
  soLoja?.addEventListener('change', aplicar);
  for (const c of paises) c.addEventListener('change', aplicar);

  limpar?.addEventListener('click', () => {
    if (campo) campo.value = '';
    if (soLoja) soLoja.checked = false;
    for (const c of paises) c.checked = false;
    aplicar();
    campo?.focus();
  });

  // Never submit: there is no server to submit to.
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    aplicar();
  });

  aplicar();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', iniciar, { once: true });
} else {
  iniciar();
}

// This file is a module, not a classic script: it keeps its constants out of
// the global scope, where they would collide with the other bundles.
export {};
