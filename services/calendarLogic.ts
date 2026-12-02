
import { CleaningWeek, Person } from '../types';

// Rotazione equa su cicli di 4 settimane: ognuno fa 1 volta cucina, cestino e
// ingresso+lavanderia e 2 volte il proprio bagno. Ogni settimana una sola persona
// ha 2 mansioni, e a turno tocca a tutti.
// Bagni separati: bagno1 = Mattia/Martina, bagno2 = Balì/Alessandro
const rotationPattern: Record<string, Person[]> = {
  cucina: ['Balì', 'Martina', 'Alessandro', 'Mattia'],
  cestino: ['Martina', 'Balì', 'Mattia', 'Alessandro'],
  bagno1: ['Mattia', 'Martina'], // Solo Mattia e Martina
  bagno2: ['Balì', 'Alessandro'], // Solo Balì e Alessandro
  ingressoLavanderia: ['Alessandro', 'Mattia', 'Martina', 'Balì']
};

export const generateCalendar = (): CleaningWeek[] => {
  const weeks: CleaningWeek[] = [];
  // Data di inizio: 10 febbraio 2025 (lunedì). Settimana: lunedì 00:00 → domenica 23:59
  let currentStart = new Date(2025, 1, 10);

  for (let i = 0; i < 105; i++) {
    const weekId = i + 1;
    const endDate = new Date(currentStart);
    endDate.setDate(currentStart.getDate() + 6);
    endDate.setHours(23, 59, 59);

    weeks.push({
      id: weekId,
      startDate: new Date(currentStart),
      endDate: new Date(endDate),
      cucina: rotationPattern.cucina[i % rotationPattern.cucina.length],
      cestino: rotationPattern.cestino[i % rotationPattern.cestino.length],
      bagno1: rotationPattern.bagno1[i % rotationPattern.bagno1.length],
      bagno2: rotationPattern.bagno2[i % rotationPattern.bagno2.length],
      ingressoLavanderia: rotationPattern.ingressoLavanderia[i % rotationPattern.ingressoLavanderia.length],
    });

    currentStart.setDate(currentStart.getDate() + 7);
  }
  return weeks;
};

// "Adesso". Solo in sviluppo si può simulare una data con ?now=2026-12-06T18:00 nell'URL
export const getNow = (): Date => {
  // @ts-ignore - import.meta.env è fornito da Vite
  if (import.meta.env?.DEV) {
    const override = new URLSearchParams(window.location.search).get('now');
    if (override && !isNaN(Date.parse(override))) return new Date(override);
  }
  return new Date();
};

// Ore prima della fine della settimana (domenica 23:59) in cui scatta l'avviso
export const DEADLINE_WARNING_HOURS = 48;

export const isDeadlineNear = (end: Date, now: Date = getNow()): boolean => {
  const msLeft = end.getTime() - now.getTime();
  return msLeft > 0 && msLeft <= DEADLINE_WARNING_HOURS * 60 * 60 * 1000;
};

export const isCurrentWeek = (start: Date, end: Date): boolean => {
  const now = getNow();
  return now >= start && now <= end;
};

export const formatDateRange = (start: Date, end: Date, lang: 'it' | 'en' = 'it'): string => {
  const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' };
  const locale = lang === 'it' ? 'it-IT' : 'en-US';
  const displayYear = end.getFullYear();

  return `${start.toLocaleDateString(locale, options)} - ${end.toLocaleDateString(locale, options)} ${displayYear}`;
};
