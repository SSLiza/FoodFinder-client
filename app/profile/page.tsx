"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAppSelector, useAppDispatch } from "@/redux/hooks";
import { logout, updateUserProfile } from "@/redux/slices/authSlice";
import { getMeApi } from "@/services/auth.service";
import { Loading } from "@/components/common/Loading";

export default function ProfilePage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const [checkingAuth, setCheckingAuth] = useState<boolean>(true);

  useEffect(() => {
    // If no token in redux/localStorage, redirect to login
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    // Verify token & fetch fresh user data from /api/auth/me
    getMeApi()
      .then((freshUser) => {
        dispatch(updateUserProfile(freshUser));
      })
      .catch((err) => {
        console.warn("Session expired or invalid:", err.message);
        dispatch(logout());
        router.push("/login");
      })
      .finally(() => {
        setCheckingAuth(false);
      });
  }, [isAuthenticated, dispatch, router]);

  const handleLogout = () => {
    dispatch(logout());
    router.push("/login");
  };

  if (checkingAuth) {
    return (
      <div className="py-16">
        <Loading type="spinner" />
      </div>
    );
  }

  if (!user) return null;

  const joinedDate = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "Recently";

  return (
    <div className="max-w-3xl mx-auto py-8 space-y-8">
      {/* HEADER CARD */}
      <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl"></div>

        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-10">
          {/* Avatar */}
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center text-white text-3xl font-black shadow-lg shrink-0">
            {user.name ? user.name.charAt(0).toUpperCase() : "U"}
          </div>

          {/* User Info */}
          <div className="space-y-2 text-center sm:text-left flex-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight">
                {user.name}
              </h1>
              <span
                className={`px-3 py-0.5 rounded-full text-xs font-extrabold tracking-wider ${
                  user.role === "ADMIN"
                    ? "bg-red-500 text-white"
                    : "bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400"
                }`}
              >
                {user.role}
              </span>
            </div>

            <p className="text-sm text-gray-500 dark:text-zinc-400 font-medium">
              {user.email}
            </p>

            <p className="text-xs text-gray-400 dark:text-zinc-500">
              Member since {joinedDate}
            </p>
          </div>

          {/* Logout Action */}
          <button
            onClick={handleLogout}
            className="px-5 py-2.5 bg-red-50 dark:bg-red-950/40 hover:bg-red-100 dark:hover:bg-red-900/60 text-red-600 dark:text-red-400 font-semibold text-xs rounded-xl transition-all border border-red-100 dark:border-red-900/40 shrink-0"
          >
            Logout
          </button>
        </div>
      </div>

      {/* QUICK ACTIONS / LINKS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          href="/favorites"
          className="p-6 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center justify-between group"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-500 flex items-center justify-center text-xl">
              ❤️
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-zinc-100 group-hover:text-amber-500 transition-colors">
                My Favorites
              </h3>
              <p className="text-xs text-gray-500 dark:text-zinc-400">
                View saved restaurants and foods
              </p>
            </div>
          </div>
          <span className="text-gray-400 group-hover:translate-x-1 transition-transform">&rarr;</span>
        </Link>

        {user.role === "ADMIN" && (
          <Link
            href="/admin"
            className="p-6 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-red-50 dark:bg-red-950/50 text-red-500 flex items-center justify-center text-xl">
                ⚙️
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-zinc-100 group-hover:text-red-500 transition-colors">
                  Admin Dashboard
                </h3>
                <p className="text-xs text-gray-500 dark:text-zinc-400">
                  Manage categories, restaurants & users
                </p>
              </div>
            </div>
            <span className="text-gray-400 group-hover:translate-x-1 transition-transform">&rarr;</span>
          </Link>
        )}
      </div>
    </div>
  );
}
