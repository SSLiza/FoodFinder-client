import React from "react";

interface EmptyStateProps {
  title?: string;
  message?: string;
  actionText?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = "No results found",
  message = "We couldn't find anything matching your search criteria. Try clearing filters or using different keywords.",
  actionText,
  onAction,
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 md:p-12 bg-gray-50/50 dark:bg-zinc-900/40 rounded-3xl border border-gray-100 dark:border-zinc-800 my-6">
      <div className="w-20 h-20 bg-amber-100 dark:bg-amber-950/40 rounded-full flex items-center justify-center mb-4">
        <svg
          className="w-10 h-10 text-amber-600 dark:text-amber-400"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>
      <h3 className="text-xl font-bold text-gray-900 dark:text-zinc-100">{title}</h3>
      <p className="mt-2 text-sm text-gray-500 dark:text-zinc-400 max-w-md">{message}</p>
      {actionText && onAction && (
        <button
          onClick={onAction}
          className="mt-6 px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold rounded-xl transition-all shadow-sm"
        >
          {actionText}
        </button>
      )}
    </div>
  );
};
