import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  EditorialDivider,
  JapaneseStamp,
  SectionLabel,
} from "@/components/editorial/EditorialPrimitives";
import { SakuraDecoration } from "@/components/editorial/SakuraDecoration";
import { PaperTexture } from "@/components/editorial/PaperTexture";
import { FOUNDER_DATA } from "@/data/founder";
import { IMAGES } from "@/data/images";

export function FounderHero() {
  return (
    <PaperTexture
      variant="inkwash"
      className="relative overflow-hidden border-b border-border-warm"
    >
      <SakuraDecoration position="top-right" className="opacity-55" />

      <section
        aria-labelledby="founder-hero-title"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Portrait Column */}
          <div className="lg:col-span-5">
            <div className="rounded-sm border border-border-warm bg-soft-white p-3 shadow-md">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm">
                <Image
                  src={IMAGES.founder.editorialPortrait.src}
                  alt={IMAGES.founder.editorialPortrait.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-1">
                <span className="font-label text-[10px] uppercase tracking-[0.14em] text-ink/65">
                  Est. 2014 · Kalyan &amp; Online
                </span>
                <JapaneseStamp text="SJA" size="sm" />
              </div>
            </div>
          </div>

          {/* Editorial Intro Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <SectionLabel>The Story Behind SJA</SectionLabel>
              <p className="font-serif text-2xl italic text-crimson">
                {FOUNDER_DATA.greeting}
              </p>
              <h1
                id="founder-hero-title"
                className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-ink"
              >
                {FOUNDER_DATA.heroTitle}
              </h1>
              <p className="font-serif text-xl sm:text-2xl text-ink/85">
                {FOUNDER_DATA.heroSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {FOUNDER_DATA.descriptors.map((descriptor) => (
                <span
                  key={descriptor}
                  className="rounded-sm border border-sakura bg-blush/50 px-3 py-1 font-label text-[11px] font-medium tracking-wide text-crimson"
                >
                  {descriptor}
                </span>
              ))}
            </div>

            <EditorialDivider accent className="max-w-sm" />

            <p className="text-base sm:text-lg leading-relaxed text-ink/80">
              {FOUNDER_DATA.heroIntro}
            </p>

            <p className="rounded-sm border border-border-warm bg-soft-white/85 px-4 py-3 text-sm font-medium text-ink/85">
              <span className="text-crimson font-semibold">Freelance Availability:</span>{" "}
              {FOUNDER_DATA.freelanceNote.replace("Open to Freelancing: ", "")}
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/admissions"
                className="inline-flex items-center gap-2 rounded-sm bg-crimson px-6 py-3 text-sm font-medium text-soft-white transition-colors hover:bg-crimson/90"
              >
                Enquire Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 rounded-sm border border-ink/25 bg-soft-white px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-crimson hover:text-crimson"
              >
                Explore Courses
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PaperTexture>
  );
}
