"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Restaurant, Category } from "@/types";
import { fetchRestaurants } from "@/services/restaurant.service";
import { fetchCategories } from "@/services/category.service";
import { RestaurantCard } from "@/components/cards/RestaurantCard";
import { FilterSidebar } from "@/components/filters/FilterSidebar";
import { Loading } from "@/components/common/Loading";
import { EmptyState } from "@/components/common/EmptyState";
import { ErrorState } from "@/components/common/ErrorState";
import { Pagination } from "@/components/common/Pagination";
import { MOCK_RESTAURANTS, MOCK_CATEGORIES } from "@/lib/mockData";

function RestaurantsContent() {
  const searchParams = useSearchParams();

  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Filters State
  const [search, setSearch] = useState<string>(searchParams?.get("search") || "");
  const [category, setCategory] = useState<string>(searchParams?.get("category") || "");
  const [priceRange, setPriceRange] = useState<string>(searchParams?.get("priceRange") || "");
  const [minRating, setMinRating] = useState<number>(
    searchParams?.get("minRating") ? parseFloat(searchParams.get("minRating")!) : 0
  );
  const [location, setLocation] = useState<string>(searchParams?.get("location") || "");
  const [sort, setSort] = useState<string>("createdAt");
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [total, setTotal] = useState<number>(0);
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);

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

  // Fetch Restaurants
  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      setError(null);
      try {
        const response = await fetchRestaurants({
          search: search.trim() || undefined,
          category: category || undefined,
          priceRange: priceRange || undefined,
          minRating: minRating > 0 ? minRating : undefined,
          location: location.trim() || undefined,
          sort,
          page,
          limit: 9,
        });
        if (isMounted) {
          setRestaurants(response.data);
          setTotalPages(response.meta.totalPages);
          setTotal(response.meta.total);
          setLoading(false);
        }
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Failed to load restaurants";
        console.warn("API unavailable, falling back to filtered mock data:", message);
        let filtered = [...MOCK_RESTAURANTS];
        if (search) {
          filtered = filtered.filter(
            (r) =>
              r.name.toLowerCase().includes(search.toLowerCase()) ||
              (r.description && r.description.toLowerCase().includes(search.toLowerCase()))
          );
        }
        if (location) {
          filtered = filtered.filter((r) =>
            r.address.toLowerCase().includes(location.toLowerCase())
          );
        }
        if (priceRange) {
          filtered = filtered.filter((r) => r.priceRange === priceRange);
        }
        if (minRating > 0) {
          filtered = filtered.filter((r) => r.rating >= minRating);
        }
        if (isMounted) {
          setRestaurants(filtered);
          setTotal(filtered.length);
          setTotalPages(1);
          setLoading(false);
        }
      }
    }

    loadData();
    return () => {
      isMounted = false;
    };
  }, [search, category, priceRange, minRating, location, sort, page]);

  const handleResetFilters = () => {
    setSearch("");
    setCategory("");
    setPriceRange("");
    setMinRating(0);
    setLocation("");
    setSort("createdAt");
    setPage(1);
  };

  return (
    <div className="space-y-8 py-4">
      {/* HEADER BANNER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-gray-200 dark:border-zinc-800">
        <div>
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight">
            Explore Restaurants
          </h1>
          <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
            Discover {total > 0 ? `${total} top-rated dining spots` : "local eateries"} near you
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          {/* Mobile Filter Toggle Button */}
          <button
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="lg:hidden px-4 py-2 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl text-sm font-semibold flex items-center gap-2 text-gray-700 dark:text-zinc-300"
          >
            <svg className="w-4 h-4 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Filters
          </button>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-xs font-semibold">
            <span className="text-gray-400">Sort by:</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-transparent text-gray-900 dark:text-zinc-100 focus:outline-none cursor-pointer"
            >
              <option value="createdAt">Newest First</option>
              <option value="rating">Highest Rated</option>
              <option value="name">Alphabetical</option>
            </select>
          </div>
        </div>
      </div>

      {/* CONTENT GRID: SIDEBAR + RESTAURANTS */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar for Desktop */}
        <div className="hidden lg:block lg:col-span-1">
          <FilterSidebar
            categories={categories}
            selectedCategory={category}
            selectedPriceRange={priceRange}
            minRating={minRating}
            location={location}
            search={search}
            onCategoryChange={(c) => { setCategory(c); setPage(1); }}
            onPriceChange={(p) => { setPriceRange(p); setPage(1); }}
            onRatingChange={(r) => { setMinRating(r); setPage(1); }}
            onLocationChange={(l) => { setLocation(l); setPage(1); }}
            onSearchChange={(s) => { setSearch(s); setPage(1); }}
            onReset={handleResetFilters}
          />
        </div>

        {/* Mobile Filter Drawer */}
        {mobileFilterOpen && (
          <div className="lg:hidden col-span-1">
            <FilterSidebar
              categories={categories}
              selectedCategory={category}
              selectedPriceRange={priceRange}
              minRating={minRating}
              location={location}
              search={search}
              onCategoryChange={(c) => { setCategory(c); setPage(1); setMobileFilterOpen(false); }}
              onPriceChange={(p) => { setPriceRange(p); setPage(1); }}
              onRatingChange={(r) => { setMinRating(r); setPage(1); }}
              onLocationChange={(l) => { setLocation(l); setPage(1); }}
              onSearchChange={(s) => { setSearch(s); setPage(1); }}
              onReset={handleResetFilters}
            />
          </div>
        )}

        {/* Main Restaurant Grid Area */}
        <div className="lg:col-span-3 space-y-6">
          {loading ? (
            <Loading count={6} type="card" />
          ) : error ? (
            <ErrorState message={error} onRetry={handleResetFilters} />
          ) : restaurants.length === 0 ? (
            <EmptyState
              title="No restaurants match your search"
              message="Try adjusting your cuisine category, price range, or location filters."
              actionText="Reset All Filters"
              onAction={handleResetFilters}
            />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {restaurants.map((restaurant) => (
                  <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                ))}
              </div>

              {/* Pagination */}
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={(p) => setPage(p)}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function RestaurantsPage() {
  return (
    <Suspense fallback={<Loading type="spinner" />}>
      <RestaurantsContent />
    </Suspense>
  );
}
