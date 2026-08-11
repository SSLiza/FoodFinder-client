"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAppSelector } from "@/redux/hooks";
import { OwnerHeader } from "@/components/owner/OwnerHeader";
import { RestaurantManagementTable } from "@/components/owner/RestaurantManagementTable";
import { RestaurantForm } from "@/components/owner/RestaurantForm";
import { Loading } from "@/components/common/Loading";
import {
  fetchOwnerRestaurantsApi,
  updateOwnerRestaurantApi,
  deleteOwnerRestaurantApi,
} from "@/services/owner.service";
import { Restaurant } from "@/types";

export default function OwnerRestaurantsPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);

  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [editRestaurant, setEditRestaurant] = useState<Restaurant | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);

  useEffect(() => {
    if (!isAuthenticated || !user || user.role !== "OWNER") {
      router.push("/login");
      return;
    }

    let isMounted = true;
    fetchOwnerRestaurantsApi()
      .then((res) => {
        if (isMounted) {
          setRestaurants(res);
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setRestaurants([]);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [isAuthenticated, user, router]);

  const loadRestaurants = () => {
    setLoading(true);
    fetchOwnerRestaurantsApi()
      .then((res) => setRestaurants(res))
      .catch(() => setRestaurants([]))
      .finally(() => setLoading(false));
  };

  const handleEditSubmit = async (data: Partial<Restaurant>) => {
    if (!editRestaurant) return;
    setSubmitting(true);
    try {
      await updateOwnerRestaurantApi(editRestaurant.id, data);
      setEditRestaurant(null);
      loadRestaurants();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to update restaurant.";
      alert(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to soft delete this restaurant?")) return;
    try {
      await deleteOwnerRestaurantApi(id);
      loadRestaurants();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to delete restaurant.";
      alert(message);
    }
  };

  if (!isAuthenticated || !user || user.role !== "OWNER") {
    return null;
  }

  return (
    <div className="space-y-8 py-4">
      <OwnerHeader />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
            My Restaurants ({restaurants.length})
          </h2>
          <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
            View approval status, update details, and manage food menus
          </p>
        </div>

        <Link
          href="/owner/restaurants/new"
          className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm rounded-xl shadow-md transition-all active:scale-98"
        >
          + Submit New Restaurant
        </Link>
      </div>

      {loading ? (
        <Loading type="spinner" />
      ) : (
        <RestaurantManagementTable
          restaurants={restaurants}
          onEdit={(r) => setEditRestaurant(r)}
          onDelete={handleDelete}
        />
      )}

      {/* EDIT MODAL */}
      {editRestaurant && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-white dark:bg-zinc-900 rounded-3xl p-2 max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white p-4 pb-0">
              Edit Restaurant Details
            </h3>
            <RestaurantForm
              initialValues={editRestaurant}
              onSubmit={handleEditSubmit}
              onCancel={() => setEditRestaurant(null)}
              submitting={submitting}
            />
          </div>
        </div>
      )}
    </div>
  );
}
