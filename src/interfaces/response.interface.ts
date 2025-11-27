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
