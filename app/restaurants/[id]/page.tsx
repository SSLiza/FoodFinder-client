"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Restaurant, Food, Review } from "@/types";
import { fetchRestaurantById } from "@/services/restaurant.service";
import {
  createReviewApi,
  updateReviewApi,
  deleteReviewApi,
} from "@/services/review.service";
import { Rating } from "@/components/common/Rating";
import { FoodCard } from "@/components/cards/FoodCard";
import { ReviewCard } from "@/components/cards/ReviewCard";
import { Loading } from "@/components/common/Loading";
import { ErrorState } from "@/components/common/ErrorState";
import { useAppSelector } from "@/redux/hooks";
import { MOCK_RESTAURANTS, MOCK_FOODS } from "@/lib/mockData";

export default function RestaurantDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [foods, setFoods] = useState<Food[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // New Review Form state
  const [newRating, setNewRating] = useState<number>(5);
  const [newComment, setNewComment] = useState<string>("");
  const [submittingReview, setSubmittingReview] = useState<boolean>(false);
  const [reviewError, setReviewError] = useState<string | null>(null);
  const [reviewSuccess, setReviewSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let isMounted = true;

    async function loadData() {
      setError(null);
      try {
        const data = await fetchRestaurantById(id);
        if (isMounted) {
          setRestaurant(data);
          setFoods(data.foods || []);
          setReviews(data.reviews || []);
          setLoading(false);
        }
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Failed to fetch restaurant details";
        console.warn("API unavailable, using fallback details:", message);
        const mock = MOCK_RESTAURANTS.find((r) => r.id === id) || MOCK_RESTAURANTS[0];
        if (isMounted) {
          setRestaurant(mock || null);
          setFoods(MOCK_FOODS.filter((f) => f.restaurantId === (mock?.id || id)));
          setReviews([
            {
              id: "rev-1",
              rating: 5,
              comment: "The crust was perfectly crispy and ingredients were super fresh!",
              userName: "Alexander Wright",
              createdAt: new Date().toISOString(),
            },
          ]);
          setLoading(false);
        }
      }
    }

    loadData();
    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      setReviewError("Please sign in to post a review.");
      return;
    }

    setSubmittingReview(true);
    setReviewError(null);
    setReviewSuccess(null);

    try {
      const created = await createReviewApi({
        restaurantId: id,
        rating: newRating,
        comment: newComment.trim(),
      });

      setReviews([created, ...reviews]);
      setNewComment("");
      setNewRating(5);
      setReviewSuccess("Your review has been published successfully!");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to submit review.";
      setReviewError(message);
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleEditReview = async (
    reviewId: string,
    rating: number,
    comment: string
  ) => {
    try {
      const updated = await updateReviewApi(reviewId, { rating, comment });
      setReviews(reviews.map((r) => (r.id === reviewId ? updated : r)));
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to update review.";
      alert(message);
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    try {
      await deleteReviewApi(reviewId);
      setReviews(reviews.filter((r) => r.id !== reviewId));
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to delete review.";
      alert(message);
    }
  };

  if (loading) {
    return (
      <div className="py-12">
        <Loading type="spinner" />
      </div>
    );
  }

  if (error || !restaurant) {
    return (
      <div className="py-12">
        <ErrorState message={error || "Restaurant details could not be loaded."} />
      </div>
    );
  }

  return (
    <div className="space-y-12 py-4">
      {/* HERO HEADER BANNER */}
      <div className="relative rounded-3xl overflow-hidden bg-gray-900 border border-gray-100 dark:border-zinc-800 shadow-xl">
        <div className="relative h-64 sm:h-80 w-full">
          <img
            src={
              restaurant.image ||
              "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80"
            }
            alt={restaurant.name}
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
        </div>

        {/* Floating Details Banner */}
        <div className="relative -mt-24 p-6 sm:p-8 z-10 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-amber-500 text-white text-xs font-bold uppercase tracking-wider">
              {restaurant.category?.name || "Popular Cuisine"}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold">
              {restaurant.priceRange}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            {restaurant.name}
          </h1>

          <p className="text-sm sm:text-base text-gray-200 max-w-2xl">
            {restaurant.description || "Authentic culinary experience prepared with fresh ingredients."}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-6 text-sm text-gray-200">
            <Rating rating={restaurant.rating} totalReviews={restaurant.totalReviews} size="lg" />
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              {restaurant.address}
            </span>
          </div>
        </div>
      </div>

      {/* RESTAURANT MENU SECTION */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
            Menu & Food Items
          </h2>
          <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
            Browse dishes available at {restaurant.name}
          </p>
        </div>

        {foods.length === 0 ? (
          <div className="p-8 text-center bg-gray-50 dark:bg-zinc-900 rounded-2xl border border-gray-100 dark:border-zinc-800 text-gray-500">
            No specific menu items listed for this restaurant yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {foods.map((food) => (
              <FoodCard key={food.id} food={{ ...food, restaurantName: restaurant.name }} />
            ))}
          </div>
        )}
      </section>

      {/* REVIEWS & RATING SECTION */}
      <section className="space-y-8 pt-6 border-t border-gray-200 dark:border-zinc-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white dark:bg-zinc-900 p-6 sm:p-8 rounded-3xl border border-gray-100 dark:border-zinc-800">
          <div>
            <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
              Customer Reviews
            </h2>
            <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
              Read verified reviews from foodies who dined here
            </p>
          </div>

          <div className="flex items-center gap-4 bg-gray-50 dark:bg-zinc-800/60 px-6 py-4 rounded-2xl">
            <span className="text-4xl font-black text-amber-500">{restaurant.rating.toFixed(1)}</span>
            <div>
              <Rating rating={restaurant.rating} showText={false} size="lg" />
              <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">
                Based on {restaurant.totalReviews || reviews.length} customer ratings
              </p>
            </div>
          </div>
        </div>

        {/* Add Review Form */}
        <div className="bg-white dark:bg-zinc-900 p-6 sm:p-8 rounded-3xl border border-gray-100 dark:border-zinc-800 space-y-4">
          <h3 className="text-lg font-bold text-gray-900 dark:text-zinc-100">Write a Review</h3>

          {!isAuthenticated ? (
            <div className="p-6 bg-amber-50 dark:bg-amber-950/40 rounded-2xl text-center space-y-3">
              <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">
                Please sign in to write a review for this restaurant.
              </p>
              <Link
                href="/login"
                className="inline-block px-5 py-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold text-xs rounded-xl shadow-sm transition-all"
              >
                Sign In Now
              </Link>
            </div>
          ) : (
            <form onSubmit={handleReviewSubmit} className="space-y-4">
              {reviewError && (
                <div className="p-3.5 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 rounded-xl text-xs font-semibold text-red-600 dark:text-red-400">
                  ⚠️ {reviewError}
                </div>
              )}

              {reviewSuccess && (
                <div className="p-3.5 bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-900/60 rounded-xl text-xs font-semibold text-green-700 dark:text-green-300">
                  ✅ {reviewSuccess}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-zinc-400 mb-2">
                  Your Rating
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewRating(star)}
                      className="p-1 focus:outline-none transition-transform hover:scale-110"
                    >
                      <svg
                        className={`w-7 h-7 ${
                          star <= newRating
                            ? "fill-amber-400 text-amber-400"
                            : "fill-gray-200 text-gray-200 dark:fill-zinc-800"
                        }`}
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    </button>
                  ))}
                  <span className="text-sm font-bold text-gray-700 dark:text-zinc-300 ml-2">
                    {newRating} / 5 Stars
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-zinc-400 mb-2">
                  Your Experience / Comment
                </label>
                <textarea
                  rows={3}
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Share details about the food quality, service, ambience, or delivery..."
                  className="w-full p-3.5 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl text-sm text-gray-900 dark:text-zinc-100 placeholder-gray-400 focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={submittingReview}
                className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm rounded-xl transition-all shadow-sm active:scale-98 disabled:opacity-50"
              >
                {submittingReview ? "Submitting..." : "Submit Review"}
              </button>
            </form>
          )}
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          {reviews.length === 0 ? (
            <p className="text-sm text-gray-500">No reviews yet for this restaurant. Be the first to review!</p>
          ) : (
            reviews.map((rev) => (
              <ReviewCard
                key={rev.id}
                review={rev}
                onEdit={handleEditReview}
                onDelete={handleDeleteReview}
              />
            ))
          )}
        </div>
      </section>
    </div>
  );
}
