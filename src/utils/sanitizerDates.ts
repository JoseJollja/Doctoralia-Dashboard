import { modalityEnum } from '@/enum/modality.enum';
import { AvailabilityResponse } from '@/interfaces/response.interface';
import { SanitizerDates } from '@/interfaces/type';
import { addDays, differenceInDays, format, isToday, isTomorrow } from 'date-fns';
import { es } from 'date-fns/locale';

export function sanitizeDate(
  availability: AvailabilityResponse[],
  type: modalityEnum,
): SanitizerDates[] {
  // Filtrar por modalidad (online / presencial)
  const filtered = availability.filter((a) => a.modality === type);

  // Agrupar slots en un mapa { fecha: slots[] }
  const grouped = groupByDay(filtered);

  // Obtener rango desde HOY hasta la última fecha
  const today = new Date();
  const lastDate = getLastDate(filtered);

  const diffDays = differenceInDays(lastDate, today);

  // Averiguar la cantidad máxima de horas en un día
  const maxHours = Math.max(...Object.values(grouped).map((items) => items.length), 0);

  // Generar salida continua desde hoy → última fecha
  const result: SanitizerDates[] = [];

  for (let i = 0; i <= diffDays; i++) {
    const date = addDays(today, i);
    const key = format(date, 'yyyy-MM-dd');
    const items = grouped[key] ?? [];

    // Parsear label: Hoy, Mañana, Vie, Sáb...
    const dayParsed = parseDate(key);

    // Formato corto: "26 nov"
    const dateParsed = format(date, 'd MMM', { locale: es });

    // Generar horas rellenas
    const hours = items.map((i) => {
      const startHour = format(new Date(i.startAt), 'hh:mm aa');
      const endHour = format(new Date(i.endAt), 'hh:mm aa');
      return `${startHour} - ${endHour}`;
    });

    // Rellenar con "-"
    while (hours.length < maxHours) {
      hours.push('-');
    }

    result.push({
      day: dayParsed,
      date: dateParsed,
      hours,
    });
  }

  return result;
}

export function parseDate(dateString: string) {
  const date = new Date(dateString);

  if (isToday(date)) return 'Hoy';
  if (isTomorrow(date)) return 'Mañana';

  return format(date, 'EEE', { locale: es });
}

function groupByDay(slots: AvailabilityResponse[]) {
  return slots.reduce((acc: Record<string, AvailabilityResponse[]>, slot) => {
    const key = format(new Date(slot.startAt), 'yyyy-MM-dd');
    if (!acc[key]) acc[key] = [];
    acc[key].push(slot);
    return acc;
  }, {});
}

function getLastDate(slots: AvailabilityResponse[]) {
  if (slots.length === 0) return new Date();
  return new Date(Math.max(...slots.map((s) => new Date(s.startAt).getTime())));
}
