import api from "./api";
import { Category } from "@/types";

export interface CategoryListResponse {
  success: boolean;
  message: string;
  data: Category[];
}

export const fetchCategories = async (): Promise<Category[]> => {
  const response = await api.get<CategoryListResponse>("/categories");
  return response.data.data;
};
