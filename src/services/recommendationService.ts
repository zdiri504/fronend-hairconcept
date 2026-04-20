import { apiRequest } from "@/services/apiClient";

export type RecommendedService = {
  serviceId: string;
  usageCount?: number;
  bookingCount?: number;
  name: string;
  description: string;
  price: number;
  duration: number;
  kind: "service" | "package";
  reason: string;
};

export type RecommendedPack = {
  id: string;
  name: string;
  description: string;
  serviceIds: string[];
  discountPercent: number;
  reason: string;
};

export type RecommendedPromotion = {
  id: string;
  code: string;
  label: string;
  discountPercent: number;
  startsAt: string | null;
  endsAt: string | null;
  reason: string;
};

export type RecommendationPayload = {
  profile: {
    visitCount: number;
    lastLoginAt: string | null;
    lastActivityAt: string | null;
  };
  personalizedServices: RecommendedService[];
  popularServices: RecommendedService[];
  packSuggestions: RecommendedPack[];
  promotionSuggestions: RecommendedPromotion[];
};

const fallbackRecommendation: RecommendationPayload = {
  profile: {
    visitCount: 0,
    lastLoginAt: null,
    lastActivityAt: null,
  },
  personalizedServices: [],
  popularServices: [],
  packSuggestions: [],
  promotionSuggestions: [],
};

export const getMyRecommendations = async (): Promise<RecommendationPayload> => {
  return apiRequest<RecommendationPayload>("/recommendations/me", {
    method: "GET",
    fallbackData: fallbackRecommendation,
  });
};
