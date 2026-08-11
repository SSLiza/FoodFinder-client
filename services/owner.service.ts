import api from "./api";
import { Restaurant, Food, Review } from "@/types";

export interface OwnerStats {
  totalRestaurants: number;
  totalFoods: number;
  totalReviews: number;
  averageRating: number;
  pendingRestaurants: number;
  approvedRestaurants: number;
}

export const fetchOwnerStatsApi = async (): Promise<OwnerStats> => {
  const response = await api.get<{ success: boolean; data: OwnerStats }>("/owner/dashboard");
  return response.data.data;
};

export const fetchOwnerRestaurantsApi = async (): Promise<Restaurant[]> => {
  const response = await api.get<{ success: boolean; data: Restaurant[] }>("/owner/restaurants");
  return response.data.data;
};

export const fetchOwnerRestaurantByIdApi = async (id: string): Promise<Restaurant> => {
  const response = await api.get<{ success: boolean; data: Restaurant }>(`/owner/restaurants/${id}`);
  return response.data.data;
};

export const createOwnerRestaurantApi = async (data: Partial<Restaurant>): Promise<Restaurant> => {
  const response = await api.post<{ success: boolean; data: Restaurant }>("/owner/restaurants", data);
  return response.data.data;
};

export const updateOwnerRestaurantApi = async (id: string, data: Partial<Restaurant>): Promise<Restaurant> => {
  const response = await api.patch<{ success: boolean; data: Restaurant }>(`/owner/restaurants/${id}`, data);
  return response.data.data;
};

export const deleteOwnerRestaurantApi = async (id: string): Promise<void> => {
  await api.delete(`/owner/restaurants/${id}`);
};

export const fetchOwnerFoodsApi = async (restaurantId: string): Promise<Food[]> => {
  const response = await api.get<{ success: boolean; data: Food[] }>(`/owner/restaurants/${restaurantId}/foods`);
  return response.data.data;
};

export const createOwnerFoodApi = async (restaurantId: string, data: Partial<Food>): Promise<Food> => {
  const response = await api.post<{ success: boolean; data: Food }>(`/owner/restaurants/${restaurantId}/foods`, data);
  return response.data.data;
};

export const updateOwnerFoodApi = async (id: string, data: Partial<Food>): Promise<Food> => {
  const response = await api.patch<{ success: boolean; data: Food }>(`/owner/foods/${id}`, data);
  return response.data.data;
};

export const deleteOwnerFoodApi = async (id: string): Promise<void> => {
  await api.delete(`/owner/foods/${id}`);
};

export const fetchOwnerReviewsApi = async (): Promise<Review[]> => {
  const response = await api.get<{ success: boolean; data: Review[] }>("/owner/reviews");
  return response.data.data;
};
