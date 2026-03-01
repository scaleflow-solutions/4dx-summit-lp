"use client";

import type { UseFormRegister, FieldErrors, UseFormSetValue } from "react-hook-form";
import type { TravelerApplicationInput } from "@/lib/validations/application";
import { DateTimePicker } from "@/components/ui/DateTimePicker";
import { FileUpload } from "./FileUpload";

interface TravelerFieldsProps {
  register: UseFormRegister<TravelerApplicationInput>;
  errors: FieldErrors<TravelerApplicationInput>;
  setValue: UseFormSetValue<TravelerApplicationInput>;
  disabled?: boolean;
}

export function TravelerFields({
  register,
  errors,
  setValue,
  disabled,
}: TravelerFieldsProps) {
  const inputClass =
    "w-full border border-[var(--color-border)] bg-white px-4 py-3 font-[family-name:var(--font-body)] text-sm text-[var(--color-obsidian)] placeholder:text-[var(--color-silver)] transition-colors focus:border-[var(--color-gold)] focus:outline-none focus:ring-1 focus:ring-[var(--color-gold)] disabled:opacity-50";

  const labelClass =
    "block mb-1.5 font-[family-name:var(--font-body)] text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-silver)]";

  const errorClass =
    "mt-1.5 font-[family-name:var(--font-body)] text-xs text-red-600";

  return (
    <div className="space-y-8">
      {/* Airline + Flight Number */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="airline" className={labelClass}>
            Airline <span className="text-[var(--color-gold)]">*</span>
          </label>
          <input
            id="airline"
            type="text"
            placeholder="e.g. Emirates"
            disabled={disabled}
            className={inputClass}
            {...register("airline")}
          />
          {errors.airline && (
            <p className={errorClass} role="alert">
              {errors.airline.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="flightNumber" className={labelClass}>
            Flight Number <span className="text-[var(--color-gold)]">*</span>
          </label>
          <input
            id="flightNumber"
            type="text"
            placeholder="e.g. EK 201"
            disabled={disabled}
            className={inputClass}
            {...register("flightNumber")}
          />
          {errors.flightNumber && (
            <p className={errorClass} role="alert">
              {errors.flightNumber.message}
            </p>
          )}
        </div>
      </div>

      {/* Arrival + Departure Dates */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <DateTimePicker
          label="Arrival Date"
          required
          error={errors.arrivalDate?.message}
          disabled={disabled}
          {...register("arrivalDate")}
        />

        <DateTimePicker
          label="Departure Date"
          required
          error={errors.departureDate?.message}
          disabled={disabled}
          {...register("departureDate")}
        />
      </div>

      {/* Document Upload */}
      <div>
        <p className="mb-3 font-[family-name:var(--font-body)] text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-silver)]">
          Supporting Documents
          <span className="ml-2 normal-case font-normal tracking-normal text-[var(--color-silver)]/70">
            — optional (e.g. flight confirmation, visa)
          </span>
        </p>
        <FileUpload
          maxFiles={5}
          disabled={disabled}
          onUploadComplete={(urls) => {
            setValue("uploadedFileUrls", urls, { shouldValidate: true });
          }}
          onUploadError={(err) => {
            console.error("[FileUpload] Upload failed:", err.message);
          }}
        />
        {errors.uploadedFileUrls && (
          <p className={errorClass} role="alert">
            {String(errors.uploadedFileUrls.message)}
          </p>
        )}
      </div>
    </div>
  );
}
