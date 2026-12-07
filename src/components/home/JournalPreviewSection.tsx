import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import {
  JapaneseStamp,
  SectionLabel,
} from "@/components/editorial/EditorialPrimitives";
import { PaperTexture } from "@/components/editorial/PaperTexture";
import { JOURNAL_ARTICLES } from "@/data/journal";

export function JournalPreviewSection() {
  return (
    <PaperTexture variant="paper" className="border-b border-border-warm">
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <ScrollReveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <SectionLabel>Editorial Reading</SectionLabel>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-ink">
              The Japanese Journal.
            </h2>
            <p className="text-base sm:text-lg text-ink/75">
              Explore language, culture, and the thoughtful details that make
              Japan special.
            </p>
          </div>
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-sm font-medium text-crimson hover:underline underline-offset-4"
          >
            Explore All Articles
            <ArrowRight className="h-4 w-4" />
          </Link>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {JOURNAL_ARTICLES.map((article, idx) => (
            <ScrollReveal key={article.slug} delay={idx * 0.08}>
              <Link
                href={`/journal/${article.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-sm border border-border-warm bg-soft-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-crimson/35 hover:shadow-md"
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b border-border-warm bg-paper">
                  <img
                    src={article.coverImage}
                    alt={article.coverAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {idx === 0 && (
                    <div className="absolute right-3 top-3">
                      <JapaneseStamp text="特集" size="sm" variant="solid" />
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-label text-[10px] font-semibold uppercase tracking-[0.14em] text-crimson">
                        {article.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-ink/55">
                        <Clock className="h-3 w-3" />
                        {article.readingTime}
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-serif text-2xl font-medium leading-snug text-ink group-hover:text-crimson transition-colors">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/75">
                      {article.excerpt}
                    </p>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-crimson">
                    Read Article
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </PaperTexture>
  );
}
