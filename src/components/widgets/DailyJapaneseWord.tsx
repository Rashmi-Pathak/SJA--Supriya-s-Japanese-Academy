"use client";

import { useState } from "react";
import { RefreshCw, Sparkles } from "lucide-react";
import { DAILY_WORDS } from "@/data/journal";
import { cn } from "@/lib/utils";

export function DailyJapaneseWord({ className }: { className?: string }) {
  const [index, setIndex] = useState(0);
  const word = DAILY_WORDS[index];

  function nextWord() {
    setIndex((prev) => (prev + 1) % DAILY_WORDS.length);
  }

  return (
    <div
      className={cn(
        "rounded-sm border border-border-warm bg-soft-white p-5 sm:p-6 shadow-sm",
        className
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-border-warm pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 text-crimson" />
          <span className="font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-crimson">
            今日の言葉 · Daily Japanese Word
          </span>
        </div>
        <button
          type="button"
          onClick={nextWord}
          aria-label="Show next Japanese word"
          className="inline-flex items-center gap-1.5 rounded-sm border border-border-warm bg-washi px-2.5 py-1 text-[11px] font-medium text-ink transition-colors hover:border-crimson/40 hover:text-crimson"
        >
          <RefreshCw className="h-3 w-3" />
          Next Word
        </button>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-jp text-3xl sm:text-4xl font-semibold text-ink">
            {word.japanese}
          </p>
          <p className="mt-1 text-sm text-ink/70">
            <span className="font-jp">{word.reading}</span> ·{" "}
            <span className="font-medium text-crimson">{word.romaji}</span>
          </p>
        </div>
        <p className="font-serif text-xl italic text-ink/90 sm:text-right max-w-xs">
          {word.meaning}
        </p>
      </div>

      <div className="mt-4 rounded-sm bg-paper/70 p-3.5">
        <p className="font-jp text-sm text-ink">{word.exampleJp}</p>
        <p className="mt-1 text-xs text-ink/70">{word.exampleEn}</p>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-ink/65">{word.note}</p>
    </div>
  );
}
