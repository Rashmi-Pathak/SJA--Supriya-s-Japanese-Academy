import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import {
  EditorialDivider,
  JapaneseStamp,
  SectionLabel,
} from "@/components/editorial/EditorialPrimitives";
import { JapaneseText } from "@/components/editorial/JapaneseText";
import { SakuraDecoration } from "@/components/editorial/SakuraDecoration";
import { PaperTexture } from "@/components/editorial/PaperTexture";
import { FOUNDER_DATA } from "@/data/founder";
import { IMAGES } from "@/data/images";
import { SITE_CONFIG } from "@/data/site";

export function FounderSection() {
  return (
    <PaperTexture
      variant="inkwash"
      className="relative overflow-hidden border-b border-border-warm"
    >
      <SakuraDecoration position="top-right" className="opacity-65" />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Sticky Portrait */}
          <ScrollReveal className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative rounded-sm border border-border-warm bg-soft-white p-3 shadow-md">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm">
                <Image
                  src={IMAGES.founder.editorialPortrait.src}
                  alt={IMAGES.founder.editorialPortrait.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-1">
                <span className="font-label text-[10px] uppercase tracking-[0.14em] text-ink/60">
                  Founder · Est. {SITE_CONFIG.established}
                </span>
                <JapaneseStamp text="SJA" size="sm" />
              </div>
            </div>
          </ScrollReveal>

          {/* Right Editorial Story */}
          <ScrollReveal delay={0.12} className="lg:col-span-7 space-y-6">
            <SectionLabel>{FOUNDER_DATA.role}</SectionLabel>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-ink">
              {FOUNDER_DATA.heroTitle}.
            </h2>
            <div>
              <JapaneseText
                jp="言葉が変わると、世界が変わる。"
                en="When words change, the world changes."
                className="text-lg text-crimson/90"
              />
            </div>
            <EditorialDivider accent className="max-w-sm" />

            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-ink/80">
              <p className="font-serif text-xl font-medium text-ink">
                {FOUNDER_DATA.greeting}
              </p>
              <p>{FOUNDER_DATA.heroIntro}</p>
              <p>
                An alumna of B.K. Birla College of Arts, Science and Commerce,
                Kalyan (Second Rank in HSC) and Ramnarain Ruia College, Mumbai
                (B.M.M. Advertising), she began her career as a Japanese Guest
                Relations Executive with Holiday Inn and Grand Hyatt, and has
                taught Japanese at B.K. Birla College, Kalyan since 2017.
              </p>
              <p>
                She holds an M.A. in Japanese Language from Tilak Maharashtra
                Vidyapeeth, Pune (2024), a Japanese Language Teacher Training
                Certification jointly recognised by the Ministries of Japan and
                India, works as a Freelance Japanese Translator for{" "}
                <em>Ninja Hattori</em> on Nickelodeon, and serves as a
                Specialist in Consular Services and Visa Advisor at the
                Consulate-General of Japan.
              </p>
              <p className="font-serif text-xl italic text-ink/90">
                &ldquo;{FOUNDER_DATA.philosophy.mission}&rdquo;
              </p>
              <p className="rounded-sm border border-border-warm bg-soft-white/85 px-4 py-2.5 text-sm text-ink/80">
                <span className="font-semibold text-crimson">Open to Freelancing:</span>{" "}
                Available for Japanese translation, interpretation, and cross-cultural language assignments.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-6 pt-4 border-t border-border-warm">
              <Link
                href="/founder"
                className="group inline-flex items-center gap-2 rounded-sm border border-crimson bg-soft-white px-6 py-3 text-sm font-medium text-crimson transition-all hover:bg-crimson hover:text-soft-white"
              >
                Read Full Founder Story
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <div className="text-right">
                <p className="font-hand text-3xl text-crimson">
                  {FOUNDER_DATA.closing.signature}
                </p>
                <div
                  className="ml-auto mt-0.5 h-px w-36 bg-crimson/40"
                  aria-hidden="true"
                />
                <p className="mt-1 font-label text-[10px] uppercase tracking-[0.15em] text-ink/60">
                  {FOUNDER_DATA.closing.title}, {SITE_CONFIG.shortName}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PaperTexture>
  );
}
