import api from "./api";
import { User, Role } from "@/types";

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  role?: Role;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

export const registerApi = async (data: RegisterInput): Promise<{ user: User; token: string }> => {
  const response = await api.post<AuthResponse>("/auth/register", data);
  return response.data.data;
};

export const loginApi = async (data: LoginInput): Promise<{ user: User; token: string }> => {
  const response = await api.post<AuthResponse>("/auth/login", data);
  return response.data.data;
};

export const getMeApi = async (): Promise<User> => {
  const response = await api.get<{ success: boolean; data: User }>("/auth/me");
  return response.data.data;
};
