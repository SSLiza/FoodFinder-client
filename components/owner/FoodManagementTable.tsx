"use client";

import React from "react";
import { Food } from "@/types";

interface FoodManagementTableProps {
  foods: Food[];
  onEdit?: (food: Food) => void;
  onDelete?: (id: string) => void;
}

export const FoodManagementTable: React.FC<FoodManagementTableProps> = ({
  foods,
  onEdit,
  onDelete,
}) => {
  if (foods.length === 0) {
    return (
      <div className="p-8 text-center bg-gray-50 dark:bg-zinc-900 rounded-3xl border border-gray-100 dark:border-zinc-800 text-gray-500 text-sm font-medium">
        No food menu items added for this restaurant yet.
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 dark:bg-zinc-800/60 border-b border-gray-100 dark:border-zinc-800 text-xs font-bold text-gray-500 dark:text-zinc-400 uppercase tracking-wider">
              <th className="py-3.5 px-6">Food Item</th>
              <th className="py-3.5 px-6">Description</th>
              <th className="py-3.5 px-6">Price</th>
              <th className="py-3.5 px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-zinc-800 text-sm">
            {foods.map((food) => (
              <tr key={food.id} className="hover:bg-gray-50/50 dark:hover:bg-zinc-800/30 transition-colors">
                <td className="py-4 px-6 font-bold text-gray-900 dark:text-white">
                  {food.name}
                </td>
                <td className="py-4 px-6 text-gray-600 dark:text-zinc-300 max-w-xs truncate">
                  {food.description || "N/A"}
                </td>
                <td className="py-4 px-6 font-bold text-amber-500">
                  ${food.price.toFixed(2)}
                </td>
                <td className="py-4 px-6 text-right space-x-2">
                  {onEdit && (
                    <button
                      onClick={() => onEdit(food)}
                      className="px-3 py-1.5 bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-zinc-300 hover:bg-gray-200 text-xs font-semibold rounded-xl transition-all"
                    >
                      Edit
                    </button>
                  )}
                  {onDelete && (
                    <button
                      onClick={() => onDelete(food.id)}
                      className="px-3 py-1.5 bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 hover:bg-red-500 hover:text-white text-xs font-semibold rounded-xl transition-all"
                    >
                      Soft Delete
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
