"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import {
  EditorialDivider,
  SectionLabel,
} from "@/components/editorial/EditorialPrimitives";
import { JapaneseText } from "@/components/editorial/JapaneseText";
import { PaperTexture } from "@/components/editorial/PaperTexture";
import { AlumniCard } from "@/components/alumni/AlumniCard";
import { ALUMNI_PROFILES, ALUMNI_SECTION_COPY } from "@/data/alumni";
import { cn } from "@/lib/utils";

interface AlumniSectionProps {
  showFullPageLink?: boolean;
}

export function AlumniSection({ showFullPageLink = true }: AlumniSectionProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [snapCount, setSnapCount] = useState(ALUMNI_PROFILES.length);
  const [isPaused, setIsPaused] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setSnapCount(emblaApi.scrollSnapList().length);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  // Continuous auto-advance (pauses on hover/focus and respects reduced motion)
  useEffect(() => {
    if (!emblaApi || isPaused) return;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      emblaApi.scrollNext();
    }, 3400);

    return () => window.clearInterval(timer);
  }, [emblaApi, isPaused]);

  return (
    <PaperTexture variant="ivory" className="border-b border-border-warm">
      <section
        aria-labelledby="alumni-stories-heading"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      >
        <ScrollReveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-2">
              <SectionLabel>{ALUMNI_SECTION_COPY.eyebrow}</SectionLabel>
              <span className="text-crimson/50">·</span>
              <JapaneseText
                jp={ALUMNI_SECTION_COPY.japaneseLabel}
                en={ALUMNI_SECTION_COPY.japaneseMeaning}
                className="text-xs text-crimson"
              />
            </div>
            <h2
              id="alumni-stories-heading"
              className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-ink"
            >
              {ALUMNI_SECTION_COPY.heading}
            </h2>
            <p className="font-serif text-xl italic text-crimson/90">
              {ALUMNI_SECTION_COPY.supportingLine}
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-ink/75">
              {ALUMNI_SECTION_COPY.intro}
            </p>
          </div>

          {showFullPageLink && (
            <div className="shrink-0">
              <Link
                href="/alumni"
                className="group inline-flex items-center gap-2 rounded-sm border border-crimson bg-soft-white px-5 py-2.5 text-sm font-medium text-crimson transition-colors hover:bg-crimson hover:text-soft-white"
              >
                Explore All Alumni
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          )}
        </ScrollReveal>

        <EditorialDivider className="my-8 sm:my-10" />

        {/* Single-Row Uniform Carousel Across All Screen Sizes */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="-ml-6 flex">
              {ALUMNI_PROFILES.map((profile) => (
                <div
                  key={profile.id}
                  className="min-w-0 flex-[0_0_100%] pl-6 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
                >
                  <AlumniCard profile={profile} variant="standard" />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4">
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Alumni profile slides"
            >
              {Array.from({ length: snapCount }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={selectedIndex === idx}
                  aria-label={`View alumni slide ${idx + 1}`}
                  onClick={() => emblaApi?.scrollTo(idx)}
                  className={cn(
                    "h-2 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson",
                    selectedIndex === idx
                      ? "w-7 bg-crimson"
                      : "w-2 bg-border-warm hover:bg-rose"
                  )}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                aria-label="Previous alumni profile"
                onClick={() => emblaApi?.scrollPrev()}
                className="rounded-full border border-border-warm bg-soft-white p-2.5 text-ink transition-colors hover:border-crimson hover:text-crimson focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next alumni profile"
                onClick={() => emblaApi?.scrollNext()}
                className="rounded-full border border-border-warm bg-soft-white p-2.5 text-ink transition-colors hover:border-crimson hover:text-crimson focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer CTA & Note */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border-warm pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-ink/60">
            {ALUMNI_SECTION_COPY.disclaimer}
          </p>
          <Link
            href={ALUMNI_SECTION_COPY.ctaHref}
            className="inline-flex items-center gap-2 rounded-sm bg-crimson px-6 py-3 text-sm font-medium text-soft-white transition-colors hover:bg-crimson/90"
          >
            {ALUMNI_SECTION_COPY.ctaLabel}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </PaperTexture>
  );
}
