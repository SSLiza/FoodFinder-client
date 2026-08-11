"use client";

import React, { useState } from "react";
import { uploadImageApi } from "@/services/upload.service";

interface ImageUploadProps {
  value?: string;
  onChange: (url: string) => void;
  label?: string;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({
  value = "",
  onChange,
  label = "Upload Cover Image",
}) => {
  const [uploading, setUploading] = useState<boolean>(false);
  const [preview, setPreview] = useState<string>(value);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg("File size must be less than 5 MB");
      return;
    }

    // Local preview
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
    setUploading(true);
    setErrorMsg(null);

    try {
      const result = await uploadImageApi(file);
      onChange(result.url);
      setPreview(result.url);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to upload image.";
      setErrorMsg(message);
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = () => {
    setPreview("");
    onChange("");
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-zinc-300">
        {label}
      </label>

      {preview ? (
        <div className="relative h-44 w-full rounded-2xl overflow-hidden border border-gray-200 dark:border-zinc-800 bg-gray-100 dark:bg-zinc-800 group">
          <img src={preview} alt="Upload preview" className="w-full h-full object-cover" />
          <button
            type="button"
            onClick={handleRemove}
            className="absolute top-3 right-3 p-1.5 rounded-full bg-black/70 text-white hover:bg-red-600 transition-colors"
            title="Remove Image"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          {uploading && (
            <div className="absolute inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center text-white text-xs font-bold">
              Uploading to Cloudinary...
            </div>
          )}
        </div>
      ) : (
        <label className="flex flex-col items-center justify-center h-44 w-full rounded-2xl border-2 border-dashed border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800/40 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer p-4 text-center">
          <svg className="w-10 h-10 text-amber-500 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="text-xs font-bold text-gray-700 dark:text-zinc-300">
            Click or drag image to upload
          </span>
          <span className="text-[10px] text-gray-400 mt-1">
            PNG, JPG, WebP, GIF up to 5 MB
          </span>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            disabled={uploading}
            className="hidden"
          />
        </label>
      )}

      {errorMsg && (
        <p className="text-xs text-red-500 font-medium">{errorMsg}</p>
      )}
    </div>
  );
};
