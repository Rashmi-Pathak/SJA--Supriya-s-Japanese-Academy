"use client";

import React, { useState, useEffect, useRef, type HTMLAttributes } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface GalleryItem {
  id: string;
  common: string;
  binomial: string;
  photo: {
    url: string;
    text: string;
    pos?: string;
    by?: string;
  };
}

interface CircularGalleryProps extends HTMLAttributes<HTMLDivElement> {
  items: GalleryItem[];
  radius?: number;
  autoRotateSpeed?: number;
  onSelectItem?: (item: GalleryItem) => void;
}

const CircularGallery = React.forwardRef<HTMLDivElement, CircularGalleryProps>(
  (
    {
      items,
      className,
      radius = 560,
      autoRotateSpeed = 0.035,
      onSelectItem,
      ...props
    },
    ref
  ) => {
    const [scrollRotation, setScrollRotation] = useState(0);
    const [manualRotation, setManualRotation] = useState(0);
    const [autoRotation, setAutoRotation] = useState(0);
    const [isScrolling, setIsScrolling] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [responsiveRadius, setResponsiveRadius] = useState(radius);
    const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const animationFrameRef = useRef<number | null>(null);
    const touchStartX = useRef<number | null>(null);

    const anglePerItem = items.length > 0 ? 360 / items.length : 30;
    const totalRotation = scrollRotation + manualRotation + autoRotation;

    useEffect(() => {
      function updateLayout() {
        const mobile = window.innerWidth < 640;
        setIsMobile(mobile);
        if (mobile) {
          setResponsiveRadius(Math.min(radius, 420));
        } else if (window.innerWidth < 1024) {
          setResponsiveRadius(Math.min(radius, 520));
        } else {
          setResponsiveRadius(radius);
        }
      }
      updateLayout();
      window.addEventListener("resize", updateLayout, { passive: true });
      return () => window.removeEventListener("resize", updateLayout);
    }, [radius]);

    useEffect(() => {
      const handleScroll = () => {
        setIsScrolling(true);
        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current);
        }

        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const scrollProgress =
          scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
        setScrollRotation(scrollProgress * 360);

        scrollTimeoutRef.current = setTimeout(() => {
          setIsScrolling(false);
        }, 150);
      };

      window.addEventListener("scroll", handleScroll, { passive: true });
      return () => {
        window.removeEventListener("scroll", handleScroll);
        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current);
        }
      };
    }, []);

    useEffect(() => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      const autoRotate = () => {
        if (!isScrolling && !isPaused) {
          setAutoRotation((prev) => prev + autoRotateSpeed);
        }
        animationFrameRef.current = requestAnimationFrame(autoRotate);
      };

      animationFrameRef.current = requestAnimationFrame(autoRotate);
      return () => {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
      };
    }, [isScrolling, isPaused, autoRotateSpeed]);

    const stepCarousel = (direction: "prev" | "next") => {
      const delta = direction === "next" ? -anglePerItem : anglePerItem;
      setManualRotation((prev) => prev + delta);
    };

    const handleTouchStart = (e: React.TouchEvent) => {
      touchStartX.current = e.touches[0].clientX;
      setIsPaused(true);
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
      if (touchStartX.current !== null) {
        const diff = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(diff) > 35) {
          stepCarousel(diff < 0 ? "next" : "prev");
        }
      }
      touchStartX.current = null;
      setIsPaused(false);
    };

    // Determine the single closest front-facing card index for mobile view
    let activeMobileIndex = 0;
    if (items.length > 0) {
      let minAngle = Infinity;
      items.forEach((_, i) => {
        const itemAngle = i * anglePerItem;
        const modRotation = totalRotation % 360;
        const relativeAngle = (itemAngle + modRotation + 360) % 360;
        const normalizedAngle = Math.abs(
          relativeAngle > 180 ? 360 - relativeAngle : relativeAngle
        );
        if (normalizedAngle < minAngle) {
          minAngle = normalizedAngle;
          activeMobileIndex = i;
        }
      });
    }

    return (
      <div
        ref={ref}
        role="region"
        aria-label="Circular 3D Achievement Gallery"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={cn(
          "relative flex h-full w-full items-center justify-center touch-pan-y",
          className
        )}
        style={{ perspective: "2000px" }}
        {...props}
      >
        {/* Left Navigation Arrow */}
        <button
          type="button"
          aria-label="Rotate gallery left"
          onClick={() => stepCarousel("prev")}
          className="absolute left-2 sm:left-6 top-1/2 z-30 -translate-y-1/2 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-border-warm bg-soft-white/95 text-ink shadow-md transition-all hover:border-crimson hover:bg-crimson hover:text-soft-white focus:outline-none focus:ring-2 focus:ring-crimson"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Right Navigation Arrow */}
        <button
          type="button"
          aria-label="Rotate gallery right"
          onClick={() => stepCarousel("next")}
          className="absolute right-2 sm:right-6 top-1/2 z-30 -translate-y-1/2 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-border-warm bg-soft-white/95 text-ink shadow-md transition-all hover:border-crimson hover:bg-crimson hover:text-soft-white focus:outline-none focus:ring-2 focus:ring-crimson"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {isMobile ? (
          /* Mobile: Single clean centered photo card with zero overlap */
          <div className="relative flex h-full w-full items-center justify-center px-14">
            {items[activeMobileIndex] && (
              <button
                key={items[activeMobileIndex].id}
                type="button"
                aria-label={items[activeMobileIndex].common}
                onClick={() => onSelectItem?.(items[activeMobileIndex])}
                className="relative h-[320px] w-full max-w-[260px] overflow-hidden rounded-sm border border-border-warm bg-soft-white shadow-xl transition-opacity duration-300 focus:outline-none"
              >
                <Image
                  src={items[activeMobileIndex].photo.url}
                  alt={items[activeMobileIndex].photo.text}
                  fill
                  sizes="260px"
                  className="object-cover"
                  style={{
                    objectPosition:
                      items[activeMobileIndex].photo.pos || "center top",
                  }}
                />
              </button>
            )}
          </div>
        ) : (
          /* Tablet & Desktop: Full 3D Circular Ring */
          <div
            className="relative h-full w-full transition-transform duration-300 ease-out"
            style={{
              transform: `rotateY(${totalRotation}deg)`,
              transformStyle: "preserve-3d",
            }}
          >
            {items.map((item, i) => {
              const itemAngle = i * anglePerItem;
              const modRotation = totalRotation % 360;
              const relativeAngle = (itemAngle + modRotation + 360) % 360;
              const normalizedAngle = Math.abs(
                relativeAngle > 180 ? 360 - relativeAngle : relativeAngle
              );
              const opacity = Math.max(0.28, 1 - normalizedAngle / 180);

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={item.common}
                  onClick={() => onSelectItem?.(item)}
                  className="absolute left-1/2 top-1/2 -ml-[120px] -mt-[170px] h-[340px] w-[240px] cursor-pointer text-left lg:-ml-[132px] lg:-mt-[190px] lg:h-[380px] lg:w-[264px] focus:outline-none"
                  style={{
                    transform: `rotateY(${itemAngle}deg) translateZ(${responsiveRadius}px)`,
                    opacity,
                    transition: "opacity 0.25s linear",
                  }}
                >
                  <div className="group relative h-full w-full overflow-hidden rounded-sm border border-border-warm bg-soft-white shadow-xl">
                    <Image
                      src={item.photo.url}
                      alt={item.photo.text}
                      fill
                      sizes="(max-width: 1024px) 240px, 264px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      style={{ objectPosition: item.photo.pos || "center top" }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }
);

CircularGallery.displayName = "CircularGallery";

export { CircularGallery };
