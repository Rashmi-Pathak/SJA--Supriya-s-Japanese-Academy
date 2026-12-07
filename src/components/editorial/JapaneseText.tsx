"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface JapaneseTextProps {
  jp: string;
  en: string;
  className?: string;
}

/**
 * Displays Japanese editorial text that reveals its literal English translation
 * on hover, keyboard focus, or tap on mobile.
 */
export function JapaneseText({ jp, en, className }: JapaneseTextProps) {
  const [open, setOpen] = useState(false);

  return (
    <span
      tabIndex={0}
      role="button"
      aria-label={`${jp} (${en})`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setOpen((prev) => !prev);
      }}
      className={cn(
        "relative inline-block cursor-help font-jp border-b border-dotted border-crimson/40 transition-colors hover:text-crimson focus:outline-none focus:text-crimson",
        className
      )}
    >
      {jp}
      {open && (
        <span
          role="tooltip"
          className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 -translate-x-1/2 whitespace-nowrap rounded-sm border border-border-warm bg-charcoal px-2.5 py-1 font-sans text-[11px] font-normal tracking-normal text-soft-white shadow-lg"
        >
          {en}
        </span>
      )}
    </span>
  );
}
