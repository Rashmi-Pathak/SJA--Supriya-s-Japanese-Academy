"use client";

import Link from "next/link";
import { ArrowRight, Calendar, Globe, GraduationCap, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { SplitTextReveal } from "@/components/animations/SplitTextReveal";
import {
  HandwrittenAnnotation,
  JapaneseStamp,
  SectionLabel,
} from "@/components/editorial/EditorialPrimitives";
import { JapaneseText } from "@/components/editorial/JapaneseText";
import { SakuraDecoration } from "@/components/editorial/SakuraDecoration";
import { IMAGES } from "@/data/images";

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-washi washi-grain washi-fibers border-b border-border-warm">
      {/* Mount Fuji & Sakura Lake Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <img
          src={IMAGES.japan.heroLandscape.src}
          alt=""
          className="h-full w-full object-cover object-center opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-washi/75 via-washi/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-washi/30 via-transparent to-washi/15" />
      </div>

      {/* Delicate Top-Left Sakura Branch */}
      <SakuraDecoration
        position="top-left"
        className="-top-4 sm:-top-10 lg:-top-12 opacity-90 sm:opacity-95"
        imgClassName="w-40 sm:w-72 md:w-[380px] lg:w-[480px]"
      />

      <div className="relative z-20 mx-auto max-w-7xl px-4 pt-16 pb-12 sm:px-6 sm:pt-24 sm:pb-16 lg:min-h-[700px] lg:px-8 lg:py-20 flex items-center">
        <div className="grid w-full grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap items-center gap-3"
            >
              <JapaneseText
                jp="日本語から、未来へ。"
                en="From Japanese, toward the future."
                className="text-sm sm:text-base font-medium tracking-wider text-crimson"
              />
              <span className="h-px w-8 bg-crimson/40" />
              <SectionLabel>Supriya&apos;s Japanese Academy</SectionLabel>
            </motion.div>

            <div className="space-y-1.5 sm:space-y-2">
              <SplitTextReveal
                text="Learn Japanese."
                as="h1"
                delay={0.1}
                className="font-serif text-[42px] sm:text-6xl lg:text-[74px] font-medium leading-[1.12] tracking-tight text-ink"
              />
              <SplitTextReveal
                text="Discover a Bigger World."
                as="span"
                delay={0.28}
                className="block font-serif text-[34px] sm:text-5xl lg:text-[64px] font-medium italic leading-[1.14] tracking-tight text-crimson"
              />
            </div>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-ink/80"
            >
              Learn to read, write and speak Japanese with structured JLPT
              N5–N1 preparation, practical communication and personalized
              learning guidance.
            </motion.p>

            {/* Primary CTA */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.52 }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <Link
                href="/courses"
                className="group inline-flex items-center gap-2.5 rounded-sm bg-crimson px-6 py-3.5 text-sm font-medium text-soft-white shadow-sm transition-all duration-300 hover:bg-crimson/90 hover:shadow-md"
              >
                Explore Our Courses
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>

            {/* Small Editorial Info Strip */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="pt-4 border-t border-border-warm/80"
            >
              <dl className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs text-ink/75">
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-crimson" />
                  <dt className="sr-only">Established</dt>
                  <dd className="font-medium">Established 2014</dd>
                </div>
                <div className="flex items-center gap-1.5">
                  <GraduationCap className="h-3.5 w-3.5 text-crimson" />
                  <dt className="sr-only">Levels</dt>
                  <dd className="font-medium">JLPT N5–N1</dd>
                </div>
                <div className="flex items-center gap-1.5">
                  <Globe className="h-3.5 w-3.5 text-crimson" />
                  <dt className="sr-only">Format</dt>
                  <dd className="font-medium">Online & Offline</dd>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-crimson" />
                  <dt className="sr-only">Location</dt>
                  <dd className="font-medium">Mumbai / Kalyan West</dd>
                </div>
              </dl>
            </motion.div>
          </div>

          {/* Right Editorial Composition Column */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25 }}
            className="relative lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:ml-auto">
              {/* Handwritten Note */}
              <div className="mb-3 flex items-center justify-between">
                <HandwrittenAnnotation className="-rotate-2 text-ink/75">
                  More than a language, a brighter you
                </HandwrittenAnnotation>
                <JapaneseStamp text="和" size="sm" variant="solid" />
              </div>

              {/* Main Founder Portrait Frame */}
              <div className="relative rounded-sm border border-border-warm bg-soft-white p-2.5 shadow-lg">
                <img
                  src={IMAGES.founder.heroPortrait.src}
                  alt={IMAGES.founder.heroPortrait.alt}
                  className="aspect-[4/5] w-full rounded-sm object-cover object-top"
                />

                {/* Vertical Japanese Typography Accent */}
                <div className="hidden sm:flex absolute -right-8 top-8 flex-col items-center gap-3">
                  <JapaneseText
                    jp="日本語でつながる未来"
                    en="A future connected through Japanese"
                    className="writing-vertical-jp text-sm tracking-[0.3em] text-ink/70 border-b-0"
                  />
                  <span aria-hidden="true" className="h-10 w-px bg-crimson/40" />
                </div>
              </div>

              {/* Caption Strip below portrait */}
              <div className="mt-3 flex items-center justify-between px-1 text-xs text-ink/70">
                <span className="font-serif text-base italic text-ink">
                  &ldquo;Don&apos;t just learn the language, live the language.&rdquo;
                </span>
                <span className="font-hand text-lg text-crimson">— Supriya</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
