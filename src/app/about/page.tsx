import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Globe, HeartHandshake } from "lucide-react";
import { PageHeader } from "@/components/editorial/PageHeader";
import { PaperTexture } from "@/components/editorial/PaperTexture";
import { SectionLabel } from "@/components/editorial/EditorialPrimitives";
import { IMAGES } from "@/data/images";
import { SJA_IMAGES } from "@/data/sja-image-map";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "About the Academy",
  description:
    "Established in 2014, Supriya's Japanese Academy offers structured JLPT N5–N1 and customized Japanese language education online and offline.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="About the Academy"
        japaneseLabel="アカデミーについて"
        japaneseMeaning="About the academy"
        title="A Sanctuary for Japanese Learning Since 2014."
        description={SITE_CONFIG.founder.intro}
      />

      {/* Vision & Main Classroom Photo */}
      <PaperTexture variant="ivory" className="border-b border-border-warm">
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <SectionLabel>Our Vision & Philosophy</SectionLabel>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink">
                More Than Exam Preparation
              </h2>
              <p className="text-base leading-relaxed text-ink/80">
                {SITE_CONFIG.founder.philosophy}
              </p>
              <p className="text-base leading-relaxed text-ink/80">
                Whether you are learning for higher education in Japan, career
                advancement, cultural appreciation, or personal curiosity, our
                courses combine structured JLPT readiness with real-world
                communication.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-sm border border-border-warm bg-soft-white p-2.5 shadow-md">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm">
                  <Image
                    src={IMAGES.academy.classroomScene.src}
                    alt={IMAGES.academy.classroomScene.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Classroom & Teaching Environment Gallery */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SJA_IMAGES.about.classroomGallery.map((photo) => (
              <figure
                key={photo.src}
                className="overflow-hidden rounded-sm border border-border-warm bg-soft-white p-3 shadow-sm"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-paper">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                {photo.caption && (
                  <figcaption className="mt-2.5 text-xs font-medium text-ink/75">
                    {photo.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>
      </PaperTexture>

      {/* Timeline (Confirmed 2014 milestone + present + Historical Archive) */}
      <PaperTexture variant="paper" className="border-b border-border-warm">
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <SectionLabel>Academy Journey</SectionLabel>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-ink">
                Rooted in Consistency
              </h2>

              <div className="mt-10 space-y-8 border-l-2 border-crimson/35 pl-6 sm:pl-8">
                <div className="relative">
                  <span className="absolute -left-[33px] sm:-left-[41px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-crimson bg-washi" />
                  <p className="font-label text-xs font-semibold uppercase tracking-[0.14em] text-crimson">
                    2014 · Foundation
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-medium text-ink">
                    Supriya&apos;s Japanese Academy Established
                  </h3>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-ink/75">
                    Founded by {SITE_CONFIG.founder.name} with the vision of making
                    structured, engaging Japanese language education accessible to
                    learners.
                  </p>
                </div>

                <div className="relative">
                  <span className="absolute -left-[33px] sm:-left-[41px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-crimson bg-washi" />
                  <p className="font-label text-xs font-semibold uppercase tracking-[0.14em] text-crimson">
                    Today · Online & Offline
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-medium text-ink">
                    JLPT N5–N1 & Customized Learning
                  </h3>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-ink/75">
                    Continuing to mentor learners across beginner to advanced
                    levels with both online live cohorts and offline classroom
                    sessions.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {SJA_IMAGES.about.historicalArchive.map((photo) => (
                <figure
                  key={photo.src}
                  className="overflow-hidden rounded-sm border border-border-warm bg-soft-white p-2.5 shadow-sm"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-paper">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 1024px) 45vw, 240px"
                      className="object-cover object-top"
                    />
                  </div>
                  {photo.caption && (
                    <figcaption className="mt-2 text-[11px] text-ink/70">
                      {photo.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </div>
        </section>
      </PaperTexture>

      {/* Three Pillars */}
      <PaperTexture variant="ivory">
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-sm border border-border-warm bg-soft-white p-6">
              <BookOpen className="h-5 w-5 text-crimson" />
              <h3 className="mt-4 font-serif text-2xl font-medium text-ink">
                Structured Progression
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                Step-by-step mastery of scripts, grammar, Kanji, listening, and
                speaking from N5 through N1.
              </p>
            </div>
            <div className="rounded-sm border border-border-warm bg-soft-white p-6">
              <Globe className="h-5 w-5 text-crimson" />
              <h3 className="mt-4 font-serif text-2xl font-medium text-ink">
                Online & Offline Flexibility
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                Learn interactively from anywhere via live online sessions or
                join offline classroom batches.
              </p>
            </div>
            <div className="rounded-sm border border-border-warm bg-soft-white p-6">
              <HeartHandshake className="h-5 w-5 text-crimson" />
              <h3 className="mt-4 font-serif text-2xl font-medium text-ink">
                Personal Mentorship
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                Direct guidance from {SITE_CONFIG.founder.name} in an
                encouraging, attentive environment.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-sm bg-crimson px-6 py-3 text-sm font-medium text-soft-white hover:bg-crimson/90"
            >
              Explore Our Courses
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/founder"
              className="inline-flex items-center gap-2 rounded-sm border border-ink/25 bg-soft-white px-6 py-3 text-sm font-medium text-ink hover:border-crimson hover:text-crimson"
            >
              Read Founder&apos;s Profile
            </Link>
          </div>
        </section>
      </PaperTexture>
    </>
  );
}
