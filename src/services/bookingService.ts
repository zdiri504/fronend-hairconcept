import { apiRequest } from "@/services/apiClient";
import { Appointment, barberList, slotList } from "@/services/mockData";

export type BookingPayload = {
  serviceId: string;
  date: string;
  slot: string;
  barberId?: string;
  note?: string;
};

export const getBarbers = async () => {
  return apiRequest("/barbers", {
    method: "GET",
    fallbackData: barberList,
  });
};

export const getAvailableSlots = async (date: string) => {
  return apiRequest<string[]>(`/appointments/slots?date=${date}`, {
    method: "GET",
    fallbackData: slotList,
  });
};

export const createBooking = async (payload: BookingPayload) => {
  return apiRequest<Appointment>("/appointments", {
    method: "POST",
    body: JSON.stringify(payload),
    fallbackData: {
      id: `app-${Date.now()}`,
      serviceId: payload.serviceId,
      serviceName: "Réservation confirmée",
      date: payload.date,
      slot: payload.slot,
      barberName: payload.barberId,
      status: "upcoming",
    } as Appointment,
  });
};
