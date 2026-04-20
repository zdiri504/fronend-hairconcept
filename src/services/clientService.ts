import { apiRequest } from "@/services/apiClient";
import {
  Appointment,
  UserProfile,
  mockAppointments,
  mockUserProfile,
} from "@/services/mockData";

export const getAppointmentHistory = async (): Promise<Appointment[]> => {
  return apiRequest<Appointment[]>("/appointments/history", {
    method: "GET",
    fallbackData: mockAppointments,
  });
};

export const cancelAppointment = async (appointmentId: string): Promise<{ success: boolean }> => {
  return apiRequest<{ success: boolean }>(`/appointments/${appointmentId}/cancel`, {
    method: "PATCH",
    fallbackData: { success: true },
  });
};

export const getProfile = async (): Promise<UserProfile> => {
  return apiRequest<UserProfile>("/users/me", {
    method: "GET",
    fallbackData: mockUserProfile,
  });
};

export const updateProfileRequest = async (
  profile: UserProfile,
): Promise<UserProfile> => {
  return apiRequest<UserProfile>("/users/me", {
    method: "PUT",
    body: JSON.stringify(profile),
    fallbackData: profile,
  });
};
