import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { TiltedCard } from "@/components/animations/TiltedCard";
import {
  JapaneseStamp,
  SectionLabel,
} from "@/components/editorial/EditorialPrimitives";
import { JapaneseText } from "@/components/editorial/JapaneseText";
import { PaperTexture } from "@/components/editorial/PaperTexture";
import { COURSES } from "@/data/courses";

export function CourseLevelsSection() {
  const jlptCourses = COURSES.filter((c) => c.slug !== "customized");

  return (
    <PaperTexture variant="paper" className="border-b border-border-warm">
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <ScrollReveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <SectionLabel>JLPT Curriculum · N5 to N1</SectionLabel>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-ink">
              Choose Your Japanese Journey.
            </h2>
            <p className="text-base sm:text-lg text-ink/75">
              From your first Japanese characters to advanced mastery, find the
              learning path that suits you.
            </p>
          </div>
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 text-sm font-medium text-crimson hover:underline underline-offset-4"
          >
            Compare All Courses & Customized Paths
            <ArrowRight className="h-4 w-4" />
          </Link>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {jlptCourses.map((course, idx) => (
            <ScrollReveal key={course.slug} delay={idx * 0.06}>
              <TiltedCard className="h-full">
                <Link
                  href={`/courses/${course.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-sm border border-border-warm bg-soft-white shadow-sm transition-shadow duration-300 hover:border-crimson/35 hover:shadow-lg"
                >
                  {/* Illustration */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-paper border-b border-border-warm">
                    <img
                      src={course.image}
                      alt={course.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Oversized Level Number */}
                    <div className="absolute left-3.5 top-2.5 flex items-baseline gap-1.5">
                      <span className="font-serif text-3xl font-semibold leading-none text-ink drop-shadow-sm">
                        {course.level}
                      </span>
                      <JapaneseText
                        jp={course.japaneseLabel}
                        en={course.japaneseMeaning}
                        className="text-[10px] font-medium text-ink/70"
                      />
                    </div>
                    {/* Hover Stamp */}
                    <div className="absolute right-2.5 top-2.5 opacity-85 transition-transform duration-300 group-hover:scale-110">
                      <JapaneseStamp text={course.level} size="sm" variant="solid" />
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <span className="font-label text-[10px] font-semibold uppercase tracking-[0.14em] text-crimson">
                        {course.stageLabel}
                      </span>
                      <h3 className="mt-1 font-serif text-xl font-medium text-ink group-hover:text-crimson transition-colors">
                        {course.title.replace(`JLPT ${course.level} — `, "")}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink/75">
                        {course.shortDescription}
                      </p>
                      <ul className="mt-3 space-y-1 border-t border-border-warm/70 pt-2.5 text-[11px] text-ink/70">
                        {course.learningOutcomes.slice(0, 2).map((outcome, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-crimson" />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 flex items-center justify-between pt-2.5 border-t border-border-warm/70 text-xs font-medium text-crimson">
                      <span>Explore {course.level}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </TiltedCard>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </PaperTexture>
  );
}
