/**
 * Request builders.
 *
 * There is no form endpoint on this site, and that is a decision rather than a
 * gap. A phase-1 catalogue has nothing to gain from a server that accepts
 * POSTs: it would mean a runtime to patch, a secret to store, a spam filter to
 * maintain and — the part that matters — a database of customers' names and
 * phone numbers under the shop's responsibility under the GDPR, held to answer
 * questions that WhatsApp already answers.
 *
 * So the fields are gathered here and turned into a pre-filled WhatsApp or
 * e-mail message that the visitor sends themselves, from their own account.
 * The shop gets a structured request; nobody stores anything.
 *
 * Everything the visitor types goes through encodeURIComponent and into an
 * href. It is never written into the DOM.
 */
const MAX_CAMPO = 600;
/* eslint-disable-next-line no-control-regex */
const CONTROLO_RE = /[\u0000-\u0008\u000b-\u001f\u007f-\u009f]/g;

function limpar(v: string): string {
  return v.replace(CONTROLO_RE, ' ').trim().slice(0, MAX_CAMPO);
}

function iniciar(): void {
  const formularios = document.querySelectorAll<HTMLFormElement>('[data-pedido]');

  for (const form of formularios) {
    const whatsapp = form.dataset['whatsapp'] ?? '';
    const email = form.dataset['email'] ?? '';
    const assunto = form.dataset['assunto'] ?? 'Pedido';
    const botaoWa = form.querySelector<HTMLAnchorElement>('[data-pedido-whatsapp]');
    const botaoMail = form.querySelector<HTMLAnchorElement>('[data-pedido-email]');

    form.hidden = false;

    const montar = (): void => {
      const linhas: string[] = [assunto, ''];

      for (const campo of form.querySelectorAll<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >('[data-pedido-campo]')) {
        const etiqueta = campo.dataset['pedidoCampo'] ?? '';
        if (campo instanceof HTMLInputElement && campo.type === 'radio') {
          if (campo.checked) linhas.push(`${etiqueta}: ${limpar(campo.value)}`);
          continue;
        }
        if (campo instanceof HTMLInputElement && campo.type === 'checkbox') {
          if (campo.checked) linhas.push(`${etiqueta}: ${limpar(campo.value || 'sim')}`);
          continue;
        }
        const valor = limpar(campo.value);
        if (valor) linhas.push(`${etiqueta}: ${valor}`);
      }

      const corpo = linhas.join('\n');
      if (botaoWa && whatsapp) {
        botaoWa.href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(corpo)}`;
      }
      if (botaoMail && email) {
        botaoMail.href = `mailto:${email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;
      }
    };

    form.addEventListener('input', montar);
    form.addEventListener('change', montar);
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      montar();
    });
    montar();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', iniciar, { once: true });
} else {
  iniciar();
}

// This file is a module, not a classic script: it keeps its constants out of
// the global scope, where they would collide with the other bundles.
export {};
