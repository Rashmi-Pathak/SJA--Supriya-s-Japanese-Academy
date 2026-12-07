import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface PaperTextureProps {
  children: ReactNode;
  variant?: "ivory" | "paper" | "blush" | "beige" | "inkwash";
  className?: string;
}

const variantClasses: Record<NonNullable<PaperTextureProps["variant"]>, string> = {
  ivory: "bg-washi",
  paper: "bg-paper",
  blush: "bg-gradient-to-br from-blush via-sakura/45 to-washi",
  beige: "bg-beige/55",
  inkwash: "ink-wash-bg",
};

export function PaperTexture({
  children,
  variant = "ivory",
  className,
}: PaperTextureProps) {
  return (
    <div className={cn("washi-grain washi-fibers", variantClasses[variant], className)}>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
