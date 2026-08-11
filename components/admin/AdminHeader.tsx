"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const AdminHeader: React.FC = () => {
  const pathname = usePathname();

  const links = [
    { name: "Overview", href: "/admin" },
    { name: "Users", href: "/admin/users" },
    { name: "Owners", href: "/admin/owners" },
    { name: "Categories", href: "/admin/categories" },
    { name: "Restaurants", href: "/admin/restaurants" },
    { name: "Foods", href: "/admin/foods" },
    { name: "Reviews", href: "/admin/reviews" },
  ];

  const isActive = (href: string) => {
    if (href === "/admin" && pathname === "/admin") return true;
    if (href !== "/admin" && pathname?.startsWith(href)) return true;
    return false;
  };

  return (
    <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl p-4 sm:p-6 shadow-sm mb-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-gray-100 dark:border-zinc-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-500 text-white font-black flex items-center justify-center text-lg shadow-md">
            🛡️
          </div>
          <div>
            <h1 className="text-xl font-black text-gray-900 dark:text-white tracking-tight">
              Admin Portal
            </h1>
            <p className="text-xs text-gray-500 dark:text-zinc-400">
              System management & content moderation
            </p>
          </div>
        </div>

        <Link
          href="/"
          className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline shrink-0"
        >
          &larr; Back to Main Application
        </Link>
      </div>

      {/* Nav Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pt-4 scrollbar-none">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              isActive(link.href)
                ? "bg-red-500 text-white shadow-sm"
                : "bg-gray-50 dark:bg-zinc-800 text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-700"
            }`}
          >
            {link.name}
          </Link>
        ))}
      </div>
    </div>
  );
};
