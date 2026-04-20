import { apiRequest } from "@/services/apiClient";
import { Service, servicesCatalog } from "@/services/mockData";

export const getCatalog = async (): Promise<Service[]> => {
  return apiRequest<Service[]>("/services", {
    method: "GET",
    fallbackData: servicesCatalog,
  });
};
