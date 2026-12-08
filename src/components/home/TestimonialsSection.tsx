"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SectionLabel } from "@/components/editorial/EditorialPrimitives";
import { JapaneseText } from "@/components/editorial/JapaneseText";
import { PaperTexture } from "@/components/editorial/PaperTexture";
import { AcademyPhotoPlaceholder } from "@/components/editorial/AcademyPhotoPlaceholder";
import { TESTIMONIALS } from "@/data/testimonials";
import { cn } from "@/lib/utils";

export function TestimonialsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <PaperTexture variant="paper" className="border-b border-border-warm">
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <ScrollReveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-2">
              <SectionLabel>Alumni Voices</SectionLabel>
              <span className="text-crimson/50">·</span>
              <JapaneseText
                jp="卒業生の声"
                en="Voices of our graduates"
                className="text-xs text-crimson"
              />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-ink">
              Alumni & Reviews.
            </h2>
            <p className="text-base sm:text-lg text-ink/75">
              Hear from our alumni and learners across JLPT N5–N1 and customized
              cohorts.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() => emblaApi?.scrollPrev()}
              className="rounded-full border border-border-warm bg-soft-white p-2.5 text-ink transition-colors hover:border-crimson hover:text-crimson"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => emblaApi?.scrollNext()}
              className="rounded-full border border-border-warm bg-soft-white p-2.5 text-ink transition-colors hover:border-crimson hover:text-crimson"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </ScrollReveal>

        {/* Embla Carousel */}
        <div className="mt-10 overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="min-w-0 flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_48%]"
              >
                <article className="flex h-full flex-col justify-between rounded-sm border border-border-warm bg-soft-white p-6 sm:p-8 shadow-sm">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <Quote className="h-6 w-6 text-crimson/55" />
                      <span className="rounded-sm bg-paper px-2.5 py-1 font-label text-[10px] font-semibold uppercase tracking-[0.14em] text-crimson">
                        {item.level}
                      </span>
                    </div>

                    <p className="mt-5 font-serif text-xl sm:text-2xl leading-relaxed text-ink">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-4 border-t border-border-warm pt-5">
                    <div className="w-16 shrink-0">
                      <AcademyPhotoPlaceholder
                        title={item.studentName}
                        requiredAsset={item.photoNote}
                        aspectClass="aspect-square"
                        badge="Photo"
                        className="p-1.5"
                      />
                    </div>
                    <div>
                      <p className="font-medium text-ink">{item.studentName}</p>
                      <p className="text-xs text-ink/60">{item.courseContext}</p>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots + Link */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Go to story ${idx + 1}`}
                onClick={() => emblaApi?.scrollTo(idx)}
                className={cn(
                  "h-2 rounded-full transition-all",
                  selectedIndex === idx
                    ? "w-7 bg-crimson"
                    : "w-2 bg-border-warm hover:bg-rose"
                )}
              />
            ))}
          </div>

          <Link
            href="/alumni-reviews"
            className="inline-flex items-center gap-2 text-sm font-medium text-crimson hover:underline underline-offset-4"
          >
            View All Alumni & Reviews
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </PaperTexture>
  );
}
