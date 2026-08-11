"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Food, Category } from "@/types";
import { fetchCategories } from "@/services/category.service";
import { FoodCard } from "@/components/cards/FoodCard";
import { Loading } from "@/components/common/Loading";
import { EmptyState } from "@/components/common/EmptyState";
import { ErrorState } from "@/components/common/ErrorState";
import { Pagination } from "@/components/common/Pagination";
import { MOCK_FOODS, MOCK_CATEGORIES } from "@/lib/mockData";

function FoodsContent() {
  const searchParams = useSearchParams();

  const [foods, setFoods] = useState<Food[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Filters State
  const [search, setSearch] = useState<string>(searchParams?.get("search") || "");
  const [selectedCategory, setSelectedCategory] = useState<string>(
    searchParams?.get("category") || ""
  );
  const [maxPrice, setMaxPrice] = useState<number>(30);
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);

  // Load Categories
  useEffect(() => {
    let isMounted = true;
    fetchCategories()
      .then((data) => {
        if (isMounted) setCategories(data);
      })
      .catch(() => {
        if (isMounted) setCategories(MOCK_CATEGORIES);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  // Fetch Foods
  useEffect(() => {
    let isMounted = true;

    async function loadData() {
      setError(null);
      try {
        const queryParams = new URLSearchParams();
        if (search.trim()) queryParams.set("search", search.trim());
        if (selectedCategory) queryParams.set("categoryId", selectedCategory);
        if (maxPrice < 50) queryParams.set("maxPrice", maxPrice.toString());
        queryParams.set("page", page.toString());
        queryParams.set("limit", "12");

        const response = await fetch(`http://localhost:5000/api/foods?${queryParams.toString()}`);
        if (!response.ok) throw new Error("Failed to fetch foods");
        const resData = await response.json();
        if (isMounted) {
          setFoods(resData.data || []);
          setTotalPages(resData.meta?.totalPages || 1);
          setLoading(false);
        }
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Failed to load foods";
        console.warn("API unavailable, using filtered mock foods:", message);
        let filtered = [...MOCK_FOODS];
        if (search) {
          filtered = filtered.filter((f) =>
            f.name.toLowerCase().includes(search.toLowerCase())
          );
        }
        if (maxPrice < 50) {
          filtered = filtered.filter((f) => f.price <= maxPrice);
        }
        if (isMounted) {
          setFoods(filtered);
          setTotalPages(1);
          setLoading(false);
        }
      }
    }

    loadData();
    return () => {
      isMounted = false;
    };
  }, [search, selectedCategory, maxPrice, page]);

  const handleReset = () => {
    setSearch("");
    setSelectedCategory("");
    setMaxPrice(50);
    setPage(1);
  };

  return (
    <div className="space-y-8 py-4">
      {/* HEADER BANNER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-gray-200 dark:border-zinc-800">
        <div>
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight">
            Discover Food Items
          </h1>
          <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
            Browse delicious dishes, snacks, and desserts from local restaurants
          </p>
        </div>
      </div>

      {/* FILTER BAR */}
      <div className="bg-white dark:bg-zinc-900 p-5 rounded-3xl border border-gray-100 dark:border-zinc-800 shadow-sm flex flex-col md:flex-row items-center gap-4">
        {/* Search */}
        <div className="w-full md:flex-1">
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search food items (e.g. Pizza, Burger)..."
            className="w-full px-4 py-2.5 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl text-sm text-gray-900 dark:text-zinc-100 placeholder-gray-400 focus:outline-none focus:border-amber-500"
          />
        </div>

        {/* Category Dropdown */}
        <div className="w-full md:w-56">
          <select
            value={selectedCategory}
            onChange={(e) => { setSelectedCategory(e.target.value); setPage(1); }}
            className="w-full px-4 py-2.5 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl text-sm text-gray-900 dark:text-zinc-100 focus:outline-none cursor-pointer"
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        {/* Max Price Slider */}
        <div className="w-full md:w-56 flex flex-col justify-center px-2">
          <div className="flex justify-between text-xs font-bold text-gray-600 dark:text-zinc-400 mb-1">
            <span>Max Price</span>
            <span className="text-amber-500">${maxPrice}</span>
          </div>
          <input
            type="range"
            min={5}
            max={50}
            step={1}
            value={maxPrice}
            onChange={(e) => { setMaxPrice(Number(e.target.value)); setPage(1); }}
            className="accent-amber-500 cursor-pointer"
          />
        </div>

        <button
          onClick={handleReset}
          className="w-full md:w-auto px-4 py-2.5 text-xs font-bold text-gray-500 hover:text-amber-500 transition-colors"
        >
          Reset Filters
        </button>
      </div>

      {/* FOOD GRID */}
      {loading ? (
        <Loading count={8} type="card" />
      ) : error ? (
        <ErrorState message={error} onRetry={handleReset} />
      ) : foods.length === 0 ? (
        <EmptyState
          title="No food items found"
          message="Try adjusting your keyword or max price filters."
          actionText="Reset Filters"
          onAction={handleReset}
        />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {foods.map((food) => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>

          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={(p) => setPage(p)}
          />
        </>
      )}
    </div>
  );
}

export default function FoodsPage() {
  return (
    <Suspense fallback={<Loading type="spinner" />}>
      <FoodsContent />
    </Suspense>
  );
}
