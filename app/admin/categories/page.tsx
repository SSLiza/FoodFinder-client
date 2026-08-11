"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/redux/hooks";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Loading } from "@/components/common/Loading";
import { fetchCategories } from "@/services/category.service";
import {
  createCategoryApi,
  updateCategoryApi,
  deleteCategoryApi,
} from "@/services/admin.service";
import { Category } from "@/types";

export default function AdminCategoriesPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Form Modal State
  const [showModal, setShowModal] = useState<boolean>(false);
  const [editCategory, setEditCategory] = useState<Category | null>(null);
  const [name, setName] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadCategories = () => {
    setLoading(true);
    fetchCategories()
      .then((data) => setCategories(data))
      .catch(() => setCategories([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (!isAuthenticated || !user || user.role !== "ADMIN") {
      router.push("/login");
      return;
    }
    let isMounted = true;
    fetchCategories()
      .then((data) => {
        if (isMounted) {
          setCategories(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setCategories([]);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [isAuthenticated, user, router]);

  const handleOpenCreate = () => {
    setEditCategory(null);
    setName("");
    setDescription("");
    setErrorMsg(null);
    setShowModal(true);
  };

  const handleOpenEdit = (cat: Category) => {
    setEditCategory(cat);
    setName(cat.name);
    setDescription(cat.description || "");
    setErrorMsg(null);
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setSubmitting(true);
    setErrorMsg(null);

    try {
      if (editCategory) {
        await updateCategoryApi(editCategory.id, { name: name.trim(), description: description.trim() });
      } else {
        await createCategoryApi({ name: name.trim(), description: description.trim() });
      }
      setShowModal(false);
      loadCategories();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to save category.";
      setErrorMsg(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to soft delete this category?")) return;
    try {
      await deleteCategoryApi(id);
      loadCategories();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to delete category.";
      alert(message);
    }
  };

  if (!isAuthenticated || !user || user.role !== "ADMIN") {
    return null;
  }

  return (
    <div className="space-y-8 py-4">
      <AdminHeader />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
            Category Management ({categories.length})
          </h2>
          <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
            Create, update, and manage cuisine categories across FoodFinder
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm rounded-xl shadow-md transition-all active:scale-98"
        >
          + Add New Category
        </button>
      </div>

      {loading ? (
        <Loading type="spinner" />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="p-6 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl shadow-sm space-y-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    {cat.name}
                  </h3>
                  <span className="text-xs font-bold text-amber-500">
                    {cat.restaurantCount || 0} Restaurants
                  </span>
                </div>
                <p className="text-xs text-gray-500 dark:text-zinc-400 mt-2">
                  {cat.description || "No description provided."}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 dark:border-zinc-800 flex items-center justify-end gap-2">
                <button
                  onClick={() => handleOpenEdit(cat)}
                  className="px-3.5 py-1.5 bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 text-gray-700 dark:text-zinc-300 text-xs font-semibold rounded-xl transition-all"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(cat.id)}
                  className="px-3.5 py-1.5 bg-red-50 dark:bg-red-950/40 hover:bg-red-500 hover:text-white text-red-600 dark:text-red-400 text-xs font-semibold rounded-xl transition-all"
                >
                  Soft Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CREATE / EDIT MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl p-6 shadow-2xl space-y-4">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {editCategory ? "Edit Category" : "Create New Category"}
            </h3>

            {errorMsg && (
              <div className="p-3 bg-red-50 text-red-600 rounded-xl text-xs font-semibold">
                ⚠️ {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-zinc-300 mb-1">
                  Category Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Mexican & Tacos"
                  className="w-full p-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl text-sm text-gray-900 dark:text-zinc-100 focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-zinc-300 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Short summary of this cuisine..."
                  className="w-full p-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl text-sm text-gray-900 dark:text-zinc-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-gray-600 dark:text-zinc-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow-sm transition-all"
                >
                  {submitting ? "Saving..." : "Save Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
