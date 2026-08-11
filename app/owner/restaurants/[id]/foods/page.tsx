"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useAppSelector } from "@/redux/hooks";
import { OwnerHeader } from "@/components/owner/OwnerHeader";
import { FoodManagementTable } from "@/components/owner/FoodManagementTable";
import { FoodForm } from "@/components/owner/FoodForm";
import { Loading } from "@/components/common/Loading";
import { ErrorState } from "@/components/common/ErrorState";
import {
  fetchOwnerRestaurantByIdApi,
  createOwnerFoodApi,
  updateOwnerFoodApi,
  deleteOwnerFoodApi,
} from "@/services/owner.service";
import { Restaurant, Food } from "@/types";

export default function OwnerRestaurantFoodsPage() {
  const params = useParams();
  const router = useRouter();
  const restaurantId = params?.id as string;

  const { user, isAuthenticated } = useAppSelector((state) => state.auth);

  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [foods, setFoods] = useState<Food[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [showModal, setShowModal] = useState<boolean>(false);
  const [editFood, setEditFood] = useState<Food | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);

  useEffect(() => {
    if (!isAuthenticated || !user || user.role !== "OWNER" || !restaurantId) {
      if (!isAuthenticated || !user || user.role !== "OWNER") {
        router.push("/login");
      }
      return;
    }

    let isMounted = true;
    fetchOwnerRestaurantByIdApi(restaurantId)
      .then((data) => {
        if (isMounted) {
          setRestaurant(data);
          setFoods(data.foods || []);
          setLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (isMounted) {
          const message = err instanceof Error ? err.message : "Failed to load food menu.";
          setError(message);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [restaurantId, isAuthenticated, user, router]);

  const loadData = async () => {
    if (!restaurantId) return;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchOwnerRestaurantByIdApi(restaurantId);
      setRestaurant(data);
      setFoods(data.foods || []);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to load food menu.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateFood = async (data: Partial<Food>) => {
    setSubmitting(true);
    try {
      await createOwnerFoodApi(restaurantId, data);
      setShowModal(false);
      loadData();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to create food item.";
      alert(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditFood = async (data: Partial<Food>) => {
    if (!editFood) return;
    setSubmitting(true);
    try {
      await updateOwnerFoodApi(editFood.id, data);
      setEditFood(null);
      loadData();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to update food item.";
      alert(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteFood = async (foodId: string) => {
    if (!window.confirm("Are you sure you want to soft delete this food item?")) return;
    try {
      await deleteOwnerFoodApi(foodId);
      loadData();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to delete food item.";
      alert(message);
    }
  };

  if (loading) {
    return (
      <div className="py-12">
        <Loading type="spinner" />
      </div>
    );
  }

  if (error || !restaurant) {
    return (
      <div className="py-12 space-y-4">
        <OwnerHeader />
        <ErrorState message={error || "Food menu could not be loaded."} />
      </div>
    );
  }

  return (
    <div className="space-y-8 py-4">
      <OwnerHeader />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-amber-500 mb-1">
            <Link href="/owner/restaurants" className="hover:underline">
              My Restaurants
            </Link>
            <span>/</span>
            <span>{restaurant.name}</span>
          </div>
          <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
            Menu Items ({foods.length})
          </h2>
          <p className="text-sm text-gray-500 dark:text-zinc-400">
            Add, update prices, or soft delete menu dishes for {restaurant.name}
          </p>
        </div>

        <button
          onClick={() => {
            setEditFood(null);
            setShowModal(true);
          }}
          className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm rounded-xl shadow-md transition-all active:scale-98"
        >
          + Add New Food Item
        </button>
      </div>

      <FoodManagementTable
        foods={foods}
        onEdit={(f) => setEditFood(f)}
        onDelete={handleDeleteFood}
      />

      {(showModal || editFood) && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white dark:bg-zinc-900 rounded-3xl p-2 max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white p-4 pb-0">
              {editFood ? "Edit Food Item" : "Add New Food Item"}
            </h3>
            <FoodForm
              initialValues={editFood || undefined}
              onSubmit={editFood ? handleEditFood : handleCreateFood}
              onCancel={() => {
                setShowModal(false);
                setEditFood(null);
              }}
              submitting={submitting}
            />
          </div>
        </div>
      )}
    </div>
  );
}
