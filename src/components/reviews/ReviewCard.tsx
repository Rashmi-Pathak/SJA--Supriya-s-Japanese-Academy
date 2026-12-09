import { ExternalLink, Quote, Star } from "lucide-react";
import type { GoogleReviewRecord } from "@/data/google-reviews";
import { cn } from "@/lib/utils";

interface ReviewCardProps {
  review: GoogleReviewRecord;
  className?: string;
}

export function ReviewCard({ review, className }: ReviewCardProps) {
  return (
    <article
      className={cn(
        "flex h-full flex-col justify-between rounded-sm border border-border-warm bg-soft-white p-6 sm:p-7 shadow-sm transition-shadow duration-300 hover:shadow-md motion-reduce:transition-none",
        className
      )}
    >
      <div>
        {/* Top Row: Quote mark, Stars & Google badge */}
        <div className="flex items-start justify-between gap-3">
          <Quote
            className="h-6 w-6 shrink-0 text-crimson/40"
            aria-hidden="true"
          />
          <div className="flex flex-col items-end gap-1">
            <div
              className="flex items-center gap-0.5"
              aria-label={`${review.rating} out of 5 stars`}
            >
              {Array.from({ length: review.rating }).map((_, idx) => (
                <Star
                  key={idx}
                  className="h-3.5 w-3.5 fill-crimson text-crimson"
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="font-label text-[10px] font-medium uppercase tracking-[0.12em] text-ink/55">
              {review.source} Review
            </span>
          </div>
        </div>

        {/* Review Text */}
        {review.reviewText && (
          <p className="mt-4 font-serif text-lg sm:text-xl leading-relaxed text-ink">
            &ldquo;{review.reviewText}&rdquo;
          </p>
        )}

        {/* Excerpt Badge & Read on Google */}
        {review.isExcerpt && (
          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <span className="rounded-sm border border-sakura bg-blush/45 px-2 py-0.5 font-label text-[10px] font-semibold uppercase tracking-wider text-crimson">
              Excerpt
            </span>
            <a
              href={review.sourceListingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-crimson hover:underline underline-offset-4"
            >
              Read on Google
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        )}

        {/* Optional Category Feedback */}
        {review.categoryFeedback && review.categoryFeedback.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {review.categoryFeedback.map((cat) => (
              <span
                key={cat}
                className="rounded-sm bg-paper px-2 py-0.5 font-label text-[10px] text-ink/70"
              >
                {cat}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Reviewer Attribution */}
      <div className="mt-6 flex items-center justify-between gap-3 border-t border-border-warm pt-4">
        <div>
          <p className="text-sm font-medium text-ink">{review.reviewerName}</p>
          <p className="text-xs text-ink/60">{review.dateLabel}</p>
        </div>
        <a
          href={review.sourceListingUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${review.reviewerName}'s review on Google`}
          className="text-xs font-medium text-ink/55 transition-colors hover:text-crimson"
        >
          Google Maps
        </a>
      </div>
    </article>
  );
}
