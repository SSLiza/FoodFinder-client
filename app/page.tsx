"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SearchBar } from "@/components/common/SearchBar";
import { CategoryCard } from "@/components/cards/CategoryCard";
import { RestaurantCard } from "@/components/cards/RestaurantCard";
import { FoodCard } from "@/components/cards/FoodCard";
import { MOCK_CATEGORIES, MOCK_RESTAURANTS, MOCK_FOODS } from "@/lib/mockData";

export default function Home() {
  const router = useRouter();

  const handleSearch = (search: string, category: string, location: string) => {
    const params = new URLSearchParams();
    if (search) params.append("search", search);
    if (category) params.append("category", category);
    if (location) params.append("location", location);
    router.push(`/restaurants?${params.toString()}`);
  };

  return (
    <div className="space-y-16 lg:space-y-24 py-4">
      {/* HERO SECTION */}
      <section className="relative flex flex-col items-center text-center py-12 md:py-20 lg:py-24 rounded-3xl bg-gradient-to-b from-amber-500/10 via-orange-500/5 to-transparent border border-amber-500/10 px-4 sm:px-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider mb-6">
          <span>✨ Discover 1,000+ Top Restaurants</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 dark:text-white tracking-tight max-w-4xl leading-tight">
          Discover & Review The <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-600">Best Local Food</span>
        </h1>

        <p className="mt-4 text-base sm:text-lg text-gray-600 dark:text-zinc-400 max-w-2xl">
          Explore curated local eateries, read authentic customer reviews, order your favorite dishes, and save your top spots all in one place.
        </p>

        {/* Search Bar Component */}
        <div className="mt-8 md:mt-10 w-full flex justify-center">
          <SearchBar onSearch={handleSearch} />
        </div>

        {/* Quick Tags */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-gray-500 dark:text-zinc-400">
          <span className="font-bold text-gray-700 dark:text-zinc-300">Popular Searches:</span>
          <Link href="/restaurants?search=Pizza" className="px-3 py-1 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-full hover:border-amber-500 transition-colors">
            🍕 Wood-Fired Pizza
          </Link>
          <Link href="/restaurants?search=Burger" className="px-3 py-1 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-full hover:border-amber-500 transition-colors">
            🍔 Smash Burgers
          </Link>
          <Link href="/restaurants?search=Ramen" className="px-3 py-1 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-full hover:border-amber-500 transition-colors">
            🍜 Ramen Bowls
          </Link>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              Explore Cuisines
            </h2>
            <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
              Browse your favorite flavors and popular culinary categories
            </p>
          </div>
          <Link
            href="/categories"
            className="text-sm font-bold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 shrink-0"
          >
            All Categories &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {MOCK_CATEGORIES.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* POPULAR RESTAURANTS SECTION */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              Featured Restaurants
            </h2>
            <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
              Top-rated local dining spots approved by food enthusiasts
            </p>
          </div>
          <Link
            href="/restaurants"
            className="text-sm font-bold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 shrink-0"
          >
            View All Restaurants &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_RESTAURANTS.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      </section>

      {/* POPULAR FOODS SECTION */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              Trending Dishes
            </h2>
            <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
              Most loved food items and customer favorites right now
            </p>
          </div>
          <Link
            href="/foods"
            className="text-sm font-bold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 shrink-0"
          >
            Browse Full Menu &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_FOODS.map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>
      </section>
    </div>
  );
}
