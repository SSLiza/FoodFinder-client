"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/redux/hooks";
import { RestaurantCard } from "@/components/cards/RestaurantCard";
import { FoodCard } from "@/components/cards/FoodCard";
import { EmptyState } from "@/components/common/EmptyState";
import { MOCK_RESTAURANTS, MOCK_FOODS } from "@/lib/mockData";

export default function FavoritesPage() {
  const router = useRouter();
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const { favoriteRestaurantIds, favoriteFoodIds } = useAppSelector(
    (state) => state.favorites
  );

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) return null;

  const favoritedRestaurants = MOCK_RESTAURANTS.filter((r) =>
    favoriteRestaurantIds.includes(r.id)
  );

  const favoritedFoods = MOCK_FOODS.filter((f) =>
    favoriteFoodIds.includes(f.id)
  );

  const hasFavorites =
    favoritedRestaurants.length > 0 || favoritedFoods.length > 0;

  return (
    <div className="space-y-12 py-4">
      <div>
        <h1 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight">
          My Favorites ❤️
        </h1>
        <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
          Your saved restaurants and favorite food items
        </p>
      </div>

      {!hasFavorites ? (
        <EmptyState
          title="No favorites saved yet"
          message="Click the heart icon on any restaurant or food item to save it here for quick access!"
          actionText="Explore Restaurants"
          onAction={() => router.push("/restaurants")}
        />
      ) : (
        <div className="space-y-12">
          {favoritedRestaurants.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-xl font-extrabold text-gray-900 dark:text-white">
                Favorited Restaurants ({favoritedRestaurants.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {favoritedRestaurants.map((restaurant) => (
                  <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                ))}
              </div>
            </section>
          )}

          {favoritedFoods.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-xl font-extrabold text-gray-900 dark:text-white">
                Favorited Food Items ({favoritedFoods.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {favoritedFoods.map((food) => (
                  <FoodCard key={food.id} food={food} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
