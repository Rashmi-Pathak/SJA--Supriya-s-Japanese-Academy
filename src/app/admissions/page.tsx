import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { PageHeader } from "@/components/editorial/PageHeader";
import { PaperTexture } from "@/components/editorial/PaperTexture";
import { TrialEnquiryForm } from "@/components/forms/TrialEnquiryForm";
import { COURSES } from "@/data/courses";
import { getWhatsAppUrl, SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Admissions & Trial Classes",
  description:
    "Enquire about upcoming JLPT N5–N1 batches, online and offline class options, and trial sessions at Supriya's Japanese Academy.",
  alternates: { canonical: "/admissions" },
};

export default function AdmissionsPage() {
  const { upcomingAdmissions } = SITE_CONFIG;

  return (
    <>
      <PageHeader
        label="Admissions & Trial Classes"
        japaneseLabel="入学案内・体験レッスン"
        japaneseMeaning="Admissions & trial lessons"
        title="Begin Your Japanese Journey."
        description="Explore our available levels, online and offline learning modes, and submit your enquiry for upcoming batches or a trial session."
      />

      <PaperTexture variant="ivory">
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-sm border border-rose/40 bg-blush/35 p-6 space-y-4">
                <p className="font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-crimson">
                  {upcomingAdmissions.badge}
                </p>
                <h2 className="font-serif text-3xl font-medium text-ink">
                  {upcomingAdmissions.courseTitle}
                </h2>
                <p className="text-xs text-ink/70">
                  {upcomingAdmissions.subtitle}
                </p>
                <dl className="space-y-2.5 border-t border-rose/30 pt-4 text-sm">
                  {upcomingAdmissions.details.map((d) => (
                    <div key={d.label} className="flex justify-between gap-4">
                      <dt className="text-ink/65">{d.label}</dt>
                      <dd className="font-medium text-ink">{d.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-sm border border-border-warm bg-soft-white p-6 space-y-4">
                <h3 className="font-serif text-2xl font-medium text-ink">
                  Available Courses
                </h3>
                <ul className="space-y-2.5 text-sm">
                  {COURSES.map((course) => (
                    <li
                      key={course.slug}
                      className="flex items-center justify-between border-b border-border-warm/60 pb-2 last:border-b-0 last:pb-0"
                    >
                      <span className="flex items-center gap-2 text-ink">
                        <CheckCircle2 className="h-3.5 w-3.5 text-crimson" />
                        {course.title}
                      </span>
                      <Link
                        href={`/courses/${course.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-crimson hover:underline"
                      >
                        Details <ArrowRight className="h-3 w-3" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-crimson bg-soft-white px-5 py-3 text-sm font-medium text-crimson hover:bg-crimson hover:text-soft-white transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Enquire Immediately via WhatsApp
              </a>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              <TrialEnquiryForm />
            </div>
          </div>
        </section>
      </PaperTexture>
    </>
  );
}
