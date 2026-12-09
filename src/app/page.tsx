import { HeroSection } from "@/components/home/HeroSection";
import { EditorialIntroSection } from "@/components/home/EditorialIntroSection";
import { CourseLevelsSection } from "@/components/home/CourseLevelsSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { StatsSection } from "@/components/home/StatsSection";
import { FounderSection } from "@/components/home/FounderSection";
import { AlumniSection } from "@/components/alumni/AlumniSection";
import { AchievementsPreviewSection } from "@/components/home/AchievementsPreviewSection";
import { ReviewsSection } from "@/components/reviews/ReviewsSection";
import { EventsPreviewSection } from "@/components/home/EventsPreviewSection";
import { AdmissionsBannerSection } from "@/components/home/AdmissionsBannerSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <EditorialIntroSection />
      <CourseLevelsSection />
      <WhyChooseSection />
      <StatsSection />
      <FounderSection />
      <AlumniSection />
      <AchievementsPreviewSection />
      <ReviewsSection mode="homepage" />
      <EventsPreviewSection />
      <AdmissionsBannerSection />
      <FinalCtaSection />
    </>
  );
}
