"use client";

import React from "react";
import { Review } from "@/types";
import { Rating } from "../common/Rating";

interface ReviewTableProps {
  reviews: Review[];
}

export const ReviewTable: React.FC<ReviewTableProps> = ({ reviews }) => {
  if (reviews.length === 0) {
    return (
      <div className="p-8 text-center bg-white dark:bg-zinc-900 rounded-3xl border border-gray-100 dark:border-zinc-800 text-gray-500 text-sm font-medium">
        No customer reviews written for your restaurants yet.
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 dark:bg-zinc-800/60 border-b border-gray-100 dark:border-zinc-800 text-xs font-bold text-gray-500 dark:text-zinc-400 uppercase tracking-wider">
              <th className="py-3.5 px-6">Customer</th>
              <th className="py-3.5 px-6">Rating</th>
              <th className="py-3.5 px-6">Comment</th>
              <th className="py-3.5 px-6">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-zinc-800 text-sm">
            {reviews.map((rev) => (
              <tr key={rev.id} className="hover:bg-gray-50/50 dark:hover:bg-zinc-800/30 transition-colors">
                <td className="py-4 px-6 font-bold text-gray-900 dark:text-white">
                  {rev.user?.name || rev.userName || "Anonymous"}
                </td>
                <td className="py-4 px-6">
                  <Rating rating={rev.rating} size="sm" showText={false} />
                </td>
                <td className="py-4 px-6 text-gray-600 dark:text-zinc-300 max-w-md">
                  &ldquo;{rev.comment || "No text comment"}&rdquo;
                </td>
                <td className="py-4 px-6 text-xs text-gray-400">
                  {new Date(rev.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
