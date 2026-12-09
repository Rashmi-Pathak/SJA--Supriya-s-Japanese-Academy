import type { Metadata } from "next";
import { PageHeader } from "@/components/editorial/PageHeader";
import { AlumniSection } from "@/components/alumni/AlumniSection";
import { ReviewsSection } from "@/components/reviews/ReviewsSection";

export const metadata: Metadata = {
  title: "Alumni & Google Reviews",
  description:
    "Discover global career journeys of SJA alumni and read authentic Google reviews from Supriya's Japanese Academy learners.",
  alternates: { canonical: "/alumni-reviews" },
};

export default function AlumniReviewsPage() {
  return (
    <>
      <PageHeader
        label="Alumni & Reviews"
        japaneseLabel="卒業生の声"
        japaneseMeaning="Voices of our graduates & learners"
        title="Our Alumni & Learner Reviews."
        description="Global career paths pursued by SJA alumni alongside authentic reflections shared by our learning community on Google."
      />

      <AlumniSection showFullPageLink={true} />
      <ReviewsSection mode="archive" />
    </>
  );
}
