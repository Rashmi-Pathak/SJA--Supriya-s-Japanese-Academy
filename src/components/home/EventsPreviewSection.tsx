import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import {
  HandwrittenAnnotation,
  SectionLabel,
} from "@/components/editorial/EditorialPrimitives";
import { JapaneseText } from "@/components/editorial/JapaneseText";
import { PaperTexture } from "@/components/editorial/PaperTexture";
import { SJA_IMAGES } from "@/data/sja-image-map";

const PREVIEW_EVENTS = [
  {
    title: "Japanese Calligraphy Activity",
    category: "Cultural Workshop",
    venue: "SJA Classroom",
    description:
      "Hands-on Japanese brush-stroke and calligraphy sessions introducing students to the art behind Kanji.",
    asset: SJA_IMAGES.homepage.eventsPreview[0],
  },
  {
    title: "Cultural Workshop Group Activity",
    category: "Workshops",
    venue: "SJA Community",
    description:
      "Interactive group workshops celebrating Japanese crafts, etiquette, and collaborative learning.",
    asset: SJA_IMAGES.homepage.eventsPreview[1],
  },
  {
    title: "Traditional Cultural Celebration",
    category: "Cultural Celebrations",
    venue: "Academy Event",
    description:
      "Students coming together in coordinated traditional attire to experience Japanese culture firsthand.",
    asset: SJA_IMAGES.homepage.eventsPreview[2],
  },
  {
    title: "Student Stage Performance",
    category: "Stage Showcase",
    venue: "Academy Stage",
    description:
      "Performances and cultural presentations building confidence beyond the classroom.",
    asset: SJA_IMAGES.homepage.eventsPreview[3],
  },
];

export function EventsPreviewSection() {
  return (
    <PaperTexture variant="ivory" className="border-b border-border-warm">
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <ScrollReveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-2">
              <SectionLabel>Culture & Community</SectionLabel>
              <span className="text-crimson/50">·</span>
              <JapaneseText
                jp="文化体験"
                en="Cultural experience"
                className="text-xs text-crimson"
              />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-ink">
              Learn. Participate. Experience Japan.
            </h2>
            <p className="text-base sm:text-lg text-ink/75">
              Learning Japanese goes beyond the classroom—through cultural
              celebrations, workshops, and stage showcases.
            </p>
          </div>
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-sm font-medium text-crimson hover:underline underline-offset-4"
          >
            See All Events & Workshops
            <ArrowRight className="h-4 w-4" />
          </Link>
        </ScrollReveal>

        {/* Asymmetrical Scrapbook Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
          {PREVIEW_EVENTS.map((event, idx) => {
            const colSpan =
              idx === 0 || idx === 3 ? "md:col-span-7" : "md:col-span-5";
            const aspectClass =
              idx === 0 || idx === 3 ? "aspect-[16/10]" : "aspect-[4/3]";
            return (
              <ScrollReveal key={event.title} delay={idx * 0.08} className={colSpan}>
                <div className="group flex h-full flex-col overflow-hidden rounded-sm border border-border-warm bg-soft-white p-3 sm:p-4 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
                  <div
                    className={`relative w-full overflow-hidden rounded-sm bg-paper ${aspectClass}`}
                  >
                    <Image
                      src={event.asset.src}
                      alt={event.asset.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 55vw"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <HandwrittenAnnotation className="text-ink/65">
            Memories from calligraphy, cultural workshops, and student celebrations
          </HandwrittenAnnotation>
        </div>
      </section>
    </PaperTexture>
  );
}
