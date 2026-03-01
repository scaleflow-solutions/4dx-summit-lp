"use client";

import { useState, useCallback } from "react";
import { useUploadThing } from "@/lib/uploadthing/client";

interface FileUploadProps {
  onUploadComplete: (urls: string[]) => void;
  onUploadError?: (error: Error) => void;
  disabled?: boolean;
  maxFiles?: number;
}

const MAX_FILE_SIZE_MB = 10;
const ACCEPTED_TYPES = ["application/pdf", "image/jpeg", "image/png"];
const ACCEPTED_DISPLAY = "PDF, JPG, PNG";

function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

interface FileItem {
  file: File;
  status: "pending" | "uploading" | "done" | "error";
  url?: string;
  error?: string;
}

export function FileUpload({
  onUploadComplete,
  onUploadError,
  disabled,
  maxFiles = 5,
}: FileUploadProps) {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [dragOver, setDragOver] = useState(false);

  const { startUpload, isUploading } = useUploadThing("applicationDocuments", {
    onClientUploadComplete: (res) => {
      const urls = res.map((r) => r.url);
      setFiles((prev) =>
        prev.map((f, i) =>
          res[i] ? { ...f, status: "done" as const, url: res[i].url } : f
        )
      );
      onUploadComplete(urls);
    },
    onUploadError: (error) => {
      setFiles((prev) =>
        prev.map((f) =>
          f.status === "uploading"
            ? { ...f, status: "error" as const, error: error.message }
            : f
        )
      );
      onUploadError?.(error);
    },
  });

  const validateFile = (file: File): string | null => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      return `${file.name}: unsupported file type. Use ${ACCEPTED_DISPLAY}.`;
    }
    if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      return `${file.name}: exceeds ${MAX_FILE_SIZE_MB} MB limit.`;
    }
    return null;
  };

  const handleFiles = useCallback(
    async (incoming: FileList | File[]) => {
      const incomingArr = Array.from(incoming);
      const remaining = maxFiles - files.length;
      const toAdd = incomingArr.slice(0, remaining);

      const validated: File[] = [];
      for (const file of toAdd) {
        const err = validateFile(file);
        if (err) {
          setFiles((prev) => [
            ...prev,
            { file, status: "error", error: err },
          ]);
          continue;
        }
        validated.push(file);
      }

      if (!validated.length) return;

      setFiles((prev) => [
        ...prev,
        ...validated.map((f) => ({ file: f, status: "uploading" as const })),
      ]);

      await startUpload(validated);
    },
    [files.length, maxFiles, startUpload]
  );

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const isAtLimit = files.length >= maxFiles;
  const isDisabled = disabled || isUploading || isAtLimit;

  return (
    <div className="space-y-4">
      {/* Drop zone */}
      <label
        className={[
          "flex flex-col items-center justify-center gap-3 border-2 border-dashed px-6 py-10 text-center transition-colors",
          dragOver
            ? "border-[var(--color-gold)] bg-[var(--color-gold)]/5"
            : "border-[var(--color-border)] bg-white hover:border-[var(--color-obsidian)]/30",
          isDisabled ? "pointer-events-none opacity-50" : "cursor-pointer",
        ].join(" ")}
        onDragOver={(e) => {
          e.preventDefault();
          if (!isDisabled) setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          if (!isDisabled) handleFiles(e.dataTransfer.files);
        }}
        aria-label={`Upload documents (${ACCEPTED_DISPLAY}, max ${MAX_FILE_SIZE_MB} MB each, up to ${maxFiles} files)`}
      >
        <input
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          multiple
          disabled={isDisabled}
          className="sr-only"
          onChange={(e) => e.target.files && handleFiles(e.target.files)}
          aria-hidden="true"
        />

        {/* Upload icon */}
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className={dragOver ? "text-[var(--color-gold)]" : "text-[var(--color-silver)]"}
        >
          <path
            d="M18 24V12M12 18l6-6 6 6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6 28h24"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>

        <div>
          <p className="font-[family-name:var(--font-display)] text-sm font-semibold text-[var(--color-obsidian)]">
            {isAtLimit
              ? `Maximum ${maxFiles} files reached`
              : "Drop files here or click to browse"}
          </p>
          <p className="mt-1 font-[family-name:var(--font-body)] text-xs text-[var(--color-silver)]">
            {ACCEPTED_DISPLAY} · Up to {MAX_FILE_SIZE_MB} MB each ·{" "}
            {files.length}/{maxFiles} files
          </p>
        </div>
      </label>

      {/* File list */}
      {files.length > 0 && (
        <ul className="space-y-2" aria-label="Uploaded files">
          {files.map((item, idx) => (
            <li
              key={`${item.file.name}-${idx}`}
              className="flex items-center justify-between gap-3 border border-[var(--color-border)] bg-white px-4 py-3"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate font-[family-name:var(--font-body)] text-xs font-medium text-[var(--color-obsidian)]">
                  {item.file.name}
                </p>
                <p
                  className={[
                    "font-[family-name:var(--font-body)] text-xs",
                    item.status === "error"
                      ? "text-red-600"
                      : item.status === "done"
                      ? "text-emerald-600"
                      : "text-[var(--color-silver)]",
                  ].join(" ")}
                >
                  {item.status === "error"
                    ? item.error
                    : item.status === "done"
                    ? `Uploaded · ${formatBytes(item.file.size)}`
                    : item.status === "uploading"
                    ? "Uploading…"
                    : formatBytes(item.file.size)}
                </p>
              </div>

              {/* Status icon */}
              <span aria-hidden="true" className="flex-shrink-0">
                {item.status === "done" && (
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="text-emerald-500"
                  >
                    <path
                      d="M3 8l3.5 3.5 6.5-7"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
                {item.status === "error" && (
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="text-red-500"
                  >
                    <path
                      d="M4 4l8 8M12 4l-8 8"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
                {item.status === "uploading" && (
                  <svg
                    className="h-4 w-4 animate-spin text-[var(--color-gold)]"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                )}
              </span>

              {/* Remove button (only when not uploading) */}
              {item.status !== "uploading" && (
                <button
                  type="button"
                  onClick={() => removeFile(idx)}
                  disabled={disabled}
                  className="flex-shrink-0 text-[var(--color-silver)] transition-colors hover:text-red-500 disabled:opacity-50"
                  aria-label={`Remove ${item.file.name}`}
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path
                      d="M2 2l10 10M12 2L2 12"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
