"use client";

import React, { useState, useEffect } from "react";
import { Restaurant, Category } from "@/types";
import { fetchCategories } from "@/services/category.service";
import { ImageUpload } from "../common/ImageUpload";

interface RestaurantFormProps {
  initialValues?: Partial<Restaurant>;
  onSubmit: (data: Partial<Restaurant>) => Promise<void>;
  onCancel?: () => void;
  submitting?: boolean;
}

export const RestaurantForm: React.FC<RestaurantFormProps> = ({
  initialValues,
  onSubmit,
  onCancel,
  submitting = false,
}) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState<string>(initialValues?.name || "");
  const [description, setDescription] = useState<string>(initialValues?.description || "");
  const [address, setAddress] = useState<string>(initialValues?.address || "");
  const [phone, setPhone] = useState<string>(initialValues?.phone || "");
  const [image, setImage] = useState<string>(initialValues?.image || "");
  const [priceRange, setPriceRange] = useState<string>(initialValues?.priceRange || "$$");
  const [categoryId, setCategoryId] = useState<string>(initialValues?.categoryId || "");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    fetchCategories().then((res) => {
      setCategories(res);
      if (res.length > 0 && !categoryId) {
        setCategoryId(res[0].id);
      }
    });
  }, [categoryId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !address.trim() || !categoryId) {
      setErrorMsg("Name, address, and category are required.");
      return;
    }
    setErrorMsg(null);
    try {
      await onSubmit({
        name: name.trim(),
        description: description.trim(),
        address: address.trim(),
        phone: phone.trim(),
        image,
        priceRange: priceRange as "$" | "$$" | "$$$" | "$$$$",
        categoryId,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to submit restaurant.";
      setErrorMsg(message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white dark:bg-zinc-900 p-6 sm:p-8 rounded-3xl border border-gray-100 dark:border-zinc-800 shadow-sm">
      {errorMsg && (
        <div className="p-3.5 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 rounded-xl text-xs font-semibold text-red-600 dark:text-red-400">
          ⚠️ {errorMsg}
        </div>
      )}

      <ImageUpload
        value={image}
        onChange={(url) => setImage(url)}
        label="Restaurant Cover Image"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-zinc-300 mb-1">
            Restaurant Name *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Italian Garden Bistro"
            className="w-full p-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl text-sm text-gray-900 dark:text-zinc-100 focus:outline-none focus:border-amber-500"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-zinc-300 mb-1">
            Cuisine Category *
          </label>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="w-full p-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl text-sm text-gray-900 dark:text-zinc-100 focus:outline-none cursor-pointer"
            required
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-zinc-300 mb-1">
            Address *
          </label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="123 Main Street, City"
            className="w-full p-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl text-sm text-gray-900 dark:text-zinc-100 focus:outline-none focus:border-amber-500"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-zinc-300 mb-1">
            Phone Number
          </label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (555) 000-0000"
            className="w-full p-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl text-sm text-gray-900 dark:text-zinc-100 focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-zinc-300 mb-1">
            Price Range Tier
          </label>
          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="w-full p-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl text-sm text-gray-900 dark:text-zinc-100 focus:outline-none cursor-pointer"
          >
            <option value="$">$ (Budget Friendly)</option>
            <option value="$$">$$ (Moderate)</option>
            <option value="$$$">$$$ (Upscale)</option>
            <option value="$$$$">$$$$ (Fine Dining)</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-zinc-300 mb-1">
          Description
        </label>
        <textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe your dining atmosphere, specialty dishes, or story..."
          className="w-full p-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl text-sm text-gray-900 dark:text-zinc-100 focus:outline-none focus:border-amber-500"
        />
      </div>

      <div className="flex items-center justify-end gap-3 pt-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 text-xs font-bold text-gray-500 hover:text-gray-700"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow-md transition-all active:scale-98 disabled:opacity-50"
        >
          {submitting ? "Submitting..." : "Save Restaurant"}
        </button>
      </div>
    </form>
  );
};
