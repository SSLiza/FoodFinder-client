"use client";

import React from "react";
import Link from "next/link";
import { Restaurant } from "@/types";
import { Rating } from "../common/Rating";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { toggleFavoriteRestaurant } from "@/redux/slices/favoriteSlice";
import { toggleFavoriteApi } from "@/services/favorite.service";

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant }) => {
  const dispatch = useAppDispatch();
  const { favoriteRestaurantIds } = useAppSelector((state) => state.favorites);
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  const isFavorite = favoriteRestaurantIds.includes(restaurant.id);

  const handleFavoriteToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Optimistic UI update in Redux
    dispatch(toggleFavoriteRestaurant(restaurant.id));

    if (isAuthenticated) {
      try {
        await toggleFavoriteApi({ restaurantId: restaurant.id });
      } catch (err) {
        console.warn("Failed to sync favorite with server:", err);
      }
    }
  };

  return (
    <div className="group bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1">
      {/* Media Banner */}
      <div className="relative h-48 w-full overflow-hidden bg-gray-100 dark:bg-zinc-800">
        <img
          src={
            restaurant.image ||
            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80"
          }
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Favorite Button */}
        <button
          onClick={handleFavoriteToggle}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm text-gray-700 dark:text-zinc-200 hover:text-red-500 hover:bg-white transition-all shadow-sm"
          aria-label="Toggle Favorite"
        >
          <svg
            className={`w-5 h-5 transition-colors ${
              isFavorite ? "fill-red-500 text-red-500" : "fill-none"
            }`}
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

        {/* Price Range Pill */}
        <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-xs font-semibold text-white">
          {restaurant.priceRange}
        </div>

        {restaurant.deliveryTime && (
          <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-amber-500 text-xs font-semibold text-white shadow-sm">
            {restaurant.deliveryTime}
          </div>
        )}
      </div>

      {/* Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <Link href={`/restaurants/${restaurant.id}`}>
              <h3 className="text-lg font-bold text-gray-900 dark:text-zinc-100 group-hover:text-amber-500 transition-colors line-clamp-1">
                {restaurant.name}
              </h3>
            </Link>
          </div>

          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1 line-clamp-2">
            {restaurant.description || restaurant.address}
          </p>

          <div className="mt-3 flex items-center gap-2">
            <Rating rating={restaurant.rating} totalReviews={restaurant.totalReviews} size="sm" />
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-gray-100 dark:border-zinc-800 flex items-center justify-between text-xs text-gray-500 dark:text-zinc-400">
          <span className="flex items-center gap-1 line-clamp-1">
            <svg
              className="w-3.5 h-3.5 text-amber-500 shrink-0"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
            </svg>
            {restaurant.address}
          </span>

          <Link
            href={`/restaurants/${restaurant.id}`}
            className="text-amber-600 dark:text-amber-400 font-semibold hover:underline shrink-0"
          >
            View Menu &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
};
