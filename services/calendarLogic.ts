
import { CleaningWeek, Person } from '../types';

// Rotazione equa su cicli di 4 settimane: ognuno fa 1 volta cucina, cestino e
// ingresso+lavanderia e 2 volte il proprio bagno. Ogni settimana una sola persona
// ha 2 mansioni, e a turno tocca a tutti.
// Bagni separati: bagno1 = Mattia/Martina, bagno2 = Shapa/Alessandro
const rotationPattern: Record<string, Person[]> = {
  cucina: ['Shapa', 'Martina', 'Alessandro', 'Mattia'],
  cestino: ['Martina', 'Shapa', 'Mattia', 'Alessandro'],
  bagno1: ['Mattia', 'Martina'], // Solo Mattia e Martina
  bagno2: ['Shapa', 'Alessandro'], // Solo Shapa e Alessandro
  ingressoLavanderia: ['Alessandro', 'Mattia', 'Martina', 'Shapa']
};

export const generateCalendar = (): CleaningWeek[] => {
  const weeks: CleaningWeek[] = [];
  // Data di inizio: 9 febbraio 2025 (domenica)
  let currentStart = new Date(2025, 1, 9);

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

export const isCurrentWeek = (start: Date, end: Date): boolean => {
  const now = new Date();
  return now >= start && now <= end;
};

export const formatDateRange = (start: Date, end: Date, lang: 'it' | 'en' = 'it'): string => {
  const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' };
  const locale = lang === 'it' ? 'it-IT' : 'en-US';
  const displayYear = end.getFullYear();

  return `${start.toLocaleDateString(locale, options)} - ${end.toLocaleDateString(locale, options)} ${displayYear}`;
};
