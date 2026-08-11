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

export default function OwnerRestaurantDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const { user, isAuthenticated } = useAppSelector((state) => state.auth);

  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [foods, setFoods] = useState<Food[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Food Form Modal
  const [showFoodModal, setShowFoodModal] = useState<boolean>(false);
  const [editFood, setEditFood] = useState<Food | null>(null);
  const [submittingFood, setSubmittingFood] = useState<boolean>(false);

  useEffect(() => {
    if (!isAuthenticated || !user || user.role !== "OWNER" || !id) {
      if (!isAuthenticated || !user || user.role !== "OWNER") {
        router.push("/login");
      }
      return;
    }

    let isMounted = true;
    fetchOwnerRestaurantByIdApi(id)
      .then((data) => {
        if (isMounted) {
          setRestaurant(data);
          setFoods(data.foods || []);
          setLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (isMounted) {
          const message = err instanceof Error ? err.message : "Failed to load restaurant details.";
          setError(message);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [id, isAuthenticated, user, router]);

  const loadData = async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchOwnerRestaurantByIdApi(id);
      setRestaurant(data);
      setFoods(data.foods || []);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to load restaurant details.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateFood = async (data: Partial<Food>) => {
    setSubmittingFood(true);
    try {
      await createOwnerFoodApi(id, data);
      setShowFoodModal(false);
      loadData();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to add food item.";
      alert(message);
    } finally {
      setSubmittingFood(false);
    }
  };

  const handleEditFoodSubmit = async (data: Partial<Food>) => {
    if (!editFood) return;
    setSubmittingFood(true);
    try {
      await updateOwnerFoodApi(editFood.id, data);
      setEditFood(null);
      loadData();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to update food item.";
      alert(message);
    } finally {
      setSubmittingFood(false);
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
        <ErrorState message={error || "Restaurant details could not be loaded."} />
      </div>
    );
  }

  return (
    <div className="space-y-8 py-4">
      <OwnerHeader />

      {/* HEADER BANNER */}
      <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold ${
                restaurant.status === "APPROVED"
                  ? "bg-green-100 dark:bg-green-950/60 text-green-700 dark:text-green-300"
                  : restaurant.status === "PENDING"
                  ? "bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300"
                  : "bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-300"
              }`}
            >
              Status: {restaurant.status}
            </span>
            <span className="text-xs font-bold text-gray-400">
              {restaurant.category?.name}
            </span>
          </div>

          <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
            {restaurant.name}
          </h1>

          <p className="text-sm text-gray-500 dark:text-zinc-400">
            📍 {restaurant.address}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href={`/owner/restaurants/${id}/foods`}
            className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow-md transition-all"
          >
            Manage Food Menu ({foods.length})
          </Link>
        </div>
      </div>

      {/* FOOD MENU SECTION */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            Menu Dishes & Items ({foods.length})
          </h3>
          <button
            onClick={() => {
              setEditFood(null);
              setShowFoodModal(true);
            }}
            className="px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold text-xs rounded-xl shadow-sm transition-all"
          >
            + Add New Dish
          </button>
        </div>

        <FoodManagementTable
          foods={foods}
          onEdit={(f) => setEditFood(f)}
          onDelete={handleDeleteFood}
        />
      </div>

      {/* ADD / EDIT FOOD MODAL */}
      {(showFoodModal || editFood) && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white dark:bg-zinc-900 rounded-3xl p-2 max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white p-4 pb-0">
              {editFood ? "Edit Food Item" : "Add New Food Item"}
            </h3>
            <FoodForm
              initialValues={editFood || undefined}
              onSubmit={editFood ? handleEditFoodSubmit : handleCreateFood}
              onCancel={() => {
                setShowFoodModal(false);
                setEditFood(null);
              }}
              submitting={submittingFood}
            />
          </div>
        </div>
      )}
    </div>
  );
}
