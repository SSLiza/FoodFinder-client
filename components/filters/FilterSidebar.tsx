"use client";

import React from "react";
import { Category } from "@/types";

interface FilterSidebarProps {
  categories: Category[];
  selectedCategory: string;
  selectedPriceRange: string;
  minRating: number;
  location: string;
  search: string;
  onCategoryChange: (cat: string) => void;
  onPriceChange: (price: string) => void;
  onRatingChange: (rating: number) => void;
  onLocationChange: (loc: string) => void;
  onSearchChange: (search: string) => void;
  onReset: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  categories,
  selectedCategory,
  selectedPriceRange,
  minRating,
  location,
  search,
  onCategoryChange,
  onPriceChange,
  onRatingChange,
  onLocationChange,
  onSearchChange,
  onReset,
}) => {
  const priceOptions = ["$", "$$", "$$$", "$$$$"];
  const ratingOptions = [
    { label: "All Ratings", value: 0 },
    { label: "4.5 & up ★", value: 4.5 },
    { label: "4.0 & up ★", value: 4.0 },
    { label: "3.5 & up ★", value: 3.5 },
  ];

  return (
    <aside className="w-full bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-2xl p-5 space-y-6 shadow-sm">
      <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-zinc-800">
        <h3 className="text-base font-bold text-gray-900 dark:text-zinc-100 flex items-center gap-2">
          <svg className="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          Filters
        </h3>
        <button
          onClick={onReset}
          className="text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline"
        >
          Reset All
        </button>
      </div>

      {/* Search Input */}
      <div>
        <label className="block text-xs font-bold text-gray-700 dark:text-zinc-300 uppercase tracking-wider mb-2">
          Search Name
        </label>
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="e.g. Pizza, Bistro..."
          className="w-full px-3.5 py-2 text-sm bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl text-gray-900 dark:text-zinc-100 focus:outline-none focus:border-amber-500"
        />
      </div>

      {/* Location Filter */}
      <div>
        <label className="block text-xs font-bold text-gray-700 dark:text-zinc-300 uppercase tracking-wider mb-2">
          Location
        </label>
        <input
          type="text"
          value={location}
          onChange={(e) => onLocationChange(e.target.value)}
          placeholder="City or Area..."
          className="w-full px-3.5 py-2 text-sm bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl text-gray-900 dark:text-zinc-100 focus:outline-none focus:border-amber-500"
        />
      </div>

      {/* Category Filter */}
      <div>
        <label className="block text-xs font-bold text-gray-700 dark:text-zinc-300 uppercase tracking-wider mb-2">
          Cuisine / Category
        </label>
        <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
          <button
            onClick={() => onCategoryChange("")}
            className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              selectedCategory === ""
                ? "bg-amber-500 text-white"
                : "text-gray-600 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-800"
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.name)}
              className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center justify-between ${
                selectedCategory === cat.name
                  ? "bg-amber-500 text-white"
                  : "text-gray-600 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-800"
              }`}
            >
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div>
        <label className="block text-xs font-bold text-gray-700 dark:text-zinc-300 uppercase tracking-wider mb-2">
          Price Range
        </label>
        <div className="grid grid-cols-4 gap-2">
          {priceOptions.map((price) => (
            <button
              key={price}
              onClick={() =>
                onPriceChange(selectedPriceRange === price ? "" : price)
              }
              className={`py-2 rounded-xl text-xs font-bold transition-all border ${
                selectedPriceRange === price
                  ? "bg-amber-500 text-white border-amber-500 shadow-sm"
                  : "bg-gray-50 dark:bg-zinc-800 text-gray-700 dark:text-zinc-300 border-gray-200 dark:border-zinc-700 hover:border-amber-400"
              }`}
            >
              {price}
            </button>
          ))}
        </div>
      </div>

      {/* Rating Filter */}
      <div>
        <label className="block text-xs font-bold text-gray-700 dark:text-zinc-300 uppercase tracking-wider mb-2">
          Minimum Rating
        </label>
        <div className="space-y-1.5">
          {ratingOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => onRatingChange(opt.value)}
              className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                minRating === opt.value
                  ? "bg-amber-500 text-white"
                  : "text-gray-600 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-800"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};
