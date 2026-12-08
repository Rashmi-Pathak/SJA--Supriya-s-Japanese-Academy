import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Globe } from "lucide-react";
import { PageHeader } from "@/components/editorial/PageHeader";
import { PaperTexture } from "@/components/editorial/PaperTexture";
import { SectionLabel } from "@/components/editorial/EditorialPrimitives";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { TrialEnquiryForm } from "@/components/forms/TrialEnquiryForm";
import { COURSES, getCourseBySlug } from "@/data/courses";

export function generateStaticParams() {
  return COURSES.map((course) => ({ level: course.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/courses/[level]">): Promise<Metadata> {
  const { level } = await params;
  const course = getCourseBySlug(level);
  if (!course) {
    return { title: "Course Not Found" };
  }
  return {
    title: course.title,
    description: course.fullDescription,
    alternates: { canonical: `/courses/${course.slug}` },
  };
}

export default async function CourseDetailPage({
  params,
}: PageProps<"/courses/[level]">) {
  const { level } = await params;
  const course = getCourseBySlug(level);
  if (!course) {
    notFound();
  }

  const defaultEnquiryCourse =
    course.slug === "n5"
      ? "JLPT N5 – Complete Beginner"
      : course.slug === "n4"
      ? "JLPT N4 – Elementary Japanese"
      : course.slug === "n3"
      ? "JLPT N3 – Intermediate Japanese"
      : course.slug === "n2"
      ? "JLPT N2 – Upper-Intermediate"
      : course.slug === "n1"
      ? "JLPT N1 – Advanced Mastery"
      : "Customized Japanese Courses";

  return (
    <>
      <PageHeader
        label={`Course · ${course.stageLabel}`}
        japaneseLabel={course.japaneseLabel}
        japaneseMeaning={course.japaneseMeaning}
        title={course.title}
        description={course.fullDescription}
      />

      <PaperTexture variant="ivory" className="border-b border-border-warm">
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Link
            href="/courses"
            className="mb-8 inline-flex items-center gap-1.5 text-xs font-medium text-crimson hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to All Courses
          </Link>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Main Curriculum Column */}
            <div className="lg:col-span-7 space-y-10">
              <div className="overflow-hidden rounded-sm border border-border-warm bg-paper">
                <img
                  src={course.image}
                  alt={course.imageAlt}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>

              {/* Who Should Join */}
              <div className="space-y-4">
                <SectionLabel>Who Should Join</SectionLabel>
                <h2 className="font-serif text-3xl font-medium text-ink">
                  Designed For
                </h2>
                <ul className="space-y-2.5">
                  {course.whoShouldJoin.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-ink/80"
                    >
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-crimson" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Skills Covered */}
              <div className="space-y-4">
                <SectionLabel>Core Competencies</SectionLabel>
                <h2 className="font-serif text-3xl font-medium text-ink">
                  Skills You Will Build
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {course.skillsCovered.map((skill) => (
                    <div
                      key={skill.title}
                      className="rounded-sm border border-border-warm bg-soft-white p-5"
                    >
                      <h3 className="font-serif text-xl font-medium text-ink">
                        {skill.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-ink/75">{skill.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Curriculum Outline */}
              <div className="space-y-4">
                <SectionLabel>Learning Methodology & Outline</SectionLabel>
                <h2 className="font-serif text-3xl font-medium text-ink">
                  Structured Progression
                </h2>
                <p className="text-xs text-ink/60">
                  Note: Detailed syllabus pacing and textbook materials are shared
                  during onboarding.
                </p>
                <div className="space-y-3">
                  {course.curriculumOutline.map((mod) => (
                    <div
                      key={mod.module}
                      className="rounded-sm border border-border-warm bg-paper/65 p-4"
                    >
                      <p className="font-serif text-lg font-medium text-ink">
                        {mod.module}
                      </p>
                      <p className="mt-1 text-sm text-ink/75">{mod.topics}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQs */}
              <div className="space-y-4">
                <SectionLabel>Frequently Asked Questions</SectionLabel>
                <h2 className="font-serif text-3xl font-medium text-ink">
                  Course Questions
                </h2>
                <Accordion type="single" collapsible className="w-full">
                  {course.faqs.map((faq, idx) => (
                    <AccordionItem key={idx} value={`faq-${idx}`}>
                      <AccordionTrigger>{faq.question}</AccordionTrigger>
                      <AccordionContent>{faq.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>

            {/* Sticky Enquiry & Details Column */}
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-sm border border-border-warm bg-paper/80 p-6 space-y-4">
                <h3 className="font-serif text-2xl font-medium text-ink">
                  Course Format & Outcomes
                </h3>
                <div className="space-y-3 text-sm text-ink/80">
                  <div className="flex items-start gap-2.5">
                    <Globe className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                    <span>{course.format}</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                    <span>{course.durationPlaceholder}</span>
                  </div>
                </div>
                <div className="border-t border-border-warm pt-4">
                  <p className="font-label text-[10px] font-semibold uppercase tracking-[0.14em] text-crimson mb-2">
                    Key Learning Outcomes
                  </p>
                  <ul className="space-y-2 text-xs text-ink/75">
                    {course.learningOutcomes.map((out, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-crimson" />
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <TrialEnquiryForm defaultCourse={defaultEnquiryCourse} />

              <div className="text-center">
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-crimson hover:underline"
                >
                  View Upcoming Batches & Admissions
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </PaperTexture>
    </>
  );
}
