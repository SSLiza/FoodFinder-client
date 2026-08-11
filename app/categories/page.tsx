"use client";

import React, { useState, useEffect } from "react";
import { Category } from "@/types";
import { fetchCategories } from "@/services/category.service";
import { CategoryCard } from "@/components/cards/CategoryCard";
import { Loading } from "@/components/common/Loading";
import { ErrorState } from "@/components/common/ErrorState";
import { MOCK_CATEGORIES } from "@/lib/mockData";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState<string>("");

  useEffect(() => {
    let isMounted = true;
    fetchCategories()
      .then((data) => {
        if (isMounted) {
          setCategories(data);
          setLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (isMounted) {
          const message = err instanceof Error ? err.message : "Failed to load categories";
          console.warn("API unavailable, using fallback categories:", message);
          setCategories(MOCK_CATEGORIES);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    fetchCategories()
      .then((data) => setCategories(data))
      .catch(() => setCategories(MOCK_CATEGORIES))
      .finally(() => setLoading(false));
  };

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(search.toLowerCase()) ||
    (cat.description && cat.description.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-8 py-4">
      {/* HEADER BANNER */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-gray-200 dark:border-zinc-800">
        <div>
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight">
            Food Categories
          </h1>
          <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
            Explore authentic cuisines and local dining specialties
          </p>
        </div>

        {/* Search Bar */}
        <div className="w-full sm:w-72">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter categories..."
            className="w-full px-4 py-2.5 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl text-sm text-gray-900 dark:text-zinc-100 placeholder-gray-400 focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      {loading ? (
        <Loading count={6} type="card" />
      ) : error ? (
        <ErrorState message={error} onRetry={handleRetry} />
      ) : filteredCategories.length === 0 ? (
        <div className="p-12 text-center bg-gray-50 dark:bg-zinc-900 rounded-3xl border border-gray-100 dark:border-zinc-800 text-gray-500">
          No categories found matching &ldquo;{search}&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      )}
    </div>
  );
}
