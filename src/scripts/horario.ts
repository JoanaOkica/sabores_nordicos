/**
 * "Open now" / "Closed now".
 *
 * Computed in the browser, in Europe/Lisbon, from the same schedule the page
 * already renders. Doing it at build time would bake a sentence that is wrong
 * for most of the week; doing it in the visitor's own timezone would tell a
 * customer in Stockholm that the shop is shut when it is not.
 *
 * If anything at all goes wrong the slot stays empty and the full timetable —
 * which is in the HTML, always correct — is what the visitor reads.
 */
const TZ = 'Europe/Lisbon';

const TEXTO: Record<string, { aberto: string; fechado: string }> = {
  pt: { aberto: 'Aberto agora', fechado: 'Fechado agora' },
  en: { aberto: 'Open now', fechado: 'Closed now' },
};

interface Bloco {
  dias: number[];
  abre: number;
  fecha: number;
}

function minutos(hhmm: string): number {
  const [h, m] = hhmm.split(':');
  return Number(h) * 60 + Number(m);
}

function analisar(compacto: string): Bloco[] {
  return compacto
    .split(',')
    .map((parte) => {
      // Split on the FIRST colon only: the times contain colons too, and
      // `parte.split(':')` quietly turns "2|3:10:00-14:00" into four pieces.
      const corte = parte.indexOf(':');
      if (corte < 1) return null;
      const diasRaw = parte.slice(0, corte);
      const horasRaw = parte.slice(corte + 1);
      if (!diasRaw || !horasRaw) return null;
      const [abre, fecha] = horasRaw.split('-');
      if (!abre || !fecha) return null;
      const dias = diasRaw
        .split('|')
        .map(Number)
        .filter((d) => Number.isInteger(d) && d >= 0 && d <= 6);
      if (dias.length === 0) return null;
      return { dias, abre: minutos(abre), fecha: minutos(fecha) };
    })
    .filter((b): b is Bloco => b !== null);
}

/** Current weekday (0 = Sunday) and minute-of-day, in Lisbon. */
function agoraEmLisboa(): { dia: number; minuto: number } {
  const partes = new Intl.DateTimeFormat('en-GB', {
    timeZone: TZ,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(new Date());

  const obter = (t: string): string => partes.find((p) => p.type === t)?.value ?? '';
  const semana = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dia = semana.indexOf(obter('weekday'));
  const hora = Number(obter('hour'));
  const minuto = Number(obter('minute'));
  return { dia, minuto: hora * 60 + minuto };
}

function aplicar(): void {
  const lang = document.documentElement.lang.startsWith('en') ? 'en' : 'pt';
  const palavras = TEXTO[lang] ?? TEXTO['pt'];
  if (!palavras) return;

  document.querySelectorAll<HTMLElement>('[data-horario]').forEach((raiz) => {
    const blocos = analisar(raiz.dataset['horario'] ?? '');
    if (blocos.length === 0) return;

    const { dia, minuto } = agoraEmLisboa();
    if (dia < 0) return;

    const aberto = blocos.some(
      (b) => b.dias.includes(dia) && minuto >= b.abre && minuto < b.fecha,
    );

    const slot = raiz.querySelector<HTMLElement>('[data-horario-estado-slot]');
    const dot = raiz.querySelector<HTMLElement>('[data-horario-dot]');
    const texto = raiz.querySelector<HTMLElement>('[data-horario-texto]');
    if (!slot || !dot || !texto) return;

    slot.classList.remove('hidden');
    slot.classList.add('flex');
    slot.dataset['estado'] = aberto ? 'aberto' : 'fechado';
    dot.className = `size-2 shrink-0 ${aberto ? 'bg-stock-in' : 'bg-line'}`;
    texto.className = aberto ? 'text-stock-in' : 'text-muted';
    texto.textContent = aberto ? palavras.aberto : palavras.fechado;
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', aplicar, { once: true });
} else {
  aplicar();
}
// Keep it honest if the page is left open across opening or closing time.
window.setInterval(aplicar, 60_000);

// This file is a module, not a classic script: it keeps its constants out of
// the global scope, where they would collide with the other bundles.
export {};
