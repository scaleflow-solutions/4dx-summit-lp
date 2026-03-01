"use client";

import type { UseFormRegister, FieldErrors } from "react-hook-form";
import type { LocalApplicationInput } from "@/lib/validations/application";

interface LocalFieldsProps {
  register: UseFormRegister<LocalApplicationInput>;
  errors: FieldErrors<LocalApplicationInput>;
  disabled?: boolean;
}

// LocalFields renders the base fields shared by both attendee types.
// It's used for the "local" branch of ApplicationForm.
// Traveler form shares these too, but TravelerFields adds extra sections.

export function LocalFields({ register, errors, disabled }: LocalFieldsProps) {
  const inputClass =
    "w-full border border-[var(--color-border)] bg-white px-4 py-3 font-[family-name:var(--font-body)] text-sm text-[var(--color-obsidian)] placeholder:text-[var(--color-silver)] transition-colors focus:border-[var(--color-gold)] focus:outline-none focus:ring-1 focus:ring-[var(--color-gold)] disabled:opacity-50";

  const labelClass =
    "block mb-1.5 font-[family-name:var(--font-body)] text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-silver)]";

  const errorClass =
    "mt-1.5 font-[family-name:var(--font-body)] text-xs text-red-600";

  return (
    <div className="space-y-6">
      {/* Full Name */}
      <div>
        <label htmlFor="fullName" className={labelClass}>
          Full Name <span className="text-[var(--color-gold)]">*</span>
        </label>
        <input
          id="fullName"
          type="text"
          autoComplete="name"
          placeholder="Jane Smith"
          disabled={disabled}
          className={inputClass}
          {...register("fullName")}
        />
        {errors.fullName && (
          <p className={errorClass} role="alert">
            {errors.fullName.message}
          </p>
        )}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className={labelClass}>
          Email Address <span className="text-[var(--color-gold)]">*</span>
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="jane@company.com"
          disabled={disabled}
          className={inputClass}
          {...register("email")}
        />
        {errors.email && (
          <p className={errorClass} role="alert">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="phone" className={labelClass}>
          Phone Number <span className="text-[var(--color-gold)]">*</span>
        </label>
        <input
          id="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+1 (555) 000-0000"
          disabled={disabled}
          className={inputClass}
          {...register("phone")}
        />
        {errors.phone && (
          <p className={errorClass} role="alert">
            {errors.phone.message}
          </p>
        )}
      </div>

      {/* Company + Job Title */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className={labelClass}>
            Company / Organisation <span className="text-[var(--color-gold)]">*</span>
          </label>
          <input
            id="company"
            type="text"
            autoComplete="organization"
            placeholder="Acme Corp"
            disabled={disabled}
            className={inputClass}
            {...register("company")}
          />
          {errors.company && (
            <p className={errorClass} role="alert">
              {errors.company.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="jobTitle" className={labelClass}>
            Job Title <span className="text-[var(--color-gold)]">*</span>
          </label>
          <input
            id="jobTitle"
            type="text"
            autoComplete="organization-title"
            placeholder="Chief Executive Officer"
            disabled={disabled}
            className={inputClass}
            {...register("jobTitle")}
          />
          {errors.jobTitle && (
            <p className={errorClass} role="alert">
              {errors.jobTitle.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
