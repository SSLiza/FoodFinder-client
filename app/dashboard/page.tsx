"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAppSelector } from "@/redux/hooks";
import { getDashboardRoute } from "@/lib/authUtils";
import { RestaurantCard } from "@/components/cards/RestaurantCard";
import { FoodCard } from "@/components/cards/FoodCard";
import { Loading } from "@/components/common/Loading";
import { fetchUserFavoritesApi } from "@/services/favorite.service";
import { fetchRestaurants } from "@/services/restaurant.service";
import { Restaurant, Food } from "@/types";
import { MOCK_RESTAURANTS, MOCK_FOODS } from "@/lib/mockData";

export default function UserDashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);

  const [favRestaurants, setFavRestaurants] = useState<Restaurant[]>([]);
  const [favFoods, setFavFoods] = useState<Food[]>([]);
  const [recommended, setRecommended] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!isAuthenticated || !user) {
      router.push("/login");
      return;
    }

    if (user.role !== "USER") {
      router.push(getDashboardRoute(user.role));
      return;
    }

    let isMounted = true;
    async function loadUserDashboard() {
      try {
        const [favsRes, recRes] = await Promise.allSettled([
          fetchUserFavoritesApi(),
          fetchRestaurants({ limit: 4 }),
        ]);

        if (isMounted) {
          if (favsRes.status === "fulfilled") {
            setFavRestaurants(favsRes.value.restaurants || []);
            setFavFoods(favsRes.value.foods || []);
          } else {
            setFavRestaurants(MOCK_RESTAURANTS.slice(0, 2));
            setFavFoods(MOCK_FOODS.slice(0, 2));
          }

          if (recRes.status === "fulfilled") {
            setRecommended(recRes.value.data);
          } else {
            setRecommended(MOCK_RESTAURANTS);
          }

          setLoading(false);
        }
      } catch {
        if (isMounted) {
          setFavRestaurants(MOCK_RESTAURANTS.slice(0, 2));
          setFavFoods(MOCK_FOODS.slice(0, 2));
          setRecommended(MOCK_RESTAURANTS);
          setLoading(false);
        }
      }
    }

    loadUserDashboard();
    return () => {
      isMounted = false;
    };
  }, [isAuthenticated, user, router]);

  if (!isAuthenticated || !user || user.role !== "USER") {
    return null;
  }

  return (
    <div className="space-y-10 py-4">
      {/* WELCOME BANNER */}
      <div className="relative rounded-3xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 p-8 sm:p-10 text-white shadow-xl overflow-hidden">
        <div className="absolute right-4 bottom-0 opacity-15 pointer-events-none text-9xl">
          🍕
        </div>

        <div className="relative z-10 space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider">
            User Member Dashboard
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
            Welcome back, {user.name}!
          </h1>

          <p className="text-amber-100 text-sm sm:text-base leading-relaxed">
            Explore top local dining spots, track your saved favorite dishes, and manage your culinary reviews.
          </p>
        </div>
      </div>

      {/* QUICK STATS & PROFILE SUMMARY */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center text-2xl font-bold">
            ❤️
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Saved Favorites
            </p>
            <h3 className="text-2xl font-black text-gray-900 dark:text-white mt-0.5">
              {favRestaurants.length + favFoods.length}
            </h3>
          </div>
        </div>

        <div className="p-6 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-orange-500/10 text-orange-500 flex items-center justify-center text-2xl font-bold">
            ⭐
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Account Role
            </p>
            <h3 className="text-xl font-black text-gray-900 dark:text-white mt-0.5">
              Food Finder User
            </h3>
          </div>
        </div>

        <div className="p-6 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-green-500/10 text-green-500 flex items-center justify-center text-2xl font-bold">
            👤
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Profile Email
            </p>
            <h3 className="text-sm font-bold text-gray-900 dark:text-white truncate max-w-[160px] mt-0.5">
              {user.email}
            </h3>
          </div>
        </div>
      </div>

      {loading ? (
        <Loading type="spinner" />
      ) : (
        <>
          {/* FAVORITE RESTAURANTS */}
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                  Favorite Restaurants
                </h2>
                <p className="text-sm text-gray-500 dark:text-zinc-400 mt-0.5">
                  Your bookmarked dining locations
                </p>
              </div>

              <Link
                href="/favorites"
                className="text-xs font-bold text-amber-500 hover:underline"
              >
                View All Favorites &rarr;
              </Link>
            </div>

            {favRestaurants.length === 0 ? (
              <div className="p-8 text-center bg-gray-50 dark:bg-zinc-900/60 rounded-3xl border border-gray-100 dark:border-zinc-800 text-gray-500 text-sm">
                You haven&apos;t added any favorite restaurants yet. Browse restaurants and click ❤️!
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {favRestaurants.map((r) => (
                  <RestaurantCard key={r.id} restaurant={r} />
                ))}
              </div>
            )}
          </section>

          {/* FAVORITE FOODS */}
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                  Favorite Dishes
                </h2>
                <p className="text-sm text-gray-500 dark:text-zinc-400 mt-0.5">
                  Top food items saved for easy ordering
                </p>
              </div>

              <Link
                href="/favorites"
                className="text-xs font-bold text-amber-500 hover:underline"
              >
                Manage Foods &rarr;
              </Link>
            </div>

            {favFoods.length === 0 ? (
              <div className="p-8 text-center bg-gray-50 dark:bg-zinc-900/60 rounded-3xl border border-gray-100 dark:border-zinc-800 text-gray-500 text-sm">
                No favorite food dishes saved yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {favFoods.map((f) => (
                  <FoodCard key={f.id} food={f} />
                ))}
              </div>
            )}
          </section>

          {/* RECOMMENDED RESTAURANTS */}
          <section className="space-y-6">
            <div>
              <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                Recommended For You
              </h2>
              <p className="text-sm text-gray-500 dark:text-zinc-400 mt-0.5">
                Popular dining spots nearby based on your preferences
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recommended.map((r) => (
                <RestaurantCard key={r.id} restaurant={r} />
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
