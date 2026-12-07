import type { Metadata } from "next";
import { PageHeader } from "@/components/editorial/PageHeader";
import { PaperTexture } from "@/components/editorial/PaperTexture";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for Supriya's Japanese Academy.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        label="Legal"
        title="Terms & Conditions"
        description={`General website and course enquiry terms for ${SITE_CONFIG.name}.`}
      />
      <PaperTexture variant="ivory">
        <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base leading-relaxed text-ink/80">
          <p>
            Course outlines, batch schedules, and learning formats displayed on
            this website are informational and subject to confirmation by{" "}
            {SITE_CONFIG.name} at the time of admission.
          </p>
          <p>
            All educational materials, articles, and editorial content published
            on this website are intended for personal informational use.
          </p>
          <p>
            For official batch enrollment terms, please contact{" "}
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="text-crimson underline"
            >
              {SITE_CONFIG.contact.email}
            </a>{" "}
            or call {SITE_CONFIG.contact.phone}.
          </p>
        </section>
      </PaperTexture>
    </>
  );
}
