"use client";

import React from "react";

interface OwnerStatsCardProps {
  title: string;
  value: string | number;
  icon: string;
  highlightColor?: "amber" | "orange" | "blue" | "green" | "red";
}

export const OwnerStatsCard: React.FC<OwnerStatsCardProps> = ({
  title,
  value,
  icon,
  highlightColor = "amber",
}) => {
  const colorMap = {
    amber: "text-amber-500 bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900/60",
    orange: "text-orange-500 bg-orange-50 dark:bg-orange-950/40 border-orange-200 dark:border-orange-900/60",
    blue: "text-blue-500 bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-900/60",
    green: "text-green-600 bg-green-50 dark:bg-green-950/40 border-green-200 dark:border-green-900/60",
    red: "text-red-500 bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-900/60",
  };

  return (
    <div className="p-5 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl shadow-sm space-y-3 flex items-center justify-between">
      <div className="space-y-1">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
          {title}
        </span>
        <div className="text-3xl font-black text-gray-900 dark:text-white">
          {value}
        </div>
      </div>

      <div
        className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-bold border ${colorMap[highlightColor]}`}
      >
        {icon}
      </div>
    </div>
  );
};
