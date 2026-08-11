"use client";

import React from "react";
import Link from "next/link";
import { Restaurant } from "@/types";

interface RestaurantManagementTableProps {
  restaurants: Restaurant[];
  onEdit?: (restaurant: Restaurant) => void;
  onDelete?: (id: string) => void;
}

export const RestaurantManagementTable: React.FC<RestaurantManagementTableProps> = ({
  restaurants,
  onEdit,
  onDelete,
}) => {
  if (restaurants.length === 0) {
    return (
      <div className="p-12 text-center bg-white dark:bg-zinc-900 rounded-3xl border border-gray-100 dark:border-zinc-800 text-gray-500 space-y-3">
        <p className="text-sm font-semibold">You have not registered any restaurants yet.</p>
        <Link
          href="/owner/restaurants/new"
          className="inline-block px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow-sm transition-all"
        >
          + Submit New Restaurant
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 dark:bg-zinc-800/60 border-b border-gray-100 dark:border-zinc-800 text-xs font-bold text-gray-500 dark:text-zinc-400 uppercase tracking-wider">
              <th className="py-3.5 px-6">Restaurant Name</th>
              <th className="py-3.5 px-6">Address</th>
              <th className="py-3.5 px-6">Price</th>
              <th className="py-3.5 px-6">Status</th>
              <th className="py-3.5 px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-zinc-800 text-sm">
            {restaurants.map((r) => (
              <tr key={r.id} className="hover:bg-gray-50/50 dark:hover:bg-zinc-800/30 transition-colors">
                <td className="py-4 px-6 font-bold text-gray-900 dark:text-white">
                  <Link href={`/owner/restaurants/${r.id}`} className="hover:text-amber-500 transition-colors">
                    {r.name}
                  </Link>
                </td>
                <td className="py-4 px-6 text-gray-600 dark:text-zinc-300">{r.address}</td>
                <td className="py-4 px-6 font-bold">{r.priceRange || "$$"}</td>
                <td className="py-4 px-6">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      r.status === "APPROVED"
                        ? "bg-green-100 dark:bg-green-950/60 text-green-700 dark:text-green-300"
                        : r.status === "PENDING"
                        ? "bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300"
                        : "bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-300"
                    }`}
                  >
                    {r.status}
                  </span>
                </td>
                <td className="py-4 px-6 text-right space-x-2">
                  <Link
                    href={`/owner/restaurants/${r.id}/foods`}
                    className="px-3 py-1.5 bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 hover:bg-amber-500 hover:text-white text-xs font-semibold rounded-xl transition-all"
                  >
                    Manage Menu
                  </Link>
                  {onEdit && (
                    <button
                      onClick={() => onEdit(r)}
                      className="px-3 py-1.5 bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-zinc-300 hover:bg-gray-200 text-xs font-semibold rounded-xl transition-all"
                    >
                      Edit
                    </button>
                  )}
                  {onDelete && (
                    <button
                      onClick={() => onDelete(r.id)}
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
