"use client";

import { useState } from "react";
import Image from "next/image";
import {
  EditorialDivider,
  SectionLabel,
} from "@/components/editorial/EditorialPrimitives";
import { JapaneseText } from "@/components/editorial/JapaneseText";
import { SakuraDecoration } from "@/components/editorial/SakuraDecoration";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  CircularGallery,
  type GalleryItem,
} from "@/components/ui/circular-gallery";
import { SJA_IMAGES } from "@/data/sja-image-map";

interface AchievementEntry {
  id: string;
  title: string;
  category: string;
  description: string;
  src: string;
  alt: string;
}

const ACHIEVEMENT_ENTRIES: AchievementEntry[] = SJA_IMAGES.achievementsPage.map(
  (asset, index) => ({
    id: `ach-${index}`,
    title:
      asset.category === "events-and-recognition"
        ? "Stage Recognition Milestone"
        : index === 1
        ? "Student Award & Trophy Milestone"
        : "JLPT Certificate Achievement",
    category:
      asset.category === "events-and-recognition"
        ? "Stage & Recognition"
        : "Student Certificates",
    description: asset.alt,
    src: asset.src,
    alt: asset.alt,
  })
);

const GALLERY_ITEMS: GalleryItem[] = ACHIEVEMENT_ENTRIES.map((item) => ({
  id: item.id,
  common: item.title,
  binomial: item.category,
  photo: {
    url: item.src,
    text: item.alt,
    pos: "center top",
  },
}));

export default function AchievementsPage() {
  const [selected, setSelected] = useState<AchievementEntry | null>(null);

  return (
    <div className="relative overflow-x-clip bg-gradient-to-br from-washi via-blush/85 to-sakura/60 pb-20 sm:pb-28 washi-grain">
      <SakuraDecoration position="top-right" className="opacity-65" />

      {/* Header */}
      <header className="relative z-10 mx-auto max-w-7xl px-4 pt-12 pb-4 sm:px-6 lg:px-8 lg:pt-16">
        <div className="max-w-3xl space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <SectionLabel>Student Achievements</SectionLabel>
            <span className="h-px w-6 bg-crimson/40" />
            <JapaneseText
              jp="合格・受賞実績"
              en="Exam passes & awards"
              className="text-xs text-ink/70"
            />
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-ink">
            Our Students, Our Pride.
          </h1>
          <EditorialDivider accent className="max-w-xs" />
          <p className="text-base sm:text-lg leading-relaxed text-ink/80">
            At Supriya’s Japanese Academy, excellence goes beyond the classroom!
            Our students have proudly represented us at the national level,
            winning accolades and bringing home prestigious prizes at various
            competitions. We believe in providing every student with a platform
            to showcase their talent, build confidence, and achieve their full
            potential. We don’t just teach Japanese; we inspire our students to
            excel, compete, and shine!
          </p>
        </div>
      </header>

      {/* Sticky 3D Circular Carousel Stage */}
      <div className="relative z-10 w-full" style={{ height: "280vh" }}>
        <div className="sticky top-16 sm:top-20 flex h-[calc(100vh-4rem)] sm:h-[calc(100vh-5rem)] w-full flex-col items-center justify-center overflow-hidden px-2 sm:px-4 py-4">
          <p className="relative z-20 mb-6 text-center text-xs font-medium text-ink/70">
            Scroll, swipe, or use the arrows to rotate · Click any card to inspect
          </p>

          <div className="relative h-[340px] w-full sm:h-[430px] lg:h-[470px]">
            <CircularGallery
              items={GALLERY_ITEMS}
              radius={680}
              autoRotateSpeed={0.035}
              onSelectItem={(item) => {
                const found = ACHIEVEMENT_ENTRIES.find(
                  (e) => e.id === item.id
                );
                if (found) setSelected(found);
              }}
            />
          </div>
        </div>
      </div>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent>
          {selected && (
            <div className="space-y-4">
              <div>
                <span className="font-label text-[10px] font-semibold uppercase tracking-[0.15em] text-crimson">
                  {selected.category}
                </span>
                <DialogTitle className="mt-1">{selected.title}</DialogTitle>
              </div>
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-sm bg-paper">
                <Image
                  src={selected.src}
                  alt={selected.alt}
                  fill
                  sizes="(max-width: 768px) 90vw, 720px"
                  className="object-contain"
                />
              </div>
              <p className="text-sm leading-relaxed text-ink/80">
                {selected.description}
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
