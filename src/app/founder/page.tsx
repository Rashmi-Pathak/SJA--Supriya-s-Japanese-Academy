import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/editorial/PageHeader";
import { PaperTexture } from "@/components/editorial/PaperTexture";
import {
  JapaneseStamp,
  SectionLabel,
} from "@/components/editorial/EditorialPrimitives";
import { IMAGES } from "@/data/images";
import { SJA_IMAGES } from "@/data/sja-image-map";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Founder Profile — Supriya Gaikar",
  description:
    "Meet Supriya Gaikar, Founder & Japanese Language Educator at Supriya's Japanese Academy, established in 2014.",
  alternates: { canonical: "/founder" },
};

export default function FounderPage() {
  return (
    <>
      <PageHeader
        label="Profile of the Founder"
        title={`Meet ${SITE_CONFIG.founder.name}.`}
        description={SITE_CONFIG.founder.role}
      />

      <PaperTexture variant="ivory" className="border-b border-border-warm">
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
              <div className="rounded-sm border border-border-warm bg-soft-white p-3 shadow-md">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm">
                  <Image
                    src={IMAGES.founder.editorialPortrait.src}
                    alt={IMAGES.founder.editorialPortrait.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <div className="rounded-sm border border-border-warm bg-soft-white p-3 shadow-sm">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm">
                  <Image
                    src={IMAGES.founder.teachingClassroom.src}
                    alt={IMAGES.founder.teachingClassroom.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <SectionLabel>Founding Story · 2014</SectionLabel>
                  <JapaneseStamp text="SJA" size="sm" />
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink">
                  Building Confidence, One Word at a Time
                </h2>
                <p className="text-base sm:text-lg leading-relaxed text-ink/80">
                  {SITE_CONFIG.founder.intro}
                </p>
                <p className="text-base sm:text-lg leading-relaxed text-ink/80">
                  {SITE_CONFIG.founder.philosophy}
                </p>
              </div>

              <div className="rounded-sm border border-border-warm bg-paper/75 p-6 space-y-3">
                <h3 className="font-serif text-2xl font-medium text-ink">
                  Academy Highlights
                </h3>
                <ul className="space-y-2.5 text-sm sm:text-base text-ink/80">
                  {SITE_CONFIG.founder.confirmedHighlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <blockquote className="border-l-2 border-crimson pl-5 py-1 space-y-2">
                <p className="font-serif text-2xl italic leading-relaxed text-ink">
                  &ldquo;{SITE_CONFIG.founder.personalMessage}&rdquo;
                </p>
                <footer className="font-hand text-2xl text-crimson">
                  — {SITE_CONFIG.founder.name}
                </footer>
              </blockquote>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2 rounded-sm bg-crimson px-6 py-3 text-sm font-medium text-soft-white hover:bg-crimson/90"
                >
                  Book a Trial Class
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 rounded-sm border border-ink/25 bg-soft-white px-6 py-3 text-sm font-medium text-ink hover:border-crimson hover:text-crimson"
                >
                  Explore Courses
                </Link>
              </div>
            </div>
          </div>
        </section>
      </PaperTexture>

      {/* Historical Story & Credentials Archive */}
      <PaperTexture variant="paper">
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20 space-y-12">
          <div className="max-w-2xl space-y-2">
            <SectionLabel>Historical Archive & Documents</SectionLabel>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink">
              Moments & Credentials Through the Years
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

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 max-w-3xl">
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
