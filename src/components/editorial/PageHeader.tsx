import { EditorialDivider, SectionLabel } from "./EditorialPrimitives";
import { SakuraDecoration } from "./SakuraDecoration";
import { PaperTexture } from "./PaperTexture";

interface PageHeaderProps {
  label: string;
  japaneseLabel?: string;
  title: string;
  description: string;
}

export function PageHeader({
  label,
  japaneseLabel,
  title,
  description,
}: PageHeaderProps) {
  return (
    <PaperTexture variant="inkwash" className="relative overflow-hidden border-b border-border-warm">
      <SakuraDecoration position="top-right" className="opacity-55" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <SectionLabel>{label}</SectionLabel>
            {japaneseLabel && (
              <>
                <span className="h-px w-6 bg-crimson/40" />
                <span className="font-jp text-xs text-ink/65">{japaneseLabel}</span>
              </>
            )}
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-ink">
            {title}
          </h1>
          <EditorialDivider accent className="max-w-xs" />
          <p className="text-base sm:text-lg leading-relaxed text-ink/80">
            {description}
          </p>
        </div>
      </div>
    </PaperTexture>
  );
}
