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

const PREVIEW_EVENT_PHOTOS = [
  ...SJA_IMAGES.homepage.eventsPreview,
  {
    src: "/images/sja/events/event-whatsapp-01.jpeg",
    alt: "SJA students and Japanese visitors posing together in the decorated classroom",
  },
  {
    src: "/images/sja/events/event-whatsapp-02.jpeg",
    alt: "Japanese guests welcomed with traditional shawls and hospitality at SJA",
  },
  {
    src: "/images/sja/events/event-whatsapp-03.jpeg",
    alt: "Native Japanese sensei leading an interactive classroom session at SJA",
  },
  {
    src: "/images/sja/events/event-whatsapp-04.jpeg",
    alt: "Supriya Dhatrak and students welcoming Japanese guests with a floral bouquet",
  },
];

export function EventsPreviewSection() {
  return (
    <PaperTexture variant="ivory" className="border-b border-border-warm">
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <ScrollReveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-2">
              <SectionLabel>Culture &amp; Community</SectionLabel>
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
            See All Events &amp; Workshops
            <ArrowRight className="h-4 w-4" />
          </Link>
        </ScrollReveal>

        {/* Balanced 8-Photo Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PREVIEW_EVENT_PHOTOS.map((asset, idx) => (
            <ScrollReveal key={asset.src} delay={idx * 0.05}>
              <div className="group flex h-full flex-col overflow-hidden rounded-sm border border-border-warm bg-soft-white p-2.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-paper">
                  <Image
                    src={asset.src}
                    alt={asset.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
              </div>
            </ScrollReveal>
          ))}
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
