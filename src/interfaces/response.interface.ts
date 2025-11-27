import { modalityEnum } from '@/enum/modality.enum';

export interface DoctorResponse {
  id: string;
  fullName: string;
  specialty: string;
  city: string;
  address: string;
  phoneCountryCode: string;
  phoneNumber: string;
  rating: number;
  reviewCount: number;
  sourceProfileUrl: string;
  availability: AvailabilityResponse[];
  treatments: TreatmentsResponse[];
}

export interface AvailabilityResponse {
  id: string;
  doctorId: string;
  startAt: string;
  endAt: string;
  modality: modalityEnum;
}

export interface TreatmentsResponse {
  id: string;
  doctorId: string;
  name: string;
  price: number;
  currency: string;
  durationMinutes: number;
}

export interface AppointmentResponse {
  id: string;
  doctorId: string;
  patientId: string;
  treatmentId: string;
  startAt: string;
  endAt: string;
  status: string;
  doctor: Doctor;
  patient: Patient;
  treatment: Treatment;
}

export interface Doctor {
  id: string;
  fullName: string;
  specialty: string;
  city: string;
}

export interface Patient {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
}

export interface Treatment {
  id: string;
  name: string;
  price: string;
  currency: string;
}
