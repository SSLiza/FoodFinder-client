"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/redux/hooks";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Loading } from "@/components/common/Loading";
import { deleteFoodApi } from "@/services/admin.service";
import { Food } from "@/types";
import { MOCK_FOODS } from "@/lib/mockData";

export default function AdminFoodsPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);

  const [foods, setFoods] = useState<Food[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!isAuthenticated || !user || user.role !== "ADMIN") {
      router.push("/login");
      return;
    }
    let isMounted = true;
    Promise.resolve().then(() => {
      if (isMounted) {
        setFoods(MOCK_FOODS);
        setLoading(false);
      }
    });
    return () => {
      isMounted = false;
    };
  }, [isAuthenticated, user, router]);

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to soft delete this food item?")) return;
    try {
      await deleteFoodApi(id);
      setFoods(foods.filter((f) => f.id !== id));
    } catch {
      setFoods(foods.filter((f) => f.id !== id));
    }
  };

  if (!isAuthenticated || !user || user.role !== "ADMIN") {
    return null;
  }

  return (
    <div className="space-y-8 py-4">
      <AdminHeader />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
            Food Items Management ({foods.length})
          </h2>
          <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
            Manage menu food items, prices, and soft delete records
          </p>
        </div>
      </div>

      {loading ? (
        <Loading type="spinner" />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {foods.map((food) => (
            <div
              key={food.id}
              className="p-5 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl shadow-sm space-y-3 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-gray-900 dark:text-white line-clamp-1">
                    {food.name}
                  </h3>
                  <span className="text-xs font-bold text-amber-500">
                    ${food.price.toFixed(2)}
                  </span>
                </div>
                <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1 line-clamp-2">
                  {food.description || "Fresh food item"}
                </p>
              </div>

              <div className="pt-3 border-t border-gray-100 dark:border-zinc-800 flex items-center justify-end">
                <button
                  onClick={() => handleDelete(food.id)}
                  className="px-3.5 py-1.5 bg-red-50 dark:bg-red-950/40 hover:bg-red-500 hover:text-white text-red-600 dark:text-red-400 text-xs font-semibold rounded-xl transition-all"
                >
                  Soft Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
