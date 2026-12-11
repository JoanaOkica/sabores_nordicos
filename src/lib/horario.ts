/**
 * Opening hours: display rows and schema.org specifications, from one source.
 *
 * Deliberately NOT rendered as "open now" at build time. A static page built
 * on Tuesday morning that still claims "Aberto agora" on Sunday night is worse
 * than no indicator at all, and it is exactly the kind of detail that makes a
 * visitor stop trusting the rest of the page. The live state is added by
 * src/scripts/horario.ts in the visitor's browser, in Europe/Lisbon time, or
 * not at all.
 */
import { SITE } from './site.mjs';
import type { Lang } from '../i18n/routes.ts';

export const TIMEZONE = 'Europe/Lisbon';

const DIAS: Record<Lang, readonly string[]> = {
  pt: ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
};

const SCHEMA_DIAS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

export interface LinhaHorario {
  dias: string;
  horas: string | null;
}

function cap(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function nomeIntervalo(dias: readonly number[], lang: Lang): string {
  const nomes = DIAS[lang];
  if (dias.length === 0) return '';
  if (dias.length === 1) return cap(nomes[dias[0] as number] as string);

  // Contiguous run -> "Terça a sábado". Otherwise list them.
  const sorted = [...dias].sort((a, b) => a - b);
  const contiguo = sorted.every((d, i) => i === 0 || d === (sorted[i - 1] as number) + 1);
  if (contiguo) {
    const a = nomes[sorted[0] as number] as string;
    const b = nomes[sorted[sorted.length - 1] as number] as string;
    return lang === 'pt' ? `${cap(a)} a ${b}` : `${cap(a)} to ${b}`;
  }
  const lista = sorted.map((d) => nomes[d] as string);
  const last = lista.pop() as string;
  return `${cap(lista.join(', '))} ${lang === 'pt' ? 'e' : 'and'} ${last}`;
}

/** Display rows: open days first, then the closed days, as one line each. */
export function linhasHorario(lang: Lang): LinhaHorario[] {
  const porChave = new Map<string, { dias: number[]; horas: string[] }>();

  for (const bloco of SITE.hours) {
    const chave = bloco.days.join(',');
    const entrada = porChave.get(chave) ?? { dias: [...bloco.days], horas: [] };
    entrada.horas.push(`${bloco.opens}–${bloco.closes}`);
    porChave.set(chave, entrada);
  }

  const abertos: LinhaHorario[] = [...porChave.values()].map((e) => ({
    dias: nomeIntervalo(e.dias, lang),
    horas: e.horas.join('  ·  '),
  }));

  const fechados = SITE.closedDays;
  if (fechados.length > 0) {
    abertos.push({ dias: nomeIntervalo(fechados, lang), horas: null });
  }
  return abertos;
}

/** schema.org OpeningHoursSpecification, one entry per block. */
export function horarioSchema(): Record<string, unknown>[] {
  return SITE.hours.map((b) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: b.days.map((d) => `https://schema.org/${SCHEMA_DIAS[d] as string}`),
    opens: b.opens,
    closes: b.closes,
  }));
}

/**
 * The same hours as a compact, machine-checkable string for the browser
 * script: "2-6:10:00-14:00,2-6:15:00-19:00" is harder to get wrong than
 * re-deriving the shape client-side, and it keeps one source of truth.
 */
export function horarioCompacto(): string {
  return SITE.hours.map((b) => `${b.days.join('|')}:${b.opens}-${b.closes}`).join(',');
}
