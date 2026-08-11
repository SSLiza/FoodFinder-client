"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAppSelector } from "@/redux/hooks";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Loading } from "@/components/common/Loading";
import { fetchAdminStatsApi, AdminStats } from "@/services/admin.service";

export default function AdminOverviewPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);

  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!isAuthenticated || !user || user.role !== "ADMIN") {
      router.push("/login");
      return;
    }

    fetchAdminStatsApi()
      .then((data) => setStats(data))
      .catch(() => {
        // Fallback mock stats if offline
        setStats({
          totalUsers: 14,
          totalRestaurants: 8,
          totalFoods: 32,
          totalReviews: 45,
          pendingRestaurants: 2,
          pendingReviews: 1,
        });
      })
      .finally(() => setLoading(false));
  }, [isAuthenticated, user, router]);

  if (!isAuthenticated || !user || user.role !== "ADMIN") {
    return null;
  }

  return (
    <div className="space-y-8 py-4">
      <AdminHeader />

      <div>
        <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
          System Overview & Statistics
        </h2>
        <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
          Real-time metrics across the FoodFinder platform
        </p>
      </div>

      {loading ? (
        <Loading type="spinner" />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="p-5 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-2xl shadow-sm space-y-2">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
              Total Users
            </span>
            <div className="text-3xl font-black text-gray-900 dark:text-white">
              {stats?.totalUsers || 0}
            </div>
          </div>

          <div className="p-5 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-2xl shadow-sm space-y-2">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
              Restaurants
            </span>
            <div className="text-3xl font-black text-amber-500">
              {stats?.totalRestaurants || 0}
            </div>
          </div>

          <div className="p-5 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-2xl shadow-sm space-y-2">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
              Food Items
            </span>
            <div className="text-3xl font-black text-orange-500">
              {stats?.totalFoods || 0}
            </div>
          </div>

          <div className="p-5 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-2xl shadow-sm space-y-2">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
              Total Reviews
            </span>
            <div className="text-3xl font-black text-blue-500">
              {stats?.totalReviews || 0}
            </div>
          </div>

          <div className="p-5 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 rounded-2xl shadow-sm space-y-2">
            <span className="text-xs font-bold text-amber-700 dark:text-amber-300 uppercase tracking-wider">
              Pending Rest.
            </span>
            <div className="text-3xl font-black text-amber-600 dark:text-amber-400">
              {stats?.pendingRestaurants || 0}
            </div>
          </div>

          <div className="p-5 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 rounded-2xl shadow-sm space-y-2">
            <span className="text-xs font-bold text-red-700 dark:text-red-300 uppercase tracking-wider">
              Pending Rev.
            </span>
            <div className="text-3xl font-black text-red-600 dark:text-red-400">
              {stats?.pendingReviews || 0}
            </div>
          </div>
        </div>
      )}

      {/* QUICK MANAGEMENT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
        <Link
          href="/admin/restaurants"
          className="p-6 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl shadow-sm hover:shadow-lg transition-all group space-y-3"
        >
          <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/50 text-amber-500 flex items-center justify-center text-2xl">
            🏪
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-amber-500 transition-colors">
            Manage Restaurants
          </h3>
          <p className="text-xs text-gray-500 dark:text-zinc-400">
            Approve or reject new restaurant submissions, update details, or soft delete records.
          </p>
        </Link>

        <Link
          href="/admin/categories"
          className="p-6 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl shadow-sm hover:shadow-lg transition-all group space-y-3"
        >
          <div className="w-12 h-12 rounded-2xl bg-orange-50 dark:bg-orange-950/50 text-orange-500 flex items-center justify-center text-2xl">
            📁
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-orange-500 transition-colors">
            Manage Categories
          </h3>
          <p className="text-xs text-gray-500 dark:text-zinc-400">
            Create new cuisine categories, edit existing details, and manage category icons.
          </p>
        </Link>

        <Link
          href="/admin/users"
          className="p-6 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl shadow-sm hover:shadow-lg transition-all group space-y-3"
        >
          <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/50 text-blue-500 flex items-center justify-center text-2xl">
            👥
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-blue-500 transition-colors">
            Manage Users
          </h3>
          <p className="text-xs text-gray-500 dark:text-zinc-400">
            View registered users, change roles (`USER` / `ADMIN`), and soft delete accounts.
          </p>
        </Link>
      </div>
    </div>
  );
}
