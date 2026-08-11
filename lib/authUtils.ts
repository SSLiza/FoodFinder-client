import { Role } from "@/types";

/**
 * Returns the designated home dashboard route for a given user role.
 * USER  → /dashboard
 * OWNER → /owner
 * ADMIN → /admin
 */
export const getDashboardRoute = (role?: Role | string | null): string => {
  switch (role) {
    case "ADMIN":
      return "/admin";
    case "OWNER":
      return "/owner";
    case "USER":
    default:
      return "/dashboard";
  }
};
