"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Star } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SectionLabel } from "@/components/editorial/EditorialPrimitives";
import { JapaneseText } from "@/components/editorial/JapaneseText";
import { PaperTexture } from "@/components/editorial/PaperTexture";
import { ReviewCard } from "@/components/reviews/ReviewCard";
import { ReviewCarousel } from "@/components/reviews/ReviewCarousel";
import { GOOGLE_LISTING_META, GOOGLE_REVIEWS } from "@/data/google-reviews";

interface ReviewsSectionProps {
  mode?: "homepage" | "archive";
}

const INITIAL_ARCHIVE_COUNT = 6;
const LOAD_MORE_STEP = 6;

export function ReviewsSection({ mode = "homepage" }: ReviewsSectionProps) {
  // Written reviews only for carousel (complete + short + truncated excerpts)
  const writtenReviews = GOOGLE_REVIEWS.filter(
    (review) => review.contentType !== "rating-only" && review.reviewText
  );

  // Featured carousel prefers complete written reviews first, followed by short/excerpts
  const carouselReviews = [
    ...writtenReviews.filter((r) => r.contentType === "complete"),
    ...writtenReviews.filter((r) => r.contentType !== "complete"),
  ].slice(0, 9);

  // Rating-only / category-feedback records (9 entries)
  const ratingOnlyReviews = GOOGLE_REVIEWS.filter(
    (review) => review.contentType === "rating-only"
  );

  const [visibleWrittenCount, setVisibleWrittenCount] = useState(
    INITIAL_ARCHIVE_COUNT
  );

  const displayedWrittenReviews = writtenReviews.slice(0, visibleWrittenCount);
  const hasMoreWritten = visibleWrittenCount < writtenReviews.length;

  return (
    <PaperTexture variant="paper" className="border-b border-border-warm">
      <section
        aria-labelledby="google-reviews-heading"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24 space-y-12"
      >
        {/* Header */}
        <ScrollReveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-2">
              <SectionLabel>Google Reviews</SectionLabel>
              <span className="text-crimson/50">·</span>
              <JapaneseText
                jp="受講生の声"
                en="Words from our learners"
                className="text-xs text-crimson"
              />
            </div>
            <h2
              id="google-reviews-heading"
              className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-ink"
            >
              Words from Our Learners
            </h2>
            <p className="text-base sm:text-lg text-ink/75">
              Experiences, encouragement and reflections shared by the SJA
              learning community.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={GOOGLE_LISTING_META.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-crimson bg-soft-white px-5 py-2.5 text-sm font-medium text-crimson transition-colors hover:bg-crimson hover:text-soft-white"
            >
              View all Google reviews
              <ExternalLink className="h-4 w-4" />
            </a>
            {mode === "homepage" && (
              <Link
                href="/alumni-reviews"
                className="inline-flex items-center gap-2 rounded-sm bg-crimson px-5 py-2.5 text-sm font-medium text-soft-white transition-colors hover:bg-crimson/90"
              >
                Explore Reviews Archive
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </ScrollReveal>

        {/* Featured Written Review Carousel */}
        <ReviewCarousel reviews={carouselReviews} />

        {/* Archive View: Full Written Grid with Load More + Rating-Only Section */}
        {mode === "archive" && (
          <div className="space-y-14 pt-6 border-t border-border-warm">
            <div className="space-y-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <SectionLabel>Written Reviews</SectionLabel>
                  <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-ink">
                    All Written Reviews in Supplied Extract (
                    {writtenReviews.length})
                  </h3>
                </div>
                <p className="text-xs text-ink/60">
                  Showing {displayedWrittenReviews.length} of{" "}
                  {writtenReviews.length} written entries
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {displayedWrittenReviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>

              {hasMoreWritten && (
                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleWrittenCount((prev) =>
                        Math.min(prev + LOAD_MORE_STEP, writtenReviews.length)
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-sm border border-crimson bg-soft-white px-6 py-3 text-sm font-medium text-crimson transition-colors hover:bg-crimson hover:text-soft-white"
                  >
                    Load More Reviews (
                    {writtenReviews.length - displayedWrittenReviews.length}{" "}
                    remaining)
                  </button>
                </div>
              )}
            </div>

            {/* Rating-only / Category-feedback entries */}
            <div className="space-y-5 border-t border-border-warm pt-10">
              <div className="max-w-2xl space-y-1.5">
                <SectionLabel>Ratings &amp; Category Feedback</SectionLabel>
                <h3 className="font-serif text-2xl font-medium text-ink">
                  Star Ratings Without Written Comments (
                  {ratingOnlyReviews.length})
                </h3>
                <p className="text-sm text-ink/70">
                  These Google entries include 5-star ratings and category
                  feedback without a written comment.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {ratingOnlyReviews.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-2.5 rounded-sm border border-border-warm bg-soft-white p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-medium text-ink">
                          {item.reviewerName}
                        </p>
                        <p className="text-xs text-ink/60">{item.dateLabel}</p>
                      </div>
                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`${item.rating} out of 5 stars`}
                      >
                        {Array.from({ length: item.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="h-3.5 w-3.5 fill-crimson text-crimson"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    </div>

                    {item.categoryFeedback && item.categoryFeedback.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {item.categoryFeedback.map((cat) => (
                          <span
                            key={cat}
                            className="rounded-sm bg-paper px-2 py-0.5 font-label text-[10px] text-ink/75"
                          >
                            {cat}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-start justify-between gap-4 border-t border-border-warm pt-6 sm:flex-row sm:items-center">
              <p className="text-xs text-ink/60">
                {GOOGLE_LISTING_META.extractNote}
              </p>
              <a
                href={GOOGLE_LISTING_META.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-crimson hover:underline underline-offset-4"
              >
                Read all reviews on Google Maps
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </section>
    </PaperTexture>
  );
}
