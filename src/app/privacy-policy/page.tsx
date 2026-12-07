import type { Metadata } from "next";
import { PageHeader } from "@/components/editorial/PageHeader";
import { PaperTexture } from "@/components/editorial/PaperTexture";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Supriya's Japanese Academy.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        label="Legal"
        title="Privacy Policy"
        description={`How ${SITE_CONFIG.name} handles enquiry information and website communications.`}
      />
      <PaperTexture variant="ivory">
        <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base leading-relaxed text-ink/80">
          <p>
            {SITE_CONFIG.name} respects your privacy. Information submitted
            through our trial class or admissions enquiry forms—such as your
            name, email address, phone number, and preferred course—is used
            solely to respond to your enquiry and share relevant batch
            information.
          </p>
          <p>
            We do not sell or rent your personal contact details to third
            parties. Identifiable student photographs and testimonials are
            published only with explicit student permission.
          </p>
          <p>
            For any questions or requests regarding your information, please
            contact{" "}
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="text-crimson underline"
            >
              {SITE_CONFIG.contact.email}
            </a>
            .
          </p>
        </section>
      </PaperTexture>
    </>
  );
}
