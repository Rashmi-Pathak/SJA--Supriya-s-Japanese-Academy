"use client";

import { useState } from "react";
import Image from "next/image";
import { PageHeader } from "@/components/editorial/PageHeader";
import { PaperTexture } from "@/components/editorial/PaperTexture";
import { SJA_IMAGES, type SjaImageAsset } from "@/data/sja-image-map";
import { cn } from "@/lib/utils";

type EventFilter = "All" | "Cultural Events" | "Events & Recognition";

interface EventEntry {
  id: string;
  title: string;
  category: Exclude<EventFilter, "All">;
  description: string;
  asset: SjaImageAsset;
}

const EVENT_ENTRIES: EventEntry[] = [
  ...SJA_IMAGES.eventsPage.cultural.map((asset, idx) => ({
    id: `cult-${idx}`,
    title: asset.alt,
    category: "Cultural Events" as const,
    description:
      "Cultural activity and student participation from the academy archive (title & date editable).",
    asset,
  })),
  ...SJA_IMAGES.eventsPage.recognition.map((asset, idx) => ({
    id: `rec-${idx}`,
    title: asset.alt,
    category: "Events & Recognition" as const,
    description:
      "Formal event and recognition gathering from the academy archive (title & date editable).",
    asset,
  })),
];

const FILTERS: EventFilter[] = [
  "All",
  "Cultural Events",
  "Events & Recognition",
];

export default function EventsPage() {
  const [category, setCategory] = useState<EventFilter>("All");

  const filtered =
    category === "All"
      ? EVENT_ENTRIES
      : EVENT_ENTRIES.filter((e) => e.category === category);

  return (
    <>
      <PageHeader
        label="Events & Workshops"
        japaneseLabel="イベント・文化体験"
        japaneseMeaning="Events & cultural experiences"
        title="Learn. Participate. Experience Japan."
        description="Cultural celebrations, Japanese calligraphy and workshops, stage performances, and formal recognition gatherings."
      />

      <PaperTexture variant="ivory">
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="mb-10 flex flex-wrap gap-2">
            {FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  "rounded-sm border px-4 py-2 text-xs font-medium transition-colors",
                  category === cat
                    ? "border-crimson bg-crimson text-soft-white"
                    : "border-border-warm bg-soft-white text-ink hover:border-crimson/50 hover:text-crimson"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((event) => (
              <div
                key={event.id}
                className="overflow-hidden rounded-sm border border-border-warm bg-soft-white p-3 sm:p-4 shadow-sm"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-paper">
                  <Image
                    src={event.asset.src}
                    alt={event.asset.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </PaperTexture>
    </>
  );
}
