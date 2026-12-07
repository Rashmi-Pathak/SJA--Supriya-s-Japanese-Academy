"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Lock, Maximize2 } from "lucide-react";
import { PageHeader } from "@/components/editorial/PageHeader";
import { PaperTexture } from "@/components/editorial/PaperTexture";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { SJA_IMAGES, type SjaImageAsset } from "@/data/sja-image-map";
import { cn } from "@/lib/utils";

type GalleryCategory =
  | "All"
  | "Student Achievements"
  | "Classroom & Learning"
  | "Cultural Events"
  | "Events & Recognition"
  | "Online Learning";

interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All" | "Online Learning">;
  asset: SjaImageAsset;
}

const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Student Achievements",
  "Classroom & Learning",
  "Cultural Events",
  "Events & Recognition",
  "Online Learning",
];

// Deduplicated collection across all suitable SJA categories
const RAW_ITEMS: GalleryItem[] = [
  ...SJA_IMAGES.achievementsPage
    .filter((a) => a.category === "student-achievements")
    .map((asset, i) => ({
      id: `ach-${i}`,
      title: asset.alt,
      category: "Student Achievements" as const,
      asset,
    })),
  ...SJA_IMAGES.about.classroomGallery.map((asset, i) => ({
    id: `cls-${i}`,
    title: asset.alt,
    category: "Classroom & Learning" as const,
    asset,
  })),
  ...SJA_IMAGES.eventsPage.cultural.map((asset, i) => ({
    id: `cul-${i}`,
    title: asset.alt,
    category: "Cultural Events" as const,
    asset,
  })),
  ...SJA_IMAGES.eventsPage.recognition.map((asset, i) => ({
    id: `rec-${i}`,
    title: asset.alt,
    category: "Events & Recognition" as const,
    asset,
  })),
  ...SJA_IMAGES.groupPhotos.map((asset, i) => ({
    id: `grp-${i}`,
    title: asset.alt,
    category: "Events & Recognition" as const,
    asset,
  })),
];

export default function GalleryPage() {
  const [category, setCategory] = useState<GalleryCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered =
    category === "Online Learning"
      ? []
      : category === "All"
      ? RAW_ITEMS
      : RAW_ITEMS.filter((i) => i.category === category);

  useEffect(() => {
    if (activeIndex === null || filtered.length === 0) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, filtered.length]);

  const activeItem =
    activeIndex !== null && filtered[activeIndex]
      ? filtered[activeIndex]
      : null;

  return (
    <>
      <PageHeader
        label="Academy Gallery"
        japaneseLabel="ギャラリー"
        japaneseMeaning="Gallery"
        title="Moments at Supriya's Japanese Academy."
        description="Classroom sessions, JLPT celebrations, cultural workshops, and stage recognition moments."
      />

      <PaperTexture variant="ivory">
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="mb-10 flex flex-wrap gap-2">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setActiveIndex(null);
                }}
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

          {category === "Online Learning" ? (
            <div className="mx-auto max-w-2xl rounded-sm border border-border-warm bg-soft-white p-8 text-center shadow-sm space-y-3">
              <Lock className="mx-auto h-6 w-6 text-crimson" />
              <h2 className="font-serif text-2xl font-medium text-ink">
                Online Class Screenshots — Pending Privacy Review
              </h2>
              <p className="text-sm leading-relaxed text-ink/75">
                Online meeting collages are currently held in review until
                participant consent is confirmed and visible display names are
                blurred or removed.
              </p>
            </div>
          ) : (
            <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
              {filtered.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="group block w-full break-inside-avoid rounded-sm border border-border-warm bg-soft-white p-3 text-left shadow-sm transition-all hover:border-crimson/40 hover:shadow-md"
                >
                  <div className="relative overflow-hidden rounded-sm bg-paper">
                    <Image
                      src={item.asset.src}
                      alt={item.asset.alt}
                      width={item.asset.width}
                      height={item.asset.height}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-3 top-3 rounded-full bg-soft-white/90 p-2 opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-4 w-4 text-crimson" />
                    </span>
                  </div>
                  <div className="mt-3 px-1">
                    <span className="font-label text-[10px] font-semibold uppercase tracking-wider text-crimson">
                      {item.category}
                    </span>
                    <p className="mt-0.5 text-sm font-medium text-ink">
                      {item.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Full-screen Accessible Lightbox with Keyboard Prev/Next */}
        <Dialog
          open={activeIndex !== null}
          onOpenChange={(open) => !open && setActiveIndex(null)}
        >
          <DialogContent className="max-w-4xl">
            {activeItem && (
              <div className="space-y-4">
                <div>
                  <span className="font-label text-[10px] font-semibold uppercase tracking-[0.15em] text-crimson">
                    {activeItem.category}
                  </span>
                  <DialogTitle className="mt-1">{activeItem.title}</DialogTitle>
                </div>
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-paper">
                  <Image
                    src={activeItem.asset.src}
                    alt={activeItem.asset.alt}
                    fill
                    sizes="(max-width: 768px) 90vw, 820px"
                    className="object-contain"
                  />
                </div>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs text-ink/65">
                    {activeIndex !== null
                      ? `${activeIndex + 1} of ${filtered.length}`
                      : ""}
                  </p>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      aria-label="Previous image"
                      onClick={() =>
                        setActiveIndex((prev) =>
                          prev === null
                            ? 0
                            : (prev - 1 + filtered.length) % filtered.length
                        )
                      }
                      className="rounded-full border border-border-warm p-2 text-ink hover:border-crimson hover:text-crimson"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next image"
                      onClick={() =>
                        setActiveIndex((prev) =>
                          prev === null ? 0 : (prev + 1) % filtered.length
                        )
                      }
                      className="rounded-full border border-border-warm p-2 text-ink hover:border-crimson hover:text-crimson"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </PaperTexture>
    </>
  );
}
