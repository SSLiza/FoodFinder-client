"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/redux/hooks";
import { OwnerHeader } from "@/components/owner/OwnerHeader";
import { RestaurantForm } from "@/components/owner/RestaurantForm";
import { createOwnerRestaurantApi } from "@/services/owner.service";
import { Restaurant } from "@/types";

export default function NewOwnerRestaurantPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);

  const [submitting, setSubmitting] = useState<boolean>(false);

  if (!isAuthenticated || !user || user.role !== "OWNER") {
    if (typeof window !== "undefined") router.push("/login");
    return null;
  }

  const handleSubmit = async (data: Partial<Restaurant>) => {
    setSubmitting(true);
    try {
      await createOwnerRestaurantApi(data);
      router.push("/owner/restaurants");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to create restaurant.";
      alert(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 py-4">
      <OwnerHeader />

      <div>
        <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
          Register New Restaurant
        </h2>
        <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
          Submit your restaurant details for platform review (`PENDING` approval)
        </p>
      </div>

      <RestaurantForm
        onSubmit={handleSubmit}
        onCancel={() => router.push("/owner/restaurants")}
        submitting={submitting}
      />
    </div>
  );
}
