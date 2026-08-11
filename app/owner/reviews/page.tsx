"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/redux/hooks";
import { OwnerHeader } from "@/components/owner/OwnerHeader";
import { ReviewTable } from "@/components/owner/ReviewTable";
import { Loading } from "@/components/common/Loading";
import { fetchOwnerReviewsApi } from "@/services/owner.service";
import { Review } from "@/types";

export default function OwnerReviewsPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);

  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!isAuthenticated || !user || user.role !== "OWNER") {
      router.push("/login");
      return;
    }

    fetchOwnerReviewsApi()
      .then((data) => setReviews(data))
      .catch(() => setReviews([]))
      .finally(() => setLoading(false));
  }, [isAuthenticated, user, router]);

  if (!isAuthenticated || !user || user.role !== "OWNER") {
    return null;
  }

  return (
    <div className="space-y-8 py-4">
      <OwnerHeader />

      <div>
        <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
          Customer Reviews ({reviews.length})
        </h2>
        <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
          Read verified customer feedback and ratings submitted for your restaurants
        </p>
      </div>

      {loading ? <Loading type="spinner" /> : <ReviewTable reviews={reviews} />}
    </div>
  );
}
