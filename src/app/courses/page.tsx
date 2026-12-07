import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/editorial/PageHeader";
import { PaperTexture } from "@/components/editorial/PaperTexture";
import { JapaneseStamp } from "@/components/editorial/EditorialPrimitives";
import { JapaneseText } from "@/components/editorial/JapaneseText";
import { COURSES } from "@/data/courses";

export const metadata: Metadata = {
  title: "Japanese Courses (JLPT N5–N1 & Customized)",
  description:
    "Explore JLPT N5, N4, N3, N2, N1, and Customized Japanese language courses at Supriya's Japanese Academy, available online and offline.",
  alternates: { canonical: "/courses" },
};

export default function CoursesOverviewPage() {
  return (
    <>
      <PageHeader
        label="Courses Offered"
        japaneseLabel="コース案内"
        japaneseMeaning="Course guide"
        title="Find Your Japanese Learning Path."
        description="Structured progression from your very first Hiragana characters to advanced JLPT N1 mastery, plus tailored customized courses."
      />

      <PaperTexture variant="ivory">
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="space-y-10 border-l-2 border-crimson/30 pl-5 sm:pl-10">
            {COURSES.map((course, idx) => (
              <article
                key={course.slug}
                className="relative grid grid-cols-1 gap-6 rounded-sm border border-border-warm bg-soft-white p-5 sm:p-7 shadow-sm lg:grid-cols-12 lg:items-center"
              >
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[27px] sm:-left-[47px] top-10 flex h-5 w-5 items-center justify-center rounded-full border-2 border-crimson bg-washi text-[10px] font-semibold text-crimson"
                >
                  {idx + 1}
                </span>

                <div className="lg:col-span-4 overflow-hidden rounded-sm border border-border-warm bg-paper">
                  <img
                    src={course.image}
                    alt={course.imageAlt}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>

                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="font-serif text-3xl font-semibold text-crimson">
                        {course.level}
                      </span>
                      <JapaneseText
                        jp={course.japaneseLabel}
                        en={course.japaneseMeaning}
                        className="text-xs text-ink/65"
                      />
                      <span className="rounded-sm bg-paper px-2.5 py-0.5 font-label text-[10px] font-semibold uppercase tracking-wider text-ink/75">
                        {course.stageLabel}
                      </span>
                    </div>
                    <JapaneseStamp text={course.level} size="sm" />
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
                    {course.title}
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-ink/80">
                    {course.fullDescription}
                  </p>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 pt-1 text-xs text-ink/75">
                    {course.learningOutcomes.slice(0, 4).map((outcome, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-crimson" />
                        <span>{outcome}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-warm pt-4">
                    <span className="text-xs text-ink/60">{course.format}</span>
                    <Link
                      href={`/courses/${course.slug}`}
                      className="inline-flex items-center gap-2 rounded-sm bg-crimson px-5 py-2.5 text-xs font-medium text-soft-white hover:bg-crimson/90"
                    >
                      Explore {course.title.split("—")[0].trim()}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </PaperTexture>
    </>
  );
}
