import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Compass,
  HeartHandshake,
  Laptop,
  MessageSquareText,
  Target,
} from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import {
  EditorialDivider,
  SectionLabel,
} from "@/components/editorial/EditorialPrimitives";
import { JapaneseText } from "@/components/editorial/JapaneseText";
import { PaperTexture } from "@/components/editorial/PaperTexture";
import { IMAGES } from "@/data/images";

export function WhyChooseSection() {
  return (
    <PaperTexture variant="ivory" className="border-b border-border-warm">
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <ScrollReveal className="max-w-2xl space-y-3">
          <SectionLabel>The SJA Difference</SectionLabel>
          <h2 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-ink">
            Why Choose Supriya&apos;s Japanese Academy?
          </h2>
          <p className="text-base sm:text-lg text-ink/75">
            An editorial, mentor-led approach where exam discipline meets genuine
            cultural warmth.
          </p>
        </ScrollReveal>

        {/* Asymmetrical 6-Block Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Block 1 (Large): Experienced Educator + Classroom Photo */}
          <ScrollReveal className="md:col-span-7 rounded-sm border border-border-warm bg-soft-white p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-5">
            <div className="overflow-hidden rounded-sm border border-border-warm bg-paper">
              <img
                src={IMAGES.academy.classroomScene.src}
                alt={IMAGES.academy.classroomScene.alt}
                className="aspect-[16/10] w-full object-cover object-center"
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-crimson">
                <BookOpen className="h-4 w-4" />
                <span className="font-label text-[10px] font-semibold uppercase tracking-[0.15em]">
                  Experienced Educator · Since 2014
                </span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
                Personal Guidance Throughout Your Learning Journey
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-ink/75">
                Every learner receives patient, structured mentorship from
                foundational script writing to advanced JLPT N1 mastery—never
                rushed, never left behind.
              </p>
            </div>
          </ScrollReveal>

          {/* Right Stack: Blocks 2 & 3 */}
          <div className="md:col-span-5 flex flex-col gap-5">
            {/* Block 2: Structured JLPT N5-N1 */}
            <ScrollReveal
              delay={0.08}
              className="flex-1 rounded-sm border border-border-warm bg-paper/75 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Compass className="h-5 w-5 text-crimson" />
                  <JapaneseText
                    jp="段階的学習"
                    en="Step-by-step learning"
                    className="text-xs text-ink/60"
                  />
                </div>
                <h3 className="mt-4 font-serif text-2xl font-medium text-ink">
                  Structured JLPT N5–N1 Learning
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">
                  A clear, progressive pathway from your first Hiragana strokes
                  to N1-level comprehension and expression.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-1.5 text-xs font-medium text-ink/70">
                <span className="rounded-sm bg-soft-white px-2.5 py-1 border border-border-warm">N5</span>
                <span>→</span>
                <span className="rounded-sm bg-soft-white px-2.5 py-1 border border-border-warm">N4</span>
                <span>→</span>
                <span className="rounded-sm bg-soft-white px-2.5 py-1 border border-border-warm">N3</span>
                <span>→</span>
                <span className="rounded-sm bg-soft-white px-2.5 py-1 border border-border-warm">N2</span>
                <span>→</span>
                <span className="rounded-sm bg-crimson/10 px-2.5 py-1 border border-crimson/30 text-crimson">N1</span>
              </div>
            </ScrollReveal>

            {/* Block 3: Practical Japanese Communication */}
            <ScrollReveal
              delay={0.14}
              className="flex-1 rounded-sm border border-border-warm bg-blush/45 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <MessageSquareText className="h-5 w-5 text-crimson" />
                  <JapaneseText
                    jp="実践会話"
                    en="Practical conversation"
                    className="text-xs text-ink/60"
                  />
                </div>
                <h3 className="mt-4 font-serif text-2xl font-medium text-ink">
                  Practical Japanese Communication
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">
                  Speak and listen with confidence in real-world contexts—not
                  just textbook memorization.
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Bottom Row: Blocks 4, 5, 6 */}
          <ScrollReveal
            delay={0.16}
            className="md:col-span-4 rounded-sm border border-border-warm bg-soft-white p-6"
          >
            <Target className="h-5 w-5 text-crimson" />
            <h3 className="mt-4 font-serif text-2xl font-medium text-ink">
              JLPT-Focused Preparation
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/75">
              Dedicated grammar, vocabulary, Kanji, reading, and listening drills
              aligned with JLPT exam expectations.
            </p>
          </ScrollReveal>

          <ScrollReveal
            delay={0.2}
            className="md:col-span-4 rounded-sm border border-border-warm bg-soft-white p-6"
          >
            <Laptop className="h-5 w-5 text-crimson" />
            <h3 className="mt-4 font-serif text-2xl font-medium text-ink">
              Online & Offline Classes
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/75">
              Flexible live online cohorts and in-person classroom sessions
              designed for students and working professionals.
            </p>
          </ScrollReveal>

          <ScrollReveal
            delay={0.24}
            className="md:col-span-4 rounded-sm border border-border-warm bg-beige/55 p-6 flex flex-col justify-between"
          >
            <div>
              <HeartHandshake className="h-5 w-5 text-crimson" />
              <h3 className="mt-4 font-serif text-2xl font-medium text-ink">
                Personalized Attention
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                Supportive batch sizes and attentive mentorship tailored to help
                every learner progress with confidence.
              </p>
            </div>
            <div className="mt-4">
              <EditorialDivider className="mb-3" />
              <Link
                href="/courses"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-crimson hover:underline"
              >
                Explore JLPT Courses
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PaperTexture>
  );
}
