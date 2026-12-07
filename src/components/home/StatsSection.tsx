import { NumberTicker } from "@/components/animations/NumberTicker";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SectionLabel } from "@/components/editorial/EditorialPrimitives";
import { PaperTexture } from "@/components/editorial/PaperTexture";
import { SITE_CONFIG } from "@/data/site";

export function StatsSection() {
  return (
    <PaperTexture variant="paper" className="border-b border-border-warm">
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <ScrollReveal className="mb-10 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <SectionLabel>Academy at a Glance</SectionLabel>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-medium text-ink">
              A Decade of Dedicated Japanese Learning
            </h2>
          </div>
          <p className="text-xs text-ink/55">
            Figures from the existing academy website (editable in{" "}
            <code className="font-mono">src/data/site.ts</code>)
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-2 divide-y divide-border-warm sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {SITE_CONFIG.stats.map((stat, idx) => (
            <ScrollReveal
              key={stat.label}
              delay={idx * 0.08}
              className="flex flex-col justify-between px-4 py-6 sm:px-6 lg:py-2"
            >
              <div className="font-serif text-5xl sm:text-6xl font-medium tracking-tight text-crimson">
                <NumberTicker value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-3">
                <p className="text-sm sm:text-base font-medium text-ink">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-xs text-ink/55">{stat.note}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </PaperTexture>
  );
}
