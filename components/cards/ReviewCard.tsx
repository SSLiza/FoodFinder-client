"use client";

import React, { useState } from "react";
import { Review } from "@/types";
import { Rating } from "../common/Rating";
import { useAppSelector } from "@/redux/hooks";

interface ReviewCardProps {
  review: Review;
  onEdit?: (reviewId: string, newRating: number, newComment: string) => Promise<void>;
  onDelete?: (reviewId: string) => Promise<void>;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({
  review,
  onEdit,
  onDelete,
}) => {
  const { user } = useAppSelector((state) => state.auth);

  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editRating, setEditRating] = useState<number>(review.rating);
  const [editComment, setEditComment] = useState<string>(review.comment || "");
  const [loading, setLoading] = useState<boolean>(false);

  const isOwner =
    user && (user.id === review.userId || (review.user && user.id === review.user.id));
  const canModify = isOwner || (user && user.role === "ADMIN");

  const displayName =
    review.userName || (review.user ? review.user.name : "Anonymous");

  const formattedDate = review.createdAt
    ? new Date(review.createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Recently";

  const handleSaveEdit = async () => {
    if (!onEdit) return;
    setLoading(true);
    try {
      await onEdit(review.id, editRating, editComment);
      setIsEditing(false);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!onDelete) return;
    if (!window.confirm("Are you sure you want to delete this review?")) return;
    setLoading(true);
    try {
      await onDelete(review.id);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-5 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-2xl shadow-sm space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-white font-bold text-sm shadow-sm">
            {displayName.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-bold text-gray-900 dark:text-zinc-100">
                {displayName}
              </h4>
              {isOwner && (
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
                  You
                </span>
              )}
            </div>
            <span className="text-xs text-gray-400">{formattedDate}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {!isEditing && <Rating rating={review.rating} size="sm" />}

          {canModify && !isEditing && (
            <div className="flex items-center gap-1 ml-2">
              {onEdit && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="p-1 text-xs text-gray-400 hover:text-amber-500 transition-colors"
                  title="Edit Review"
                >
                  ✏️ Edit
                </button>
              )}
              {onDelete && (
                <button
                  onClick={handleDelete}
                  disabled={loading}
                  className="p-1 text-xs text-gray-400 hover:text-red-500 transition-colors disabled:opacity-50"
                  title="Delete Review"
                >
                  🗑️ Delete
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {isEditing ? (
        <div className="space-y-3 pt-2 border-t border-gray-100 dark:border-zinc-800">
          <div>
            <label className="block text-xs font-bold text-gray-600 dark:text-zinc-400 mb-1">
              Rating
            </label>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setEditRating(star)}
                  className="p-0.5 focus:outline-none"
                >
                  <svg
                    className={`w-6 h-6 ${
                      star <= editRating
                        ? "fill-amber-400 text-amber-400"
                        : "fill-gray-200 text-gray-200 dark:fill-zinc-800"
                    }`}
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                </button>
              ))}
            </div>
          </div>

          <textarea
            rows={2}
            value={editComment}
            onChange={(e) => setEditComment(e.target.value)}
            className="w-full p-2.5 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl text-sm text-gray-900 dark:text-zinc-100 focus:outline-none focus:border-amber-500"
          />

          <div className="flex items-center gap-2">
            <button
              onClick={handleSaveEdit}
              disabled={loading}
              className="px-4 py-1.5 bg-amber-500 hover:bg-amber-600 text-white font-semibold text-xs rounded-lg transition-all"
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="px-3 py-1.5 text-xs text-gray-500 hover:text-gray-700"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        review.comment && (
          <p className="text-sm text-gray-600 dark:text-zinc-300 leading-relaxed pt-1">
            &ldquo;{review.comment}&rdquo;
          </p>
        )
      )}
    </div>
  );
};
