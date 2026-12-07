import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import {
  JapaneseStamp,
  SectionLabel,
} from "@/components/editorial/EditorialPrimitives";
import { SakuraDecoration } from "@/components/editorial/SakuraDecoration";
import { PaperTexture } from "@/components/editorial/PaperTexture";

export function FinalCtaSection() {
  return (
    <PaperTexture variant="blush" className="relative overflow-hidden">
      <SakuraDecoration position="top-right" className="opacity-75" />

      <section className="mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-28">
        <ScrollReveal className="flex flex-col items-center space-y-6">
          <JapaneseStamp text="一歩" size="md" variant="solid" />
          <SectionLabel>Supriya&apos;s Japanese Academy</SectionLabel>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-ink">
            A New Language.
            <br />
            <span className="italic text-crimson">A New Perspective.</span>
          </h2>
          <p className="max-w-xl text-base sm:text-lg leading-relaxed text-ink/80">
            Begin your Japanese learning journey with Supriya&apos;s Japanese
            Academy—structured JLPT guidance, cultural depth, and warm
            mentorship since 2014.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/courses"
              className="group inline-flex items-center gap-2 rounded-sm bg-crimson px-7 py-3.5 text-sm font-medium text-soft-white shadow-sm transition-all hover:bg-crimson/90 hover:shadow-md"
            >
              Explore Courses
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 rounded-sm border border-ink/25 bg-soft-white/90 px-7 py-3.5 text-sm font-medium text-ink transition-all hover:border-crimson hover:text-crimson"
            >
              Enquire Now
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </PaperTexture>
  );
}
