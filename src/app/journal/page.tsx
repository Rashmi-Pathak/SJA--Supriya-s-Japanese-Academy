"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Search } from "lucide-react";
import { PageHeader } from "@/components/editorial/PageHeader";
import { PaperTexture } from "@/components/editorial/PaperTexture";
import {
  JOURNAL_ARTICLES,
  JOURNAL_CATEGORIES,
  type JournalCategory,
} from "@/data/journal";
import { cn } from "@/lib/utils";

export default function JournalPage() {
  const [category, setCategory] = useState<JournalCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = JOURNAL_ARTICLES.filter((article) => {
    const matchesCat = category === "All" || article.category === category;
    const matchesQuery =
      query.trim() === "" ||
      article.title.toLowerCase().includes(query.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <>
      <PageHeader
        label="The Japanese Journal"
        japaneseLabel="日本語ジャーナル"
        title="Language, Culture & Quiet Insights."
        description="Articles on Hiragana & Katakana, JLPT preparation habits, Japanese grammar nuances, and cultural traditions."
      />

      <PaperTexture variant="ivory">
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          {/* Search & Category Bar */}
          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {JOURNAL_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={cn(
                    "rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors",
                    category === cat
                      ? "border-crimson bg-crimson text-soft-white"
                      : "border-border-warm bg-soft-white text-ink hover:border-crimson/50 hover:text-crimson"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/45" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                aria-label="Search journal articles"
                className="w-full rounded-sm border border-border-warm bg-soft-white py-2 pl-9 pr-3 text-sm text-ink placeholder:text-ink/45 focus:border-crimson focus:outline-none"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-sm border border-border-warm bg-soft-white p-10 text-center">
              <p className="font-serif text-2xl text-ink">
                No articles match your filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory("All");
                  setQuery("");
                }}
                className="mt-3 text-xs font-medium text-crimson underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
              {filtered.map((article) => (
                <Link
                  key={article.slug}
                  href={`/journal/${article.slug}`}
                  className="group flex flex-col overflow-hidden rounded-sm border border-border-warm bg-soft-white shadow-sm transition-all hover:-translate-y-1 hover:border-crimson/40 hover:shadow-md"
                >
                  <div className="aspect-[16/10] overflow-hidden border-b border-border-warm bg-paper">
                    <img
                      src={article.coverImage}
                      alt={article.coverAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-label text-[10px] font-semibold uppercase tracking-[0.14em] text-crimson">
                          {article.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-ink/55">
                          <Clock className="h-3 w-3" />
                          {article.readingTime}
                        </span>
                      </div>
                      <h2 className="mt-2.5 font-serif text-2xl font-medium text-ink group-hover:text-crimson transition-colors">
                        {article.title}
                      </h2>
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
              ))}
            </div>
          )}
        </section>
      </PaperTexture>
    </>
  );
}
