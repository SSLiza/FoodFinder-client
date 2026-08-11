import React from "react";
import Link from "next/link";
import { Category } from "@/types";

interface CategoryCardProps {
  category: Category;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  return (
    <Link
      href={`/restaurants?category=${encodeURIComponent(category.name)}`}
      className="group relative flex flex-col justify-end h-44 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
    >
      {/* Background Image */}
      <img
        src={
          category.image ||
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80"
        }
        alt={category.name}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />

      {/* Dark Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

      {/* Card Content */}
      <div className="relative p-4 z-10">
        <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
          {category.name}
        </h3>
        {category.restaurantCount !== undefined && (
          <p className="text-xs text-amber-200/90 font-medium mt-0.5">
            {category.restaurantCount} Restaurants
          </p>
        )}
      </div>
    </Link>
  );
};
