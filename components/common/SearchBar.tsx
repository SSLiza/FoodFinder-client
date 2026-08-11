"use client";

import React, { useState, useEffect } from "react";
import { Category } from "@/types";
import { fetchCategories } from "@/services/category.service";
import { MOCK_CATEGORIES } from "@/lib/mockData";

interface SearchBarProps {
  onSearch?: (search: string, category: string, location: string) => void;
  placeholder?: string;
  initialQuery?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  placeholder = "Search dishes, pizza, burgers, or restaurants...",
  initialQuery = "",
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [categories, setCategories] = useState<Category[]>(MOCK_CATEGORIES);

  useEffect(() => {
    let isMounted = true;
    fetchCategories()
      .then((data) => {
        if (isMounted && data && data.length > 0) {
          setCategories(data);
        }
      })
      .catch(() => {
        if (isMounted) {
          setCategories(MOCK_CATEGORIES);
        }
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(query, category, location);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-4xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 shadow-xl rounded-2xl p-2 md:p-3 flex flex-col md:flex-row items-center gap-2 md:gap-3 transition-all duration-200"
    >
      {/* Search Query Input */}
      <div className="flex-1 w-full flex items-center gap-3 px-3 py-2 bg-gray-50 dark:bg-zinc-800/60 rounded-xl">
        <svg
          className="w-5 h-5 text-amber-500 shrink-0"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm md:text-base text-gray-900 dark:text-zinc-100 placeholder-gray-400 focus:outline-none"
        />
      </div>

      {/* Category Dropdown */}
      <div className="w-full md:w-52 flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-zinc-800/60 rounded-xl">
        <svg
          className="w-5 h-5 text-gray-400 shrink-0"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h7"
          />
        </svg>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full bg-transparent text-sm text-gray-700 dark:text-zinc-200 focus:outline-none cursor-pointer font-medium"
        >
          <option value="">All Cuisines</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Location Input */}
      <div className="w-full md:w-44 flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-zinc-800/60 rounded-xl">
        <svg
          className="w-5 h-5 text-gray-400 shrink-0"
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
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Location..."
          className="w-full bg-transparent text-sm text-gray-900 dark:text-zinc-100 placeholder-gray-400 focus:outline-none"
        />
      </div>

      {/* Search Action Button */}
      <button
        type="submit"
        className="w-full md:w-auto px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-semibold rounded-xl transition-all shadow-md hover:shadow-lg active:scale-98 flex items-center justify-center gap-2"
      >
        <span>Search</span>
      </button>
    </form>
  );
};
