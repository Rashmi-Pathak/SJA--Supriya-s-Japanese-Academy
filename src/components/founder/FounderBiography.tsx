import { SectionLabel } from "@/components/editorial/EditorialPrimitives";
import { PaperTexture } from "@/components/editorial/PaperTexture";
import { FOUNDER_DATA } from "@/data/founder";

export function FounderBiography() {
  return (
    <PaperTexture variant="ivory" className="border-b border-border-warm">
      <section
        aria-labelledby="founder-journey-heading"
        className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20 space-y-12"
      >
        <div className="max-w-2xl space-y-2">
          <SectionLabel>Her Journey</SectionLabel>
          <h2
            id="founder-journey-heading"
            className="font-serif text-3xl sm:text-4xl font-medium text-ink"
          >
            A Decade of Japanese Language Education &amp; Cultural Bridge-Building
          </h2>
        </div>

        <div className="space-y-10">
          {FOUNDER_DATA.biographySections.map((section, idx) => (
            <div
              key={section.id}
              className="grid grid-cols-1 gap-4 border-t border-border-warm pt-8 md:grid-cols-12"
            >
              <div className="md:col-span-4 space-y-1">
                <span className="font-label text-[11px] font-semibold uppercase tracking-[0.16em] text-crimson">
                  0{idx + 1}
                </span>
                <h3 className="font-serif text-2xl font-medium text-ink">
                  {section.subheading}
                </h3>
              </div>
              <div className="md:col-span-8 space-y-4 text-base sm:text-lg leading-relaxed text-ink/80">
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </PaperTexture>
  );
}
