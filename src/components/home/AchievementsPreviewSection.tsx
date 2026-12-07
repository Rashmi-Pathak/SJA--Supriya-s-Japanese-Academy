"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Maximize2 } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SectionLabel } from "@/components/editorial/EditorialPrimitives";
import { JapaneseText } from "@/components/editorial/JapaneseText";
import { PaperTexture } from "@/components/editorial/PaperTexture";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { SJA_IMAGES, type SjaImageAsset } from "@/data/sja-image-map";

interface AchievementCardData {
  title: string;
  category: string;
  description: string;
  asset: SjaImageAsset;
}

const PREVIEW_ITEMS: AchievementCardData[] = [
  {
    title: "JLPT Certification Cohort Celebration",
    category: "Group Certificates",
    description:
      "Students celebrating their Japanese language milestones together.",
    asset: SJA_IMAGES.homepage.achievementsPreview[0],
  },
  {
    title: "Competition & Recognition Trophy",
    category: "Student Recognition",
    description:
      "Celebrating dedication and excellence in Japanese language activities.",
    asset: SJA_IMAGES.homepage.achievementsPreview[1],
  },
  {
    title: "Certificate Presentation Milestone",
    category: "JLPT Certificates",
    description:
      "Students receiving certificates after structured JLPT preparation.",
    asset: SJA_IMAGES.homepage.achievementsPreview[2],
  },
  {
    title: "Shared JLPT Learning Milestone",
    category: "Student Achievements",
    description:
      "Learners celebrating their certificate achievement together.",
    asset: SJA_IMAGES.homepage.achievementsPreview[3],
  },
];

export function AchievementsPreviewSection() {
  const [selected, setSelected] = useState<AchievementCardData | null>(null);
  const featured = PREVIEW_ITEMS[0];
  const secondary = PREVIEW_ITEMS.slice(1, 4);

  return (
    <PaperTexture variant="ivory" className="border-b border-border-warm">
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <ScrollReveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-2">
              <SectionLabel>Milestones</SectionLabel>
              <span className="text-crimson/50">·</span>
              <JapaneseText
                jp="実績と誇り"
                en="Achievements and pride"
                className="text-xs text-crimson"
              />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-ink">
              Our Students, Our Pride.
            </h2>
            <p className="text-base sm:text-lg text-ink/75">
              Every achievement represents dedication, consistency, and a new
              milestone.
            </p>
          </div>
          <Link
            href="/achievements"
            className="inline-flex items-center gap-2 text-sm font-medium text-crimson hover:underline underline-offset-4"
          >
            View All Achievements
            <ArrowRight className="h-4 w-4" />
          </Link>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Featured Achievement */}
          <ScrollReveal className="lg:col-span-6">
            <button
              type="button"
              onClick={() => setSelected(featured)}
              className="group relative flex h-full w-full flex-col overflow-hidden rounded-sm border border-border-warm bg-soft-white p-4 text-left shadow-sm transition-all hover:border-crimson/40 hover:shadow-md"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-sm bg-paper">
                <Image
                  src={featured.asset.src}
                  alt={featured.asset.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 rounded-full bg-soft-white/90 p-2 text-ink shadow-sm opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4 text-crimson" />
                </span>
              </div>
              <div className="mt-4 flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-crimson">
                    <Award className="h-3.5 w-3.5" />
                    <span className="font-label uppercase tracking-[0.12em]">
                      {featured.category}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-2xl font-medium text-ink">
                    {featured.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink/75">
                    {featured.description}
                  </p>
                </div>
              </div>
            </button>
          </ScrollReveal>

          {/* Three Smaller Achievements */}
          <div className="lg:col-span-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {secondary.map((item, idx) => (
              <ScrollReveal key={item.title} delay={idx * 0.08}>
                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  className="group flex w-full flex-col sm:flex-row items-stretch gap-4 rounded-sm border border-border-warm bg-soft-white p-3.5 text-left transition-all hover:border-crimson/40 hover:shadow-sm"
                >
                  <div className="relative aspect-[4/3] w-full sm:w-44 shrink-0 overflow-hidden rounded-sm bg-paper">
                    <Image
                      src={item.asset.src}
                      alt={item.asset.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 180px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col justify-center">
                    <span className="font-label text-[10px] font-semibold uppercase tracking-[0.14em] text-crimson">
                      {item.category}
                    </span>
                    <h3 className="mt-1 font-serif text-xl font-medium text-ink group-hover:text-crimson transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink/70">
                      {item.description}
                    </p>
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Accessible Lightbox Dialog */}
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
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-paper">
                  <Image
                    src={selected.asset.src}
                    alt={selected.asset.alt}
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
      </section>
    </PaperTexture>
  );
}
