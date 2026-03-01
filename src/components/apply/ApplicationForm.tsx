"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Turnstile } from "@marsidev/react-turnstile";
import {
  applicationSchema,
  type ApplicationInput,
} from "@/lib/validations/application";
import { submitApplication } from "@/actions/submitApplication";
import { Button } from "@/components/ui/Button";
import { AttendeeTypeSelector } from "./AttendeeTypeSelector";
import { LocalFields } from "./LocalFields";
import { ConfirmationMessage } from "./ConfirmationMessage";
import { TravelerFields } from "./TravelerFields";

const TURNSTILE_SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

const ERROR_MESSAGES: Record<string, string> = {
  CAPTCHA_FAILED:
    "CAPTCHA verification failed. Please complete the challenge and try again.",
  DUPLICATE_EMAIL:
    "An application with this email address already exists. If you believe this is an error, please contact us.",
  UPLOAD_FAILED:
    "File upload failed. Please try again or remove the files and resubmit.",
  SUBMISSION_FAILED:
    "Something went wrong. Please try again in a moment.",
};

export function ApplicationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");
  const [serverError, setServerError] = useState<string | null>(null);
  const [turnstileReady, setTurnstileReady] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } = useForm<ApplicationInput>({
    // zodResolver with discriminatedUnion needs the cast due to optional field
    // variance in inferred schema vs runtime output types
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(applicationSchema) as any,
    defaultValues: {
      attendeeType: "local",
      turnstileToken: "",
    },
  });

  const attendeeType = watch("attendeeType");

  const onSubmit = async (data: ApplicationInput) => {
    setServerError(null);
    try {
      const result = await submitApplication(data);
      if (result.success) {
        setSubmittedName(result.fullName);
        setSubmitted(true);
      } else {
        setServerError(
          ERROR_MESSAGES[result.error] ?? ERROR_MESSAGES.SUBMISSION_FAILED
        );
      }
    } catch {
      setServerError(ERROR_MESSAGES.SUBMISSION_FAILED);
    }
  };

  if (submitted) {
    return <ConfirmationMessage fullName={submittedName} />;
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-10"
      aria-label="Summit application form"
    >
      {/* ── Attendee Type ── */}
      <AttendeeTypeSelector
        value={attendeeType}
        onChange={(type) => {
          setValue("attendeeType", type, { shouldValidate: false });
          reset(
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            { attendeeType: type, turnstileToken: watch("turnstileToken") } as any,
            { keepDefaultValues: false }
          );
        }}
        disabled={isSubmitting}
      />

      {/* ── Personal Details (shared) ── */}
      <section aria-labelledby="personal-details-heading">
        <h2
          id="personal-details-heading"
          className="mb-6 border-b border-[var(--color-border)] pb-3 font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-gold)]"
        >
          Personal Details
        </h2>

        {/* LocalFields renders the shared base fields for both attendee types */}
        <LocalFields
          register={register as Parameters<typeof LocalFields>[0]["register"]}
          errors={errors as Parameters<typeof LocalFields>[0]["errors"]}
          disabled={isSubmitting}
        />
      </section>

      {/* ── Traveler Fields ── */}
      {attendeeType === "traveler" && (
        <section aria-labelledby="travel-details-heading">
          <h2
            id="travel-details-heading"
            className="mb-6 border-b border-[var(--color-border)] pb-3 font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-gold)]"
          >
            Travel Details
          </h2>
          <TravelerFields
            register={register as Parameters<typeof TravelerFields>[0]["register"]}
            errors={errors as Parameters<typeof TravelerFields>[0]["errors"]}
            setValue={setValue as Parameters<typeof TravelerFields>[0]["setValue"]}
            disabled={isSubmitting}
          />
        </section>
      )}

      {/* ── Turnstile CAPTCHA ── */}
      <div>
        <p className="mb-3 font-[family-name:var(--font-body)] text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-silver)]">
          Confirm you&rsquo;re not a robot
        </p>
        <Turnstile
          siteKey={TURNSTILE_SITE_KEY}
          onSuccess={(token) => {
            setValue("turnstileToken", token, { shouldValidate: true });
            setTurnstileReady(true);
          }}
          onExpire={() => {
            setValue("turnstileToken", "", { shouldValidate: false });
            setTurnstileReady(false);
          }}
          onError={() => {
            setValue("turnstileToken", "", { shouldValidate: false });
            setTurnstileReady(false);
          }}
          options={{ theme: "light", size: "normal" }}
        />
        {errors.turnstileToken && (
          <p
            className="mt-2 font-[family-name:var(--font-body)] text-xs text-red-600"
            role="alert"
          >
            {errors.turnstileToken.message}
          </p>
        )}
      </div>

      {/* ── Server Error ── */}
      {serverError && (
        <div
          role="alert"
          className="border border-red-200 bg-red-50 px-5 py-4 font-[family-name:var(--font-body)] text-sm text-red-700"
        >
          {serverError}
        </div>
      )}

      {/* ── Submit ── */}
      <div className="pt-2">
        <Button
          type="submit"
          size="lg"
          fullWidth
          loading={isSubmitting}
          disabled={isSubmitting || !turnstileReady}
        >
          {isSubmitting ? "Submitting…" : "Submit Application"}
        </Button>
        <p className="mt-3 text-center font-[family-name:var(--font-body)] text-xs text-[var(--color-silver)]">
          By submitting, you agree that we may contact you about your
          application.
        </p>
      </div>
    </form>
  );
}
