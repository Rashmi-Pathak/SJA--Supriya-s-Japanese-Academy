import type { Metadata } from "next";
import Image from "next/image";
import { PaperTexture } from "@/components/editorial/PaperTexture";
import { SectionLabel } from "@/components/editorial/EditorialPrimitives";
import { FounderHero } from "@/components/founder/FounderHero";
import { FounderBiography } from "@/components/founder/FounderBiography";
import { FounderTimeline } from "@/components/founder/FounderTimeline";
import { SJA_IMAGES } from "@/data/sja-image-map";

export const metadata: Metadata = {
  title: "Founder Profile — Supriya Dhatrak",
  description:
    "Meet Supriya Dhatrak, Founder & Director of Supriya's Japanese Academy, Japanese Language Educator, Consular Services Specialist, and Visa Advisor.",
  alternates: { canonical: "/founder" },
};

export default function FounderPage() {
  return (
    <>
      <FounderHero />
      <FounderBiography />
      <FounderTimeline />

      {/* Historical Story & Credentials Archive */}
      <PaperTexture variant="paper">
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20 space-y-12">
          <div className="max-w-2xl space-y-2">
            <SectionLabel>Historical Archive &amp; Documents</SectionLabel>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink">
              Moments &amp; Credentials Through the Years
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SJA_IMAGES.founder.historicalPhotos.map((photo) => (
              <figure
                key={photo.src}
                className="overflow-hidden rounded-sm border border-border-warm bg-soft-white p-3 shadow-sm"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-paper">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top"
                  />
                </div>
                {photo.caption && (
                  <figcaption className="mt-2.5 text-xs text-ink/75">
                    {photo.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>

          <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2">
            {SJA_IMAGES.founder.certificateDocuments.map((doc) => (
              <figure
                key={doc.src}
                className="overflow-hidden rounded-sm border border-border-warm bg-soft-white p-3 shadow-sm"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-paper">
                  <Image
                    src={doc.src}
                    alt={doc.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 360px"
                    className="object-contain p-2"
                  />
                </div>
                {doc.caption && (
                  <figcaption className="mt-2.5 text-xs text-ink/75">
                    {doc.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>
      </PaperTexture>
    </>
  );
}
