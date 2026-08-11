"use client";

import React, { useState } from "react";
import { Food } from "@/types";
import { ImageUpload } from "../common/ImageUpload";

interface FoodFormProps {
  initialValues?: Partial<Food>;
  onSubmit: (data: Partial<Food>) => Promise<void>;
  onCancel?: () => void;
  submitting?: boolean;
}

export const FoodForm: React.FC<FoodFormProps> = ({
  initialValues,
  onSubmit,
  onCancel,
  submitting = false,
}) => {
  const [name, setName] = useState<string>(initialValues?.name || "");
  const [description, setDescription] = useState<string>(initialValues?.description || "");
  const [price, setPrice] = useState<number>(initialValues?.price || 12.99);
  const [image, setImage] = useState<string>(initialValues?.image || "");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || price <= 0) {
      setErrorMsg("Food name and valid price are required.");
      return;
    }
    setErrorMsg(null);
    try {
      await onSubmit({
        name: name.trim(),
        description: description.trim(),
        price: Number(price),
        image,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to save food item.";
      setErrorMsg(message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-gray-100 dark:border-zinc-800 shadow-sm">
      {errorMsg && (
        <div className="p-3 bg-red-50 text-red-600 rounded-xl text-xs font-semibold">
          ⚠️ {errorMsg}
        </div>
      )}

      <ImageUpload
        value={image}
        onChange={(url) => setImage(url)}
        label="Food Item Image"
      />

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-zinc-300 mb-1">
          Food Item Name *
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Margherita Wood-Fired Pizza"
          className="w-full p-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl text-sm text-gray-900 dark:text-zinc-100 focus:outline-none focus:border-amber-500"
          required
        />
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-zinc-300 mb-1">
          Price ($ USD) *
        </label>
        <input
          type="number"
          step="0.01"
          min="0"
          value={price}
          onChange={(e) => setPrice(parseFloat(e.target.value))}
          placeholder="14.99"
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
          placeholder="Ingredients, dietary info, or flavor profile..."
          className="w-full p-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl text-sm text-gray-900 dark:text-zinc-100 focus:outline-none focus:border-amber-500"
        />
      </div>

      <div className="flex items-center justify-end gap-2 pt-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-xs font-semibold text-gray-600 dark:text-zinc-400"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="px-5 py-2 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow-sm transition-all"
        >
          {submitting ? "Saving..." : "Save Food Item"}
        </button>
      </div>
    </form>
  );
};
