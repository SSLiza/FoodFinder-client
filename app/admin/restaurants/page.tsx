"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/redux/hooks";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Loading } from "@/components/common/Loading";
import { fetchRestaurants } from "@/services/restaurant.service";
import {
  updateRestaurantApi,
  deleteRestaurantApi,
} from "@/services/admin.service";
import { Restaurant } from "@/types";

export default function AdminRestaurantsPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);

  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const loadRestaurants = () => {
    setLoading(true);
    fetchRestaurants({ limit: 50 })
      .then((res) => setRestaurants(res.data))
      .catch(() => setRestaurants([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (!isAuthenticated || !user || user.role !== "ADMIN") {
      router.push("/login");
      return;
    }
    let isMounted = true;
    fetchRestaurants({ limit: 50 })
      .then((res) => {
        if (isMounted) {
          setRestaurants(res.data);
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

  const handleStatusChange = async (id: string, status: "APPROVED" | "REJECTED" | "PENDING") => {
    try {
      await updateRestaurantApi(id, { status });
      loadRestaurants();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to update restaurant status.";
      alert(message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to soft delete this restaurant?")) return;
    try {
      await deleteRestaurantApi(id);
      loadRestaurants();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to delete restaurant.";
      alert(message);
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
            Restaurant Management ({restaurants.length})
          </h2>
          <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
            Approve, reject, edit details, or soft delete local dining spots
          </p>
        </div>
      </div>

      {loading ? (
        <Loading type="spinner" />
      ) : (
        <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 dark:bg-zinc-800/60 border-b border-gray-100 dark:border-zinc-800 text-xs font-bold text-gray-500 dark:text-zinc-400 uppercase tracking-wider">
                  <th className="py-3.5 px-6">Restaurant</th>
                  <th className="py-3.5 px-6">Address</th>
                  <th className="py-3.5 px-6">Price</th>
                  <th className="py-3.5 px-6">Status</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-zinc-800 text-sm">
                {restaurants.map((r) => (
                  <tr key={r.id} className="hover:bg-gray-50/50 dark:hover:bg-zinc-800/30 transition-colors">
                    <td className="py-4 px-6 font-bold text-gray-900 dark:text-white">
                      {r.name}
                    </td>
                    <td className="py-4 px-6 text-gray-600 dark:text-zinc-300">{r.address}</td>
                    <td className="py-4 px-6 font-bold">{r.priceRange}</td>
                    <td className="py-4 px-6">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                          r.status === "APPROVED"
                            ? "bg-green-100 dark:bg-green-950/60 text-green-700 dark:text-green-300"
                            : r.status === "PENDING"
                            ? "bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300"
                            : "bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-300"
                        }`}
                      >
                        {r.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right space-x-2">
                      {r.status !== "APPROVED" && (
                        <button
                          onClick={() => handleStatusChange(r.id, "APPROVED")}
                          className="px-3 py-1.5 bg-green-500 hover:bg-green-600 text-white text-xs font-bold rounded-xl transition-all"
                        >
                          Approve
                        </button>
                      )}
                      {r.status !== "REJECTED" && (
                        <button
                          onClick={() => handleStatusChange(r.id, "REJECTED")}
                          className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-xl transition-all"
                        >
                          Reject
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(r.id)}
                        className="px-3 py-1.5 bg-red-50 dark:bg-red-950/40 hover:bg-red-500 hover:text-white text-red-600 dark:text-red-400 text-xs font-semibold rounded-xl transition-all"
                      >
                        Soft Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
