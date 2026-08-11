import api from "./api";
import { User, Category, Restaurant, Food, Review, Role } from "@/types";

export interface AdminStats {
  totalUsers: number;
  totalRestaurants: number;
  totalFoods: number;
  totalReviews: number;
  pendingRestaurants: number;
  pendingReviews: number;
}

export const fetchAdminStatsApi = async (): Promise<AdminStats> => {
  const response = await api.get<{ success: boolean; data: AdminStats }>("/users/stats");
  return response.data.data;
};

export const fetchUsersApi = async (): Promise<User[]> => {
  const response = await api.get<{ success: boolean; data: User[] }>("/users");
  return response.data.data;
};

export const updateUserRoleApi = async (id: string, role: Role): Promise<User> => {
  const response = await api.patch<{ success: boolean; data: User }>(`/users/${id}`, { role });
  return response.data.data;
};

export const deleteUserApi = async (id: string): Promise<void> => {
  await api.delete(`/users/${id}`);
};

export const createCategoryApi = async (data: Partial<Category>): Promise<Category> => {
  const response = await api.post<{ success: boolean; data: Category }>("/categories", data);
  return response.data.data;
};

export const updateCategoryApi = async (id: string, data: Partial<Category>): Promise<Category> => {
  const response = await api.patch<{ success: boolean; data: Category }>(`/categories/${id}`, data);
  return response.data.data;
};

export const deleteCategoryApi = async (id: string): Promise<void> => {
  await api.delete(`/categories/${id}`);
};

export const createRestaurantApi = async (data: Partial<Restaurant>): Promise<Restaurant> => {
  const response = await api.post<{ success: boolean; data: Restaurant }>("/restaurants", data);
  return response.data.data;
};

export const updateRestaurantApi = async (id: string, data: Partial<Restaurant>): Promise<Restaurant> => {
  const response = await api.patch<{ success: boolean; data: Restaurant }>(`/restaurants/${id}`, data);
  return response.data.data;
};

export const deleteRestaurantApi = async (id: string): Promise<void> => {
  await api.delete(`/restaurants/${id}`);
};

export const createFoodApi = async (data: Partial<Food>): Promise<Food> => {
  const response = await api.post<{ success: boolean; data: Food }>("/foods", data);
  return response.data.data;
};

export const updateFoodApi = async (id: string, data: Partial<Food>): Promise<Food> => {
  const response = await api.patch<{ success: boolean; data: Food }>(`/foods/${id}`, data);
  return response.data.data;
};

export const deleteFoodApi = async (id: string): Promise<void> => {
  await api.delete(`/foods/${id}`);
};

export const fetchAllReviewsAdminApi = async (): Promise<Review[]> => {
  const response = await api.get<{ success: boolean; data: Review[] }>("/reviews", {
    params: { status: "ALL" },
  });
  return response.data.data;
};

export const updateReviewStatusApi = async (id: string, status: string): Promise<Review> => {
  const response = await api.patch<{ success: boolean; data: Review }>(`/reviews/${id}`, { status });
  return response.data.data;
};

export const deleteReviewAdminApi = async (id: string): Promise<void> => {
  await api.delete(`/reviews/${id}`);
};
