"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Food } from "@/types";
import { Rating } from "@/components/common/Rating";
import { Loading } from "@/components/common/Loading";
import { ErrorState } from "@/components/common/ErrorState";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { toggleFavoriteFood } from "@/redux/slices/favoriteSlice";
import { toggleFavoriteApi } from "@/services/favorite.service";
import { MOCK_FOODS } from "@/lib/mockData";

export default function FoodDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const dispatch = useAppDispatch();
  const { favoriteFoodIds } = useAppSelector((state) => state.favorites);
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  const [food, setFood] = useState<Food | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error] = useState<string | null>(null);

  const isFavorite = food ? favoriteFoodIds.includes(food.id) : false;

  useEffect(() => {
    if (!id) return;
    let isMounted = true;

    fetch(`http://localhost:5000/api/foods/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Food item not found");
        return res.json();
      })
      .then((resData) => {
        if (isMounted) {
          setFood(resData.data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          const mock = MOCK_FOODS.find((f) => f.id === id) || MOCK_FOODS[0];
          setFood(mock || null);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleFavoriteToggle = async () => {
    if (!food) return;
    dispatch(toggleFavoriteFood(food.id));
    if (isAuthenticated) {
      try {
        await toggleFavoriteApi({ foodId: food.id });
      } catch (err) {
        console.warn("Favorite sync failed:", err);
      }
    }
  };

  if (loading) {
    return (
      <div className="py-12">
        <Loading type="spinner" />
      </div>
    );
  }

  if (error || !food) {
    return (
      <div className="py-12">
        <ErrorState message={error || "Food item details could not be loaded."} />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8 space-y-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs font-semibold text-gray-500">
        <Link href="/foods" className="hover:text-amber-500 transition-colors">
          Foods
        </Link>
        <span>/</span>
        <span className="text-gray-900 dark:text-white font-bold line-clamp-1">
          {food.name}
        </span>
      </div>

      {/* Main Card */}
      <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-xl grid grid-cols-1 md:grid-cols-2">
        {/* Media Column */}
        <div className="relative h-72 md:h-full w-full bg-gray-100 dark:bg-zinc-800">
          <img
            src={
              food.image ||
              "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80"
            }
            alt={food.name}
            className="w-full h-full object-cover"
          />

          <div className="absolute top-4 left-4 px-4 py-1.5 rounded-full bg-amber-500 text-white font-black text-sm shadow-md">
            ${food.price.toFixed(2)}
          </div>
        </div>

        {/* Details Column */}
        <div className="p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div>
              {food.categoryName && (
                <span className="text-xs font-bold uppercase tracking-wider text-amber-500">
                  {food.categoryName}
                </span>
              )}
              <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight mt-1">
                {food.name}
              </h1>
            </div>

            {food.restaurantName && (
              <div className="p-4 bg-gray-50 dark:bg-zinc-800/60 rounded-2xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-400">
                    Prepared by
                  </span>
                  <h4 className="text-sm font-bold text-gray-900 dark:text-zinc-100">
                    {food.restaurantName}
                  </h4>
                </div>
                <Link
                  href={`/restaurants/${food.restaurantId}`}
                  className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-xl transition-all shadow-sm"
                >
                  View Restaurant &rarr;
                </Link>
              </div>
            )}

            <p className="text-sm text-gray-600 dark:text-zinc-300 leading-relaxed">
              {food.description ||
                "Prepared fresh on order using premium local ingredients and traditional recipes."}
            </p>

            <div className="flex items-center gap-2 pt-2">
              <Rating rating={food.rating || 4.8} size="md" />
            </div>
          </div>

          <div className="pt-6 border-t border-gray-100 dark:border-zinc-800 flex items-center gap-3">
            <button
              onClick={handleFavoriteToggle}
              className={`flex-1 py-3 px-6 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-sm ${
                isFavorite
                  ? "bg-red-500 text-white hover:bg-red-600"
                  : "bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-zinc-200 hover:bg-gray-200"
              }`}
            >
              <svg
                className={`w-5 h-5 ${isFavorite ? "fill-white text-white" : "fill-none"}`}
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
              {isFavorite ? "Saved to Favorites" : "Add to Favorites"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
