import { Camera } from "lucide-react";
import { cn } from "@/lib/utils";

interface AcademyPhotoPlaceholderProps {
  title: string;
  requiredAsset: string;
  aspectClass?: string;
  className?: string;
  badge?: string;
}

/**
 * Intentionally designed editorial frame for authentic academy photography.
 * Replace with <Image /> once the academy provides the corresponding .webp photograph.
 */
export function AcademyPhotoPlaceholder({
  title,
  requiredAsset,
  aspectClass = "aspect-[4/3]",
  className,
  badge = "Authentic Academy Photo",
}: AcademyPhotoPlaceholderProps) {
  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center overflow-hidden rounded-sm border border-border-warm bg-gradient-to-br from-paper via-washi to-beige/70 p-6 text-center",
        aspectClass,
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 border border-dashed border-rose/45"
      />
      <div className="relative z-10 flex max-w-xs flex-col items-center gap-2.5">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-crimson/20 bg-soft-white/85 px-3 py-1 font-label text-[10px] font-semibold uppercase tracking-[0.14em] text-crimson">
          <Camera className="h-3 w-3" />
          {badge}
        </span>
        <p className="font-serif text-lg font-medium text-ink leading-snug">
          {title}
        </p>
        <p className="font-mono text-[11px] text-ink/55 break-all">
          {requiredAsset}
        </p>
      </div>
    </div>
  );
}
