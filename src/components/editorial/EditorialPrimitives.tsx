import { cn } from "@/lib/utils";

interface JapaneseStampProps {
  text?: string;
  size?: "sm" | "md" | "lg";
  variant?: "solid" | "outline";
  className?: string;
}

const sizeClasses = {
  sm: "h-9 w-9 text-[11px]",
  md: "h-12 w-12 text-xs",
  lg: "h-16 w-16 text-sm",
};

export function JapaneseStamp({
  text = "日本語",
  size = "md",
  variant = "outline",
  className,
}: JapaneseStampProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex select-none items-center justify-center rounded-sm border font-jp font-semibold tracking-widest transition-transform duration-300",
        variant === "solid"
          ? "border-crimson bg-crimson text-soft-white shadow-sm"
          : "border-crimson/75 bg-crimson/5 text-crimson",
        sizeClasses[size],
        className
      )}
      style={{ transform: "rotate(-6deg)" }}
    >
      <span className="leading-none text-center">{text}</span>
    </span>
  );
}

export function SectionLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-block font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-crimson",
        className
      )}
    >
      {children}
    </span>
  );
}

export function EditorialDivider({
  className,
  accent = false,
}: {
  className?: string;
  accent?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("flex items-center gap-3", className)}
    >
      <span
        className={cn(
          "h-px flex-1",
          accent ? "bg-crimson/45" : "bg-border-warm"
        )}
      />
      <span className="h-1.5 w-1.5 rotate-45 bg-crimson/70" />
      <span
        className={cn(
          "h-px flex-1",
          accent ? "bg-crimson/45" : "bg-border-warm"
        )}
      />
    </div>
  );
}

export function HandwrittenAnnotation({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-block font-hand text-xl md:text-2xl text-ink/80 leading-tight",
        className
      )}
    >
      {children}
    </span>
  );
}
