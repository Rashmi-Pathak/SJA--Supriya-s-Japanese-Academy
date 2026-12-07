"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface JapaneseTextProps {
  jp: string;
  en: string;
  className?: string;
}

/**
 * Displays Japanese editorial text that swaps in-place to its literal English
 * translation on hover, keyboard focus, or tap on mobile, preserving the exact
 * font style and color.
 */
export function JapaneseText({ jp, en, className }: JapaneseTextProps) {
  const [translated, setTranslated] = useState(false);

  return (
    <span
      tabIndex={0}
      role="button"
      aria-label={`${jp} — ${en}`}
      onMouseEnter={() => setTranslated(true)}
      onMouseLeave={() => setTranslated(false)}
      onFocus={() => setTranslated(true)}
      onBlur={() => setTranslated(false)}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setTranslated((prev) => !prev);
      }}
      className={cn(
        "inline-block cursor-pointer font-jp transition-opacity duration-200 focus:outline-none",
        className
      )}
    >
      {translated ? en : jp}
    </span>
  );
}
