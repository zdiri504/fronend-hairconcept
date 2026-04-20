import { apiRequest } from "@/services/apiClient";
import { Product, productsCatalog } from "@/services/mockData";

export const getProducts = async (): Promise<Product[]> => {
  return apiRequest<Product[]>("/products", {
    method: "GET",
    fallbackData: productsCatalog,
  });
};
