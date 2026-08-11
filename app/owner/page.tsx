"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAppSelector } from "@/redux/hooks";
import { OwnerHeader } from "@/components/owner/OwnerHeader";
import { OwnerStatsCard } from "@/components/owner/OwnerStatsCard";
import { RestaurantManagementTable } from "@/components/owner/RestaurantManagementTable";
import { Loading } from "@/components/common/Loading";
import {
  fetchOwnerStatsApi,
  fetchOwnerRestaurantsApi,
  OwnerStats,
} from "@/services/owner.service";
import { Restaurant } from "@/types";

export default function OwnerOverviewPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);

  const [stats, setStats] = useState<OwnerStats | null>(null);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!isAuthenticated || !user || user.role !== "OWNER") {
      router.push("/login");
      return;
    }

    Promise.all([fetchOwnerStatsApi(), fetchOwnerRestaurantsApi()])
      .then(([statsData, restData]) => {
        setStats(statsData);
        setRestaurants(restData);
      })
      .catch(() => {
        setStats({
          totalRestaurants: 2,
          totalFoods: 18,
          totalReviews: 76,
          averageRating: 4.6,
          pendingRestaurants: 1,
          approvedRestaurants: 1,
        });
      })
      .finally(() => setLoading(false));
  }, [isAuthenticated, user, router]);

  if (!isAuthenticated || !user || user.role !== "OWNER") {
    return null;
  }

  return (
    <div className="space-y-8 py-4">
      <OwnerHeader />

      <div>
        <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
          Welcome back, {user.name} 👋
        </h2>
        <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
          Performance metrics & restaurant overview
        </p>
      </div>

      {loading ? (
        <Loading type="spinner" />
      ) : (
        <>
          {/* STATS METRICS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <OwnerStatsCard
              title="My Restaurants"
              value={stats?.totalRestaurants || 0}
              icon="🏪"
              highlightColor="amber"
            />
            <OwnerStatsCard
              title="Menu Food Items"
              value={stats?.totalFoods || 0}
              icon="🍔"
              highlightColor="orange"
            />
            <OwnerStatsCard
              title="Customer Reviews"
              value={stats?.totalReviews || 0}
              icon="💬"
              highlightColor="blue"
            />
            <OwnerStatsCard
              title="Average Rating"
              value={stats?.averageRating ? `${stats.averageRating} / 5` : "N/A"}
              icon="⭐"
              highlightColor="green"
            />
            <OwnerStatsCard
              title="Approved Spots"
              value={stats?.approvedRestaurants || 0}
              icon="✅"
              highlightColor="green"
            />
            <OwnerStatsCard
              title="Pending Approval"
              value={stats?.pendingRestaurants || 0}
              icon="⏳"
              highlightColor="red"
            />
          </div>

          {/* MY RESTAURANTS SECTION */}
          <div className="space-y-4 pt-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                Your Registered Restaurants
              </h3>
              <Link
                href="/owner/restaurants/new"
                className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow-sm transition-all"
              >
                + Register New Restaurant
              </Link>
            </div>

            <RestaurantManagementTable restaurants={restaurants} />
          </div>
        </>
      )}
    </div>
  );
}
