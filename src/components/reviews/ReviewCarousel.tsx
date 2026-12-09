"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { GoogleReviewRecord } from "@/data/google-reviews";
import { ReviewCard } from "@/components/reviews/ReviewCard";
import { cn } from "@/lib/utils";

interface ReviewCarouselProps {
  reviews: GoogleReviewRecord[];
}

export function ReviewCarousel({ reviews }: ReviewCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [snapCount, setSnapCount] = useState(reviews.length);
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
    }, 3200);

    return () => window.clearInterval(timer);
  }, [emblaApi, isPaused]);

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="min-w-0 flex-[0_0_100%] md:flex-[0_0_calc(50%-12px)] lg:flex-[0_0_calc(33.333%-16px)]"
            >
              <ReviewCard review={review} />
            </div>
          ))}
        </div>
      </div>

      {/* Accessible Controls */}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Google review slides"
        >
          {Array.from({ length: snapCount }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={selectedIndex === idx}
              aria-label={`Go to review slide ${idx + 1}`}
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
            aria-label="Previous Google review"
            onClick={() => emblaApi?.scrollPrev()}
            className="rounded-full border border-border-warm bg-soft-white p-2.5 text-ink transition-colors hover:border-crimson hover:text-crimson focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next Google review"
            onClick={() => emblaApi?.scrollNext()}
            className="rounded-full border border-border-warm bg-soft-white p-2.5 text-ink transition-colors hover:border-crimson hover:text-crimson focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
