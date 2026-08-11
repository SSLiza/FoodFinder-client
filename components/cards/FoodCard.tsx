"use client";

import React from "react";
import Link from "next/link";
import { Food } from "@/types";
import { Rating } from "../common/Rating";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { toggleFavoriteFood } from "@/redux/slices/favoriteSlice";
import { toggleFavoriteApi } from "@/services/favorite.service";

interface FoodCardProps {
  food: Food;
}

export const FoodCard: React.FC<FoodCardProps> = ({ food }) => {
  const dispatch = useAppDispatch();
  const { favoriteFoodIds } = useAppSelector((state) => state.favorites);
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  const isFavorite = favoriteFoodIds.includes(food.id);

  const handleFavoriteToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Optimistic UI update in Redux
    dispatch(toggleFavoriteFood(food.id));

    if (isAuthenticated) {
      try {
        await toggleFavoriteApi({ foodId: food.id });
      } catch (err) {
        console.warn("Failed to sync favorite with server:", err);
      }
    }
  };

  return (
    <div className="group bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1">
      {/* Food Image & Badge */}
      <div className="relative h-44 w-full overflow-hidden bg-gray-100 dark:bg-zinc-800">
        <img
          src={
            food.image ||
            "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
          }
          alt={food.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-amber-500 text-white text-xs font-bold shadow-md">
          ${food.price.toFixed(2)}
        </div>

        {food.isPopular && (
          <div className="absolute top-3 right-12 px-2.5 py-1 rounded-full bg-orange-600 text-white text-[10px] font-extrabold uppercase tracking-wide shadow-md">
            🔥 Popular
          </div>
        )}

        <button
          onClick={handleFavoriteToggle}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm text-gray-700 dark:text-zinc-200 hover:text-red-500 transition-all shadow-sm"
          aria-label="Toggle Favorite"
        >
          <svg
            className={`w-4 h-4 ${isFavorite ? "fill-red-500 text-red-500" : "fill-none"}`}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 21.364l-7.682-7.682a4.5 4.5 0 010-6.364z"
            />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-base font-bold text-gray-900 dark:text-zinc-100 group-hover:text-amber-500 transition-colors line-clamp-1">
            {food.name}
          </h3>

          {food.restaurantName && (
            <p className="text-xs text-amber-600 dark:text-amber-400 font-medium mt-0.5">
              {food.restaurantName}
            </p>
          )}

          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-2 line-clamp-2">
            {food.description || "Freshly prepared with premium ingredients."}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-gray-100 dark:border-zinc-800 flex items-center justify-between">
          {food.rating ? (
            <Rating rating={food.rating} size="sm" />
          ) : (
            <span className="text-xs text-gray-400">Delicious</span>
          )}

          <Link
            href={`/foods/${food.id}`}
            className="px-3 py-1.5 bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 hover:bg-amber-500 hover:text-white rounded-lg text-xs font-semibold transition-all"
          >
            Details
          </Link>
        </div>
      </div>
    </div>
  );
};
