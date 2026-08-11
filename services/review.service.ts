import api from "./api";
import { Review } from "@/types";

export interface CreateReviewInput {
  restaurantId: string;
  rating: number;
  comment?: string;
}

export interface UpdateReviewInput {
  rating?: number;
  comment?: string;
}

export const createReviewApi = async (data: CreateReviewInput): Promise<Review> => {
  const response = await api.post<{ success: boolean; data: Review }>("/reviews", data);
  return response.data.data;
};

export const fetchReviewsApi = async (params: {
  restaurantId?: string;
  userId?: string;
  page?: number;
}): Promise<Review[]> => {
  const response = await api.get<{ success: boolean; data: Review[] }>("/reviews", {
    params,
  });
  return response.data.data;
};

export const updateReviewApi = async (
  id: string,
  data: UpdateReviewInput
): Promise<Review> => {
  const response = await api.patch<{ success: boolean; data: Review }>(
    `/reviews/${id}`,
    data
  );
  return response.data.data;
};

export const deleteReviewApi = async (id: string): Promise<void> => {
  await api.delete(`/reviews/${id}`);
};
