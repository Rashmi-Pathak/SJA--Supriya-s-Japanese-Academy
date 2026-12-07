import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SectionLabel } from "@/components/editorial/EditorialPrimitives";
import { PaperTexture } from "@/components/editorial/PaperTexture";
import { getWhatsAppUrl, SITE_CONFIG } from "@/data/site";

export function AdmissionsBannerSection() {
  const { upcomingAdmissions } = SITE_CONFIG;

  return (
    <PaperTexture variant="ivory" className="border-b border-border-warm">
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <ScrollReveal className="rounded-sm border border-border-warm bg-soft-white p-6 sm:p-10 lg:p-12 shadow-sm">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <SectionLabel>{upcomingAdmissions.badge}</SectionLabel>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-ink">
                Your Japanese Journey Starts Here.
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-ink/75">
                Take your first step towards learning Japanese. Explore our
                courses and enquire about upcoming batches and trial sessions.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2 rounded-sm bg-crimson px-6 py-3 text-sm font-medium text-soft-white transition-all hover:bg-crimson/90"
                >
                  Enquire Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-sm border border-ink/25 bg-washi px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-crimson hover:text-crimson"
                >
                  Book a Trial Class
                </Link>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-crimson hover:underline underline-offset-4"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Enquiry
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-sm border border-rose/35 bg-blush/35 p-6">
              <p className="font-serif text-2xl font-medium text-ink">
                {upcomingAdmissions.courseTitle}
              </p>
              <p className="mt-1 text-xs text-ink/65">
                {upcomingAdmissions.subtitle}
              </p>
              <dl className="mt-5 space-y-3 border-t border-rose/30 pt-4 text-sm">
                {upcomingAdmissions.details.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-4"
                  >
                    <dt className="text-ink/65">{item.label}</dt>
                    <dd className="font-medium text-ink text-right">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </PaperTexture>
  );
}
