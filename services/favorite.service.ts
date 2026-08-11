import api from "./api";
import { Restaurant, Food } from "@/types";

export interface ToggleFavoriteInput {
  restaurantId?: string;
  foodId?: string;
}

export interface UserFavoritesResponse {
  restaurants: Restaurant[];
  foods: Food[];
  favoriteRestaurantIds: string[];
  favoriteFoodIds: string[];
}

export const toggleFavoriteApi = async (
  data: ToggleFavoriteInput
): Promise<{ isFavorite: boolean; message: string }> => {
  const response = await api.post<{
    success: boolean;
    data: { isFavorite: boolean; message: string };
  }>("/favorites", data);
  return response.data.data;
};

export const fetchUserFavoritesApi = async (): Promise<UserFavoritesResponse> => {
  const response = await api.get<{
    success: boolean;
    data: UserFavoritesResponse;
  }>("/favorites");
  return response.data.data;
};

export const deleteFavoriteApi = async (id: string): Promise<void> => {
  await api.delete(`/favorites/${id}`);
};
