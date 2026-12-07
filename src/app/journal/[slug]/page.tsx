import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { PaperTexture } from "@/components/editorial/PaperTexture";
import {
  EditorialDivider,
  SectionLabel,
} from "@/components/editorial/EditorialPrimitives";
import { getArticleBySlug, JOURNAL_ARTICLES } from "@/data/journal";

export function generateStaticParams() {
  return JOURNAL_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/journal/${article.slug}` },
  };
}

export default async function JournalArticlePage({
  params,
}: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const related = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug).slice(
    0,
    2
  );

  return (
    <PaperTexture variant="ivory">
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <Link
          href="/journal"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-crimson hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Journal
        </Link>

        <header className="mt-8 space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <SectionLabel>{article.category}</SectionLabel>
            <span className="text-ink/45">·</span>
            <span className="inline-flex items-center gap-1 text-ink/60">
              <Clock className="h-3.5 w-3.5" />
              {article.readingTime}
            </span>
            <span className="text-ink/45">·</span>
            <span className="text-ink/60">{article.publishedLabel}</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-medium leading-tight text-ink">
            {article.title}
          </h1>
          {article.japaneseTitle && (
            <p className="font-jp text-lg text-crimson/85">
              {article.japaneseTitle}
            </p>
          )}
          <p className="text-sm text-ink/65">By {article.author}</p>
        </header>

        <div className="mt-8 overflow-hidden rounded-sm border border-border-warm bg-paper">
          <img
            src={article.coverImage}
            alt={article.coverAlt}
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        <EditorialDivider accent className="my-10 max-w-xs" />

        <div className="space-y-6 text-base sm:text-lg leading-relaxed text-ink/85">
          {article.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {/* Related Articles */}
        <section className="mt-16 border-t border-border-warm pt-10">
          <h2 className="font-serif text-2xl font-medium text-ink">
            Continue Reading
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/journal/${item.slug}`}
                className="rounded-sm border border-border-warm bg-soft-white p-5 transition-colors hover:border-crimson/40"
              >
                <span className="font-label text-[10px] font-semibold uppercase tracking-wider text-crimson">
                  {item.category}
                </span>
                <h3 className="mt-1.5 font-serif text-xl font-medium text-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs text-ink/70">{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </PaperTexture>
  );
}
