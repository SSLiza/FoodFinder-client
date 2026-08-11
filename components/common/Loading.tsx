import React from "react";

interface LoadingProps {
  count?: number;
  type?: "card" | "spinner";
}

export const Loading: React.FC<LoadingProps> = ({ count = 6, type = "card" }) => {
  if (type === "spinner") {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <div className="w-12 h-12 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin"></div>
        <p className="mt-4 text-sm text-gray-500 dark:text-zinc-400">Loading details...</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full animate-pulse">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800/80 rounded-2xl overflow-hidden shadow-sm"
        >
          <div className="h-48 bg-gray-200 dark:bg-zinc-800 w-full"></div>
          <div className="p-5 space-y-3">
            <div className="h-5 bg-gray-200 dark:bg-zinc-800 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 dark:bg-zinc-800 rounded w-1/2"></div>
            <div className="pt-2 flex justify-between items-center">
              <div className="h-4 bg-gray-200 dark:bg-zinc-800 rounded w-1/4"></div>
              <div className="h-8 bg-gray-200 dark:bg-zinc-800 rounded-xl w-24"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
