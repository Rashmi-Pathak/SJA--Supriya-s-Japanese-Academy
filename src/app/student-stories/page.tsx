import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { PageHeader } from "@/components/editorial/PageHeader";
import { PaperTexture } from "@/components/editorial/PaperTexture";
import { AcademyPhotoPlaceholder } from "@/components/editorial/AcademyPhotoPlaceholder";
import { TESTIMONIALS } from "@/data/testimonials";

export const metadata: Metadata = {
  title: "Student Stories & Testimonials",
  description:
    "Read experiences and JLPT journeys shared by students at Supriya's Japanese Academy.",
  alternates: { canonical: "/student-stories" },
};

export default function StudentStoriesPage() {
  const featured = TESTIMONIALS[0];
  const others = TESTIMONIALS.slice(1);

  return (
    <>
      <PageHeader
        label="Student Stories"
        japaneseLabel="受講生の体験談"
        title="Real Journeys. Real Milestones."
        description="Reflections from students learning Japanese across JLPT N5 to N2 and customized cohorts. Placeholder slots are clearly marked until permission-approved reviews are supplied."
      />

      <PaperTexture variant="ivory">
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20 space-y-12">
          {/* Featured Story */}
          <article className="grid grid-cols-1 gap-8 rounded-sm border border-border-warm bg-soft-white p-6 sm:p-10 shadow-sm lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4">
              <AcademyPhotoPlaceholder
                title={featured.studentName}
                requiredAsset={featured.photoNote}
                aspectClass="aspect-[4/5]"
                badge={featured.level}
              />
            </div>
            <div className="lg:col-span-8 space-y-5">
              <Quote className="h-8 w-8 text-crimson/55" />
              <p className="font-serif text-2xl sm:text-3xl leading-relaxed text-ink">
                &ldquo;{featured.quote}&rdquo;
              </p>
              <div className="border-t border-border-warm pt-4">
                <p className="font-medium text-ink">{featured.studentName}</p>
                <p className="text-xs text-ink/60">
                  {featured.level} · {featured.courseContext}
                </p>
              </div>
            </div>
          </article>

          {/* Additional Stories */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {others.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-sm border border-border-warm bg-soft-white p-6 shadow-sm"
              >
                <div>
                  <span className="inline-block rounded-sm bg-paper px-2.5 py-1 font-label text-[10px] font-semibold uppercase tracking-wider text-crimson">
                    {item.level}
                  </span>
                  <p className="mt-4 font-serif text-xl leading-relaxed text-ink">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 border-t border-border-warm pt-4">
                  <p className="text-sm font-medium text-ink">
                    {item.studentName}
                  </p>
                  <p className="text-xs text-ink/60">{item.courseContext}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center pt-4">
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 rounded-sm bg-crimson px-6 py-3 text-sm font-medium text-soft-white hover:bg-crimson/90"
            >
              Start Your Own Japanese Story
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </PaperTexture>
    </>
  );
}
