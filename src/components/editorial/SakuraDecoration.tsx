import { IMAGES } from "@/data/images";
import { cn } from "@/lib/utils";

interface SakuraDecorationProps {
  position?: "top-left" | "top-right" | "bottom-right";
  className?: string;
  imgClassName?: string;
}

export function SakuraDecoration({
  position = "top-left",
  className,
  imgClassName,
}: SakuraDecorationProps) {
  const isLeft = position === "top-left";
  const src = isLeft
    ? IMAGES.japan.sakuraLeft.src
    : IMAGES.japan.sakuraRight.src;

  const positionClasses = {
    "top-left": "top-0 left-0",
    "top-right": "top-0 right-0",
    "bottom-right": "bottom-0 right-0 rotate-180",
  };

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute z-10 select-none",
        positionClasses[position],
        className
      )}
    >
      <img
        src={src}
        alt=""
        className={cn(
          "w-44 sm:w-64 md:w-80 lg:w-[400px] h-auto mix-blend-multiply",
          imgClassName
        )}
      />
    </div>
  );
}

export function InkWashBackground({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("relative overflow-hidden ink-wash-bg washi-grain", className)}>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
