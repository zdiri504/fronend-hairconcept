import { apiRequest } from "@/services/apiClient";

export type CartProduct = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category?: string;
};

export type CartItem = {
  productId: string;
  quantity: number;
  product: CartProduct;
};

export type CartPayload = {
  items: CartItem[];
  itemCount: number;
  total: number;
};

export const getMyCart = async (): Promise<CartPayload> => {
  return apiRequest<CartPayload>("/cart", { method: "GET" });
};

export const addCartItem = async (productId: string, quantity = 1): Promise<CartPayload> => {
  return apiRequest<CartPayload>("/cart/items", {
    method: "POST",
    body: JSON.stringify({ productId: Number(productId), quantity }),
  });
};

export const updateCartItem = async (productId: string, quantity: number): Promise<CartPayload> => {
  return apiRequest<CartPayload>(`/cart/items/${encodeURIComponent(productId)}`, {
    method: "PATCH",
    body: JSON.stringify({ quantity }),
  });
};

export const removeCartItem = async (productId: string): Promise<CartPayload> => {
  return apiRequest<CartPayload>(`/cart/items/${encodeURIComponent(productId)}`, {
    method: "DELETE",
  });
};

export const clearMyCart = async (): Promise<CartPayload> => {
  return apiRequest<CartPayload>("/cart/clear", { method: "DELETE" });
};
