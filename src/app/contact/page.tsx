import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone, Globe } from "lucide-react";
import { PageHeader } from "@/components/editorial/PageHeader";
import { PaperTexture } from "@/components/editorial/PaperTexture";
import { TrialEnquiryForm } from "@/components/forms/TrialEnquiryForm";
import { getWhatsAppUrl, SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Supriya's Japanese Academy for JLPT N5–N1 courses and batch enquiries via phone, email, or WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="Contact Us"
        japaneseLabel="お問い合わせ"
        japaneseMeaning="Contact / Enquiries"
        title="We Would Love to Hear From You."
        description="Reach out for batch schedules, course enquiries, or offline classroom location details."
      />

      <PaperTexture variant="ivory">
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-sm border border-border-warm bg-soft-white p-6 space-y-5">
                <h2 className="font-serif text-2xl font-medium text-ink">
                  Direct Contact Details
                </h2>

                <div className="space-y-4 text-sm text-ink/80">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                    <div>
                      <p className="font-medium text-ink">Phone</p>
                      <a
                        href={`tel:${SITE_CONFIG.contact.phone.replace(/-/g, "")}`}
                        className="hover:text-crimson"
                      >
                        {SITE_CONFIG.contact.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                    <div>
                      <p className="font-medium text-ink">Email</p>
                      <a
                        href={`mailto:${SITE_CONFIG.contact.email}`}
                        className="break-all hover:text-crimson"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Globe className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                    <div>
                      <p className="font-medium text-ink">Learning Formats</p>
                      <p>{SITE_CONFIG.contact.learningModes.join(" · ")}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                    <div className="space-y-1">
                      <p className="font-medium text-ink">Class Address</p>
                      <p className="font-medium text-ink/90">
                        Supriya’s Japanese Academy
                      </p>
                      <p className="leading-relaxed">
                        {SITE_CONFIG.contact.addressNote}
                      </p>
                      <a
                        href={SITE_CONFIG.contact.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 pt-0.5 text-xs font-medium text-crimson hover:underline underline-offset-4"
                      >
                        Get Directions on Google Maps →
                      </a>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <a
                    href={SITE_CONFIG.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-sm border border-border-warm bg-washi px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-crimson hover:text-crimson"
                  >
                    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                    Instagram
                  </a>
                  <a
                    href={SITE_CONFIG.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-sm border border-border-warm bg-washi px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-crimson hover:text-crimson"
                  >
                    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                    Facebook
                  </a>
                </div>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-crimson bg-blush/40 px-4 py-3 text-sm font-medium text-crimson transition-colors hover:bg-crimson hover:text-soft-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <TrialEnquiryForm />
            </div>
          </div>
        </section>
      </PaperTexture>
    </>
  );
}
