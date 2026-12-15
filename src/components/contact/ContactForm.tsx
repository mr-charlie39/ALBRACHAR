"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, AlertCircle, Send } from "lucide-react";
import {
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/validations/contact";

const serviceOptions = [
  "Website & Web Application Development",
  "Mobile App Development",
  "AI Solutions & AI Agent Development",
  "Business Process Automation",
  "ERP & CRM Development",
  "UI/UX & Product Design",
  "Cloud Solutions & DevOps",
  "Search Engine Optimization (SEO)",
  "Digital Marketing & Social Media Management",
  "B2B Lead Generation & Sales Automation",
  "Branding & Graphic Design",
  "Video Editing & Motion Graphics",
];

const budgetOptions = [
  "Under $2,500",
  "$2,500 – $7,500",
  "$7,500 – $20,000",
  "$20,000+",
  "Not sure yet / Need scoping",
];

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") ?? "";
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      organization: "",
      serviceInterest: initialService,
      budgetRange: "",
      projectDetails: "",
      website: "",
    },
  });

  useEffect(() => {
    if (initialService) {
      setValue("serviceInterest", initialService);
    }
  }, [initialService, setValue]);

  const onSubmit = async (data: ContactFormValues) => {
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const json = await res.json().catch(() => null);
        setServerError(
          json?.error ?? "Unable to submit your inquiry. Please try again."
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setServerError(
        "Network error while submitting your inquiry. Please try again."
      );
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border-2 border-[#059669] bg-white p-8 text-center shadow-[5px_5px_0px_#059669] sm:p-10">
        <CheckCircle2 className="mx-auto h-12 w-12 text-[#059669]" />
        <h2 className="mt-4 font-heading text-2xl font-bold text-[var(--color-text)]">
          Inquiry Received
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--color-muted)]">
          Thank you for reaching out to ALBRACHAR.DEV. Our founding team will
          review your project details and respond via email.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-soft)] px-4 py-2 text-xs font-medium text-[var(--color-text)] hover:border-[var(--color-primary-bright)] cursor-pointer"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-6 rounded-2xl border-2 border-[#101827] bg-white p-6 shadow-[6px_6px_0px_#101827] sm:p-8"
    >
      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-lg border-2 border-red-600 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Honeypot Field */}
      <input
        type="text"
        tabIndex={-1}
        aria-hidden="true"
        autoComplete="off"
        className="sr-only"
        {...register("website")}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-sm font-medium text-[var(--color-text)]"
          >
            Full Name <span className="text-[var(--color-accent)]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            placeholder="Your full name"
            className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)]/60 focus:border-[var(--color-primary-bright)] focus:outline-none"
            {...register("name")}
          />
          {errors.name && (
            <p id="contact-name-error" className="mt-1.5 text-xs text-red-400">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-sm font-medium text-[var(--color-text)]"
          >
            Work Email <span className="text-[var(--color-accent)]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            placeholder="you@company.com"
            className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)]/60 focus:border-[var(--color-primary-bright)] focus:outline-none"
            {...register("email")}
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-1.5 text-xs text-red-400">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-org"
            className="mb-1.5 block text-sm font-medium text-[var(--color-text)]"
          >
            Organization / Company
          </label>
          <input
            id="contact-org"
            type="text"
            placeholder="Company or project name"
            className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)]/60 focus:border-[var(--color-primary-bright)] focus:outline-none"
            {...register("organization")}
          />
        </div>

        <div>
          <label
            htmlFor="contact-budget"
            className="mb-1.5 block text-sm font-medium text-[var(--color-text)]"
          >
            Estimated Budget
          </label>
          <select
            id="contact-budget"
            className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 text-sm text-[var(--color-text)] focus:border-[var(--color-primary-bright)] focus:outline-none"
            {...register("budgetRange")}
          >
            <option value="">Select a range (optional)</option>
            {budgetOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-service"
          className="mb-1.5 block text-sm font-medium text-[var(--color-text)]"
        >
          Service of Interest <span className="text-[var(--color-accent)]">*</span>
        </label>
        <select
          id="contact-service"
          aria-describedby={
            errors.serviceInterest ? "contact-service-error" : undefined
          }
          className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 text-sm text-[var(--color-text)] focus:border-[var(--color-primary-bright)] focus:outline-none"
          {...register("serviceInterest")}
        >
          <option value="">Choose a service capability...</option>
          {serviceOptions.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
        {errors.serviceInterest && (
          <p id="contact-service-error" className="mt-1.5 text-xs text-red-400">
            {errors.serviceInterest.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-details"
          className="mb-1.5 block text-sm font-medium text-[var(--color-text)]"
        >
          Project Details <span className="text-[var(--color-accent)]">*</span>
        </label>
        <textarea
          id="contact-details"
          rows={5}
          aria-describedby={
            errors.projectDetails ? "contact-details-error" : undefined
          }
          placeholder="Describe what you want to build, the operational problem you are solving, and your target timeline..."
          className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)]/60 focus:border-[var(--color-primary-bright)] focus:outline-none"
          {...register("projectDetails")}
        />
        {errors.projectDetails && (
          <p id="contact-details-error" className="mt-1.5 text-xs text-red-400">
            {errors.projectDetails.message}
          </p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-3 text-xs leading-relaxed text-[var(--color-muted)] cursor-pointer">
          <input
            type="checkbox"
            aria-describedby={
              errors.consentAccepted ? "contact-consent-error" : undefined
            }
            className="mt-0.5 h-4 w-4 rounded border-[var(--color-border)] bg-[var(--color-bg)] accent-[var(--color-primary)]"
            {...register("consentAccepted")}
          />
          <span>
            I agree to ALBRACHAR.DEV storing my inquiry details to respond to
            this request, in accordance with the{" "}
            <Link
              href="/privacy"
              className="text-[var(--color-primary-bright)] hover:underline"
            >
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link
              href="/terms"
              className="text-[var(--color-primary-bright)] hover:underline"
            >
              Terms of Service
            </Link>
            .
          </span>
        </label>
        {errors.consentAccepted && (
          <p id="contact-consent-error" className="mt-1.5 text-xs text-red-400">
            {errors.consentAccepted.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--color-primary)] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-bright)] disabled:opacity-60 cursor-pointer"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Submitting Inquiry...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>Submit Project Inquiry</span>
          </>
        )}
      </button>
    </form>
  );
}
