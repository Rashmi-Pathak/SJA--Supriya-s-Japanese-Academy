"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Loader2, MessageCircle, ExternalLink } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/contact";
import { getWhatsAppUrl } from "@/data/site";
import { cn } from "@/lib/utils";

export const COURSE_OPTIONS = [
  "JLPT N5 – Complete Beginner",
  "JLPT N4 – Elementary Japanese",
  "JLPT N3 – Intermediate Japanese",
  "JLPT N2 – Upper-Intermediate",
  "JLPT N1 – Advanced Mastery",
  "Customized Japanese Courses",
  "Not Sure Yet",
] as const;

const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone or WhatsApp number.")
    .max(20, "Phone number is too long."),
  courseInterestedIn: z.enum(COURSE_OPTIONS, {
    message: "Please select a course.",
  }),
  preferredMode: z.enum(["Online", "Offline", "Either"], {
    message: "Please select a preferred learning mode.",
  }),
  message: z.string().max(1000, "Message is too long.").optional(),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;

interface TrialEnquiryFormProps {
  defaultCourse?: EnquiryFormValues["courseInterestedIn"];
  className?: string;
}

export function buildEnquiryWhatsAppMessage(data: EnquiryFormValues): string {
  const additionalMessage =
    data.message && data.message.trim().length > 0
      ? data.message.trim()
      : "No additional message.";

  return [
    "🌸 NEW COURSE ENQUIRY",
    "Supriya's Japanese Academy",
    "Hello! I would like to enquire about joining your Japanese language classes.",
    "━━━━━━━━━━━━━━━━━━",
    "👤 STUDENT DETAILS",
    `Name: ${data.fullName.trim()}`,
    `Email: ${data.email.trim()}`,
    `Phone: ${data.phone.trim()}`,
    "━━━━━━━━━━━━━━━━━━",
    "📚 COURSE DETAILS",
    `Course Interested In: ${data.courseInterestedIn}`,
    `Preferred Learning Mode: ${data.preferredMode}`,
    "━━━━━━━━━━━━━━━━━━",
    "💬 ADDITIONAL MESSAGE",
    additionalMessage,
    "━━━━━━━━━━━━━━━━━━",
    "Thank you!",
    "I look forward to hearing from you.",
    "🌸 Supriya's Japanese Academy",
  ].join("\n");
}

export function TrialEnquiryForm({
  defaultCourse = "JLPT N5 – Complete Beginner",
  className,
}: TrialEnquiryFormProps) {
  const [isPreparing, setIsPreparing] = useState(false);
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      courseInterestedIn: defaultCourse,
      preferredMode: "Either",
    },
  });

  function onSubmit(data: EnquiryFormValues) {
    if (isPreparing) return;
    setIsPreparing(true);

    const whatsappMessage = buildEnquiryWhatsAppMessage(data);
    const whatsappURL = buildWhatsAppUrl(whatsappMessage);

    setGeneratedUrl(whatsappURL);

    setTimeout(() => {
      window.open(whatsappURL, "_blank", "noopener,noreferrer");
      setIsPreparing(false);
    }, 350);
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
          Course & Admissions Enquiry
        </p>
        <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-medium text-ink">
          Begin Your Japanese Journey
        </h3>
        <p className="mt-1.5 text-sm text-ink/70">
          Share your preferred level and learning mode. Our team will respond
          with upcoming batch details and schedule availability.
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
            {COURSE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.courseInterestedIn && (
            <p className="mt-1 text-xs text-crimson">
              {errors.courseInterestedIn.message}
            </p>
          )}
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
        {errors.preferredMode && (
          <p className="mt-1 text-xs text-crimson">
            {errors.preferredMode.message}
          </p>
        )}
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

      {/* Direct fallback link if popup was blocked */}
      {generatedUrl && !isPreparing && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-sm border border-border-warm bg-paper/70 p-3.5 text-xs text-ink/80">
          <span>
            WhatsApp opened with your pre-filled enquiry. Please press{" "}
            <strong>Send</strong> in WhatsApp to complete it.
          </span>
          <a
            href={generatedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-crimson underline underline-offset-2"
          >
            Open WhatsApp again
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={isPreparing}
          className="group inline-flex items-center justify-center gap-2 rounded-sm bg-crimson px-6 py-3 text-sm font-medium text-soft-white transition-all duration-300 hover:bg-[#8E1F2B] hover:shadow-md disabled:opacity-65"
        >
          {isPreparing ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Preparing Enquiry...
            </>
          ) : (
            <>
              Submit Enquiry
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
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

      {/* Required Explanatory Note */}
      <p className="mt-3.5 flex items-start gap-2 text-xs leading-relaxed text-ink/60">
        <MessageCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-crimson/80" />
        <span>
          Your enquiry will open in WhatsApp with your details pre-filled.
          Please press Send to complete your enquiry.
        </span>
      </p>
    </form>
  );
}
