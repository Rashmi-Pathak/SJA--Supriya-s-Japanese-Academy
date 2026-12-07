"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { getWhatsAppUrl } from "@/data/site";
import { cn } from "@/lib/utils";

const enquirySchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email address."),
  phone: z
    .string()
    .min(7, "Please enter a valid phone or WhatsApp number.")
    .max(20, "Phone number is too long."),
  courseInterestedIn: z.enum([
    "JLPT N5",
    "JLPT N4",
    "JLPT N3",
    "JLPT N2",
    "JLPT N1",
    "Customized Course",
    "Not Sure Yet",
  ]),
  preferredMode: z.enum(["Online", "Offline", "Either"]),
  message: z.string().max(1000, "Message is too long.").optional(),
});

type EnquiryFormValues = z.infer<typeof enquirySchema>;

interface TrialEnquiryFormProps {
  defaultCourse?: EnquiryFormValues["courseInterestedIn"];
  className?: string;
}

export function TrialEnquiryForm({
  defaultCourse = "JLPT N5",
  className,
}: TrialEnquiryFormProps) {
  const [submitState, setSubmitState] = useState<{
    status: "idle" | "submitting" | "success" | "error";
    message?: string;
    deliveryMode?: "email" | "unconfigured";
  }>({ status: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      courseInterestedIn: defaultCourse,
      preferredMode: "Either",
    },
  });

  async function onSubmit(data: EnquiryFormValues) {
    setSubmitState({ status: "submitting" });
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = (await response.json()) as {
        ok: boolean;
        message?: string;
        deliveryMode?: "email" | "unconfigured";
      };

      if (!response.ok || !result.ok) {
        setSubmitState({
          status: "error",
          message:
            result.message ??
            "Unable to submit your enquiry right now. Please reach out on WhatsApp.",
        });
        return;
      }

      setSubmitState({
        status: "success",
        message: result.message,
        deliveryMode: result.deliveryMode,
      });
      reset();
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Network error while submitting. Please try again or message us directly on WhatsApp.",
      });
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={cn(
        "rounded-sm border border-border-warm bg-soft-white p-6 sm:p-8 shadow-sm",
        className
      )}
    >
      <div className="mb-6">
        <p className="font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-crimson">
          Trial Class & Admissions Enquiry
        </p>
        <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-medium text-ink">
          Begin Your Japanese Journey
        </h3>
        <p className="mt-1.5 text-sm text-ink/70">
          Share your preferred level and learning mode. Our team will respond
          with upcoming batch details and trial session availability.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Full Name */}
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-medium uppercase tracking-wider text-ink/80"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="Your full name"
            {...register("fullName")}
            className="mt-1.5 w-full rounded-sm border border-border-warm bg-washi/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/40 focus:border-crimson focus:bg-soft-white focus:outline-none"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-crimson">{errors.fullName.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-medium uppercase tracking-wider text-ink/80"
          >
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            {...register("email")}
            className="mt-1.5 w-full rounded-sm border border-border-warm bg-washi/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/40 focus:border-crimson focus:bg-soft-white focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-crimson">{errors.email.message}</p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-medium uppercase tracking-wider text-ink/80"
          >
            Phone / WhatsApp Number *
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="+91 98XXXXXXXX"
            {...register("phone")}
            className="mt-1.5 w-full rounded-sm border border-border-warm bg-washi/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/40 focus:border-crimson focus:bg-soft-white focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-crimson">{errors.phone.message}</p>
          )}
        </div>

        {/* Course Interested In */}
        <div>
          <label
            htmlFor="courseInterestedIn"
            className="block text-xs font-medium uppercase tracking-wider text-ink/80"
          >
            Course Interested In *
          </label>
          <select
            id="courseInterestedIn"
            {...register("courseInterestedIn")}
            className="mt-1.5 w-full rounded-sm border border-border-warm bg-washi/60 px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:bg-soft-white focus:outline-none"
          >
            <option value="JLPT N5">JLPT N5 (Complete Beginner)</option>
            <option value="JLPT N4">JLPT N4 (Elementary)</option>
            <option value="JLPT N3">JLPT N3 (Intermediate)</option>
            <option value="JLPT N2">JLPT N2 (Upper-Intermediate)</option>
            <option value="JLPT N1">JLPT N1 (Advanced Mastery)</option>
            <option value="Customized Course">Customized Course</option>
            <option value="Not Sure Yet">Not Sure Yet</option>
          </select>
        </div>
      </div>

      {/* Preferred Learning Mode */}
      <div className="mt-4">
        <span className="block text-xs font-medium uppercase tracking-wider text-ink/80">
          Preferred Learning Mode *
        </span>
        <div className="mt-2 grid grid-cols-3 gap-2.5">
          {(["Online", "Offline", "Either"] as const).map((mode) => (
            <label
              key={mode}
              className="flex cursor-pointer items-center justify-center gap-2 rounded-sm border border-border-warm bg-washi/50 px-3 py-2 text-xs font-medium text-ink transition-colors has-[:checked]:border-crimson has-[:checked]:bg-blush/50 has-[:checked]:text-crimson"
            >
              <input
                type="radio"
                value={mode}
                {...register("preferredMode")}
                className="sr-only"
              />
              {mode}
            </label>
          ))}
        </div>
      </div>

      {/* Message */}
      <div className="mt-4">
        <label
          htmlFor="message"
          className="block text-xs font-medium uppercase tracking-wider text-ink/80"
        >
          Message (Optional)
        </label>
        <textarea
          id="message"
          rows={3}
          placeholder="Tell us about your Japanese learning goals or preferred timings..."
          {...register("message")}
          className="mt-1.5 w-full rounded-sm border border-border-warm bg-washi/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/40 focus:border-crimson focus:bg-soft-white focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-crimson">{errors.message.message}</p>
        )}
      </div>

      {/* Feedback banners */}
      {submitState.status === "success" && (
        <div className="mt-5 flex items-start gap-2.5 rounded-sm border border-moss/40 bg-moss/10 p-3.5 text-xs text-ink">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-moss" />
          <div>
            <p className="font-medium">{submitState.message}</p>
            {submitState.deliveryMode === "unconfigured" && (
              <p className="mt-1 text-ink/75">
                You can also{" "}
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-crimson underline"
                >
                  message us directly on WhatsApp
                </a>{" "}
                for an immediate response.
              </p>
            )}
          </div>
        </div>
      )}

      {submitState.status === "error" && (
        <div className="mt-5 flex items-start gap-2.5 rounded-sm border border-crimson/40 bg-blush/60 p-3.5 text-xs text-crimson">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>{submitState.message}</p>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitState.status === "submitting"}
          className="inline-flex items-center justify-center gap-2 rounded-sm bg-crimson px-6 py-3 text-sm font-medium text-soft-white transition-all hover:bg-crimson/90 disabled:opacity-60"
        >
          {submitState.status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              Submit Enquiry
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="text-center text-xs font-medium text-ink/75 underline underline-offset-4 hover:text-crimson"
        >
          Prefer WhatsApp? Chat directly →
        </a>
      </div>
    </form>
  );
}
