import Image from "next/image";
import { Building2, MapPin } from "lucide-react";
import type { AlumniProfile } from "@/data/alumni";
import { cn } from "@/lib/utils";

interface AlumniCardProps {
  profile: AlumniProfile;
  variant?: "featured" | "standard";
  className?: string;
}

export function AlumniCard({
  profile,
  variant = "standard",
  className,
}: AlumniCardProps) {
  const displayName =
    profile.name && !profile.namePending ? profile.name : "SJA Alumni";

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-sm border border-border-warm bg-soft-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        className
      )}
    >
      {/* Portrait */}
      <div className="relative aspect-square w-full overflow-hidden bg-paper">
        <Image
          src={profile.image}
          alt={profile.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={cn(
            "object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100",
            profile.objectPositionClass ?? "object-top"
          )}
        />
      </div>

      {/* Editorial Details */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-block rounded-sm bg-paper px-2.5 py-1 font-label text-[10px] font-semibold uppercase tracking-[0.14em] text-crimson">
              {profile.name && !profile.namePending
                ? "SJA Alumni"
                : "Global Career Path"}
            </span>
            {profile.location && (
              <span className="inline-flex items-center gap-1 text-xs text-ink/60">
                <MapPin className="h-3.5 w-3.5 text-crimson/70" />
                {profile.location}
              </span>
            )}
          </div>

          <h3
            className={cn(
              "font-serif font-medium tracking-tight text-ink",
              variant === "featured" ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
            )}
          >
            {displayName}
          </h3>

          <div className="h-px w-12 bg-crimson/35" aria-hidden="true" />

          <div className="space-y-1.5 pt-0.5">
            <p className="text-sm sm:text-base font-medium leading-snug text-ink/90">
              {profile.designation}
            </p>
            <p className="flex items-start gap-1.5 text-xs sm:text-sm text-ink/70">
              <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-crimson/75" />
              <span>{profile.organization}</span>
            </p>
          </div>
        </div>

        {profile.quote && (
          <blockquote className="mt-4 border-t border-border-warm pt-3 font-serif text-base italic text-ink/80">
            &ldquo;{profile.quote}&rdquo;
          </blockquote>
        )}
      </div>
    </article>
  );
}
