import { AppointmentResponse } from '@/interfaces/response.interface';
import { format, getDay } from 'date-fns';

const DAYS: Record<number, number> = { 1: 0, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5, 0: 6 };
export function getDoctors(appointments: AppointmentResponse[]) {
  const grouped = appointments.reduce(
    (acc, ap) => {
      if (!acc[ap.doctorId]) {
        acc[ap.doctorId] = [];
      }
      acc[ap.doctorId].push(ap);
      return acc;
    },
    {} as Record<string, AppointmentResponse[]>,
  );

  const mapped = Object.entries(grouped).map(([doctorId, aps]) => ({
    [doctorId]: {
      name: aps[0].doctor.fullName,
      appointments: aps,
    },
  }));

  while (mapped.length < 7) {
    mapped.push({});
  }

  return mapped.slice(0, 7);
}
export function generateHours(start = 9, end = 22) {
  return Array.from({ length: end - start + 1 }, (_, i) => {
    const hour = start + i;
    const suffix = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour;
    return `${displayHour} ${suffix}`;
  });
}

export function schedulerDoctorsSanitizer(doctors: ReturnType<typeof getDoctors>) {
  return doctors.map((doctorItem, idx) => {
    // Slot vacío
    if (Object.keys(doctorItem).length === 0) {
      return [];
    }

    const doctorId = Object.keys(doctorItem)[0];
    const doctorData = doctorItem[doctorId];

    const hours = generateHours(); // mismo que en tu función original

    // Filtrar solo los appointments dentro del rango del week
    const filteredAppointments = doctorData.appointments;

    // ⬇️ MISMA LÓGICA QUE schedulerSanitizer
    return filteredAppointments.map((ap) => {
      const start = new Date(ap.startAt.replace(/Z$/, ''));
      const end = new Date(ap.endAt.replace(/Z$/, ''));

      const dayIndex = DAYS[getDay(start)];
      const startHour = format(start, 'h a').toUpperCase();
      const endHour = format(end, 'h a').toUpperCase();

      const startHourIndex = hours.indexOf(startHour);
      const endHourIndex = hours.indexOf(endHour);

      return {
        label: ap.patient.fullName, // equivalente a item.label
        subLabel: ap.treatment.name,
        startHourIndex,
        endHourIndex,
        span: endHourIndex - startHourIndex,
        dayIndex,
        original: ap,
        doctorIndex: idx,
      };
    });
  });
}
