"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { COURSES } from "@/data/courses";
import { IMAGES } from "@/data/images";
import { NAV_LINKS, SITE_CONFIG } from "@/data/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const aboutDropdownRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const aboutCloseTimeoutRef = useRef<number | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  const openAboutMenu = () => {
    if (aboutCloseTimeoutRef.current !== null) {
      window.clearTimeout(aboutCloseTimeoutRef.current);
      aboutCloseTimeoutRef.current = null;
    }
    setAboutOpen(true);
  };

  const scheduleCloseAboutMenu = () => {
    if (aboutCloseTimeoutRef.current !== null) {
      window.clearTimeout(aboutCloseTimeoutRef.current);
    }
    aboutCloseTimeoutRef.current = window.setTimeout(() => {
      setAboutOpen(false);
      aboutCloseTimeoutRef.current = null;
    }, 150);
  };

  const openCoursesMenu = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setCoursesOpen(true);
  };

  const scheduleCloseCoursesMenu = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = window.setTimeout(() => {
      setCoursesOpen(false);
      closeTimeoutRef.current = null;
    }, 150);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenus = () => {
    setAboutOpen(false);
    setCoursesOpen(false);
    setMobileOpen(false);
  };

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (
        aboutDropdownRef.current &&
        !aboutDropdownRef.current.contains(e.target as Node)
      ) {
        setAboutOpen(false);
      }
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setCoursesOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setAboutOpen(false);
        setCoursesOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        scrolled
          ? "border-b border-border-warm bg-washi/95 shadow-sm backdrop-blur-md"
          : "border-b border-border-warm/50 bg-washi/80 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2.5 sm:gap-3 focus:outline-none"
        >
          <img
            src={IMAGES.branding.logoMark}
            alt="Supriya's Japanese Academy logo"
            className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-serif text-base sm:text-xl font-semibold leading-none tracking-tight text-ink">
              {SITE_CONFIG.name}
            </span>
            <span className="mt-1 truncate font-label text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-ink/65">
              {SITE_CONFIG.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 xl:gap-2 lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : "hasAboutDropdown" in item && item.hasAboutDropdown
                ? pathname.startsWith("/about") || pathname.startsWith("/founder")
                : pathname.startsWith(item.href);

            if ("hasAboutDropdown" in item && item.hasAboutDropdown) {
              return (
                <div
                  key={item.href}
                  ref={aboutDropdownRef}
                  className="relative"
                  onMouseEnter={openAboutMenu}
                  onMouseLeave={scheduleCloseAboutMenu}
                >
                  <button
                    type="button"
                    aria-expanded={aboutOpen}
                    onClick={() => setAboutOpen((prev) => !prev)}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-sm px-2.5 py-2 text-[13.5px] font-medium transition-colors",
                      isActive
                        ? "text-crimson"
                        : "text-ink/85 hover:text-crimson"
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        aboutOpen && "rotate-180"
                      )}
                    />
                  </button>

                  <AnimatePresence>
                    {aboutOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-2"
                      >
                        <div className="rounded-sm border border-border-warm bg-soft-white p-2.5 shadow-xl space-y-1">
                          <Link
                            href="/about"
                            onClick={closeMenus}
                            className={cn(
                              "block rounded-sm px-3 py-2.5 transition-colors hover:bg-paper",
                              pathname === "/about"
                                ? "text-crimson"
                                : "text-ink hover:text-crimson"
                            )}
                          >
                            <p className="font-serif text-base font-semibold leading-none">
                              About Us
                            </p>
                            <p className="mt-1 text-xs text-ink/65">
                              Academy story &amp; learning ethos
                            </p>
                          </Link>
                          <Link
                            href="/founder"
                            onClick={closeMenus}
                            className={cn(
                              "block rounded-sm px-3 py-2.5 transition-colors hover:bg-paper",
                              pathname === "/founder"
                                ? "text-crimson"
                                : "text-ink hover:text-crimson"
                            )}
                          >
                            <p className="font-serif text-base font-semibold leading-none">
                              Founder
                            </p>
                            <p className="mt-1 text-xs text-ink/65">
                              Meet Supriya Dhatrak
                            </p>
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            if ("hasDropdown" in item && item.hasDropdown) {
              return (
                <div
                  key={item.href}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={openCoursesMenu}
                  onMouseLeave={scheduleCloseCoursesMenu}
                >
                  <button
                    type="button"
                    aria-expanded={coursesOpen}
                    onClick={() => setCoursesOpen((prev) => !prev)}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-sm px-2.5 py-2 text-[13.5px] font-medium transition-colors",
                      isActive
                        ? "text-crimson"
                        : "text-ink/85 hover:text-crimson"
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        coursesOpen && "rotate-180"
                      )}
                    />
                  </button>

                  {/* Mega-menu dropdown */}
                  <AnimatePresence>
                    {coursesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute left-1/2 top-full z-50 w-[620px] -translate-x-1/2 pt-2"
                      >
                        <div className="rounded-sm border border-border-warm bg-soft-white p-5 shadow-xl">
                        <div className="mb-3 flex items-center justify-between border-b border-border-warm pb-2.5">
                          <div>
                            <p className="font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-crimson">
                              JLPT & Tailored Learning
                            </p>
                            <p className="font-serif text-lg font-medium text-ink">
                              Choose Your Japanese Path
                            </p>
                          </div>
                          <Link
                            href="/courses"
                            onClick={closeMenus}
                            className="inline-flex items-center gap-1 text-xs font-medium text-crimson hover:underline"
                          >
                            All Courses
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5">
                          {COURSES.map((course) => (
                            <Link
                              key={course.slug}
                              href={`/courses/${course.slug}`}
                              onClick={closeMenus}
                              className="group flex flex-col justify-between rounded-sm border border-border-warm/80 bg-washi/65 p-3 transition-all hover:border-crimson/40 hover:bg-paper"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-serif text-base font-semibold text-ink group-hover:text-crimson">
                                  {course.level === "Custom"
                                    ? "Customized"
                                    : `JLPT ${course.level}`}
                                </span>
                                <span className="rounded-sm bg-sakura/45 px-2 py-0.5 font-label text-[10px] font-semibold uppercase tracking-wider text-ink/80">
                                  {course.stageLabel}
                                </span>
                              </div>
                              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink/70">
                                {course.shortDescription}
                              </p>
                              <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-crimson">
                                Explore
                                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                              </span>
                            </Link>
                          ))}
                        </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative px-2.5 py-2 text-[13.5px] font-medium transition-colors",
                  isActive
                    ? "text-crimson"
                    : "text-ink/85 hover:text-crimson"
                )}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-1 left-2.5 right-2.5 h-[1.5px] bg-crimson" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA & Mobile Menu Button */}
        <div className="flex items-center gap-3">
          <Link
            href="/admissions"
            className="hidden sm:inline-flex items-center gap-2 rounded-sm bg-crimson px-4 py-2.5 text-xs font-medium tracking-wide text-soft-white transition-all hover:bg-crimson/90 hover:shadow-md"
          >
            Enquire Now
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-sm border border-border-warm bg-soft-white p-2 text-ink lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Slide-in Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-border-warm bg-washi lg:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto flex max-h-[calc(100dvh-4rem)] max-w-7xl flex-col gap-1 overflow-y-auto px-4 py-5 sm:px-6"
            >
              {NAV_LINKS.map((item) => {
                if ("hasAboutDropdown" in item && item.hasAboutDropdown) {
                  return (
                    <div key={item.href} className="border-b border-border-warm/60 py-1">
                      <button
                        type="button"
                        onClick={() => setMobileAboutOpen((prev) => !prev)}
                        className="flex w-full items-center justify-between py-2.5 text-left text-base font-medium text-ink"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 text-crimson transition-transform",
                            mobileAboutOpen && "rotate-180"
                          )}
                        />
                      </button>
                      {mobileAboutOpen && (
                        <div className="mb-2 ml-3 flex flex-col gap-1.5 border-l border-crimson/30 pl-3">
                          <Link
                            href="/about"
                            onClick={closeMenus}
                            className="py-1 text-sm text-ink/85 hover:text-crimson"
                          >
                            About Us
                          </Link>
                          <Link
                            href="/founder"
                            onClick={closeMenus}
                            className="py-1 text-sm text-ink/85 hover:text-crimson"
                          >
                            Founder
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                }

                if ("hasDropdown" in item && item.hasDropdown) {
                  return (
                    <div key={item.href} className="border-b border-border-warm/60 py-1">
                      <button
                        type="button"
                        onClick={() => setMobileCoursesOpen((prev) => !prev)}
                        className="flex w-full items-center justify-between py-2.5 text-left text-base font-medium text-ink"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 text-crimson transition-transform",
                            mobileCoursesOpen && "rotate-180"
                          )}
                        />
                      </button>
                      {mobileCoursesOpen && (
                        <div className="mb-2 ml-3 flex flex-col gap-1.5 border-l border-crimson/30 pl-3">
                          <Link
                            href="/courses"
                            onClick={closeMenus}
                            className="py-1 text-sm font-medium text-crimson"
                          >
                            All Courses Overview
                          </Link>
                          {COURSES.map((c) => (
                            <Link
                              key={c.slug}
                              href={`/courses/${c.slug}`}
                              onClick={closeMenus}
                              className="py-1 text-sm text-ink/80 hover:text-crimson"
                            >
                              {c.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenus}
                    className={cn(
                      "border-b border-border-warm/60 py-3 text-base font-medium",
                      pathname === item.href ? "text-crimson" : "text-ink"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="pt-4">
                <Link
                  href="/admissions"
                  onClick={closeMenus}
                  className="flex w-full items-center justify-center gap-2 rounded-sm bg-crimson px-5 py-3 text-sm font-medium text-soft-white"
                >
                  Enquire Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
