import { HeroSection } from "@/components/home/HeroSection";
import { EditorialIntroSection } from "@/components/home/EditorialIntroSection";
import { CourseLevelsSection } from "@/components/home/CourseLevelsSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { StatsSection } from "@/components/home/StatsSection";
import { FounderSection } from "@/components/home/FounderSection";
import { AchievementsPreviewSection } from "@/components/home/AchievementsPreviewSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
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
      <AchievementsPreviewSection />
      <TestimonialsSection />
      <EventsPreviewSection />
      <AdmissionsBannerSection />
      <FinalCtaSection />
    </>
  );
}
