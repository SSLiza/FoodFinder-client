import React from "react";

interface RatingProps {
  rating: number;
  totalReviews?: number;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

export const Rating: React.FC<RatingProps> = ({
  rating,
  totalReviews,
  showText = true,
  size = "md",
}) => {
  const roundedRating = Math.round(rating * 10) / 10;

  const sizeClasses = {
    sm: "w-3.5 h-3.5 text-xs",
    md: "w-4 h-4 text-sm",
    lg: "w-5 h-5 text-base",
  };

  return (
    <div className="flex items-center space-x-1">
      <div className="flex items-center text-amber-400">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            className={`${sizeClasses[size].split(" ")[0]} ${
              star <= Math.floor(rating)
                ? "fill-amber-400 text-amber-400"
                : star - 0.5 <= rating
                ? "fill-amber-300 text-amber-300 opacity-80"
                : "fill-gray-200 text-gray-200 dark:fill-zinc-800 dark:text-zinc-800"
            }`}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
              clipRule="evenodd"
            />
          </svg>
        ))}
      </div>
      {showText && (
        <span className={`font-semibold text-gray-900 dark:text-zinc-100 ${sizeClasses[size].split(" ")[1]}`}>
          {roundedRating.toFixed(1)}
        </span>
      )}
      {totalReviews !== undefined && (
        <span className="text-xs text-gray-500 dark:text-zinc-400">
          ({totalReviews})
        </span>
      )}
    </div>
  );
};
