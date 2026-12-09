import { Briefcase, Compass, GraduationCap, HeartHandshake } from "lucide-react";
import { SectionLabel } from "@/components/editorial/EditorialPrimitives";
import { PaperTexture } from "@/components/editorial/PaperTexture";
import { FOUNDER_DATA } from "@/data/founder";

export function FounderTimeline() {
  return (
    <>
      {/* Education & Experience Timelines */}
      <PaperTexture variant="paper" className="border-b border-border-warm">
        <section
          aria-labelledby="founder-credentials-heading"
          className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Education & Credentials */}
            <div className="space-y-6">
              <div className="space-y-2">
                <SectionLabel>Academic &amp; Language Credentials</SectionLabel>
                <h2
                  id="founder-credentials-heading"
                  className="flex items-center gap-2.5 font-serif text-3xl font-medium text-ink"
                >
                  <GraduationCap className="h-6 w-6 text-crimson" />
                  Education &amp; Credentials
                </h2>
              </div>

              <ol className="relative space-y-6 border-l border-crimson/30 pl-6">
                {FOUNDER_DATA.educationAndCredentials.map((item) => (
                  <li key={item.id} className="relative">
                    <span
                      className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-crimson bg-soft-white"
                      aria-hidden="true"
                    />
                    <div className="rounded-sm border border-border-warm bg-soft-white p-4 shadow-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-serif text-xl font-medium text-ink">
                          {item.institutionOrRole}
                        </h3>
                        {item.dateLabel && (
                          <span className="rounded-sm bg-paper px-2 py-0.5 font-label text-[10px] font-semibold uppercase tracking-wider text-crimson">
                            {item.dateLabel}
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink/75">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Professional Experience */}
            <div className="space-y-6">
              <div className="space-y-2">
                <SectionLabel>Career &amp; Mentorship</SectionLabel>
                <h2 className="flex items-center gap-2.5 font-serif text-3xl font-medium text-ink">
                  <Briefcase className="h-6 w-6 text-crimson" />
                  Professional Experience
                </h2>
              </div>

              <ol className="relative space-y-6 border-l border-crimson/30 pl-6">
                {FOUNDER_DATA.professionalExperience.map((item) => (
                  <li key={item.id} className="relative">
                    <span
                      className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-crimson bg-soft-white"
                      aria-hidden="true"
                    />
                    <div className="rounded-sm border border-border-warm bg-soft-white p-4 shadow-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-serif text-xl font-medium text-ink">
                          {item.institutionOrRole}
                        </h3>
                        {item.dateLabel && (
                          <span className="rounded-sm bg-paper px-2 py-0.5 font-label text-[10px] font-semibold uppercase tracking-wider text-crimson">
                            {item.dateLabel}
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink/75">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <p className="text-xs leading-relaxed text-ink/60 italic">
                {FOUNDER_DATA.experienceDisclaimer}
              </p>
            </div>
          </div>
        </section>
      </PaperTexture>

      {/* Teaching Philosophy & Closing Signature */}
      <PaperTexture variant="ivory" className="border-b border-border-warm">
        <section
          aria-labelledby="founder-philosophy-heading"
          className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20 space-y-14"
        >
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <SectionLabel>Teaching Philosophy</SectionLabel>
            <h2
              id="founder-philosophy-heading"
              className="font-serif text-3xl sm:text-4xl font-medium text-ink"
            >
              Vision &amp; Mission
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="rounded-sm border border-border-warm bg-soft-white p-7 sm:p-8 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-crimson">
                <Compass className="h-5 w-5" />
                <h3 className="font-label text-xs font-semibold uppercase tracking-[0.16em]">
                  {FOUNDER_DATA.philosophy.visionTitle}
                </h3>
              </div>
              <p className="font-serif text-2xl leading-relaxed text-ink">
                &ldquo;{FOUNDER_DATA.philosophy.vision}&rdquo;
              </p>
            </article>

            <article className="rounded-sm border border-border-warm bg-soft-white p-7 sm:p-8 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-crimson">
                <HeartHandshake className="h-5 w-5" />
                <h3 className="font-label text-xs font-semibold uppercase tracking-[0.16em]">
                  {FOUNDER_DATA.philosophy.missionTitle}
                </h3>
              </div>
              <p className="font-serif text-2xl leading-relaxed text-ink">
                &ldquo;{FOUNDER_DATA.philosophy.mission}&rdquo;
              </p>
            </article>
          </div>

          <div className="mx-auto max-w-3xl text-center space-y-6">
            <p className="text-base sm:text-lg leading-relaxed text-ink/80">
              {FOUNDER_DATA.philosophy.note}
            </p>

            {/* Japanese Closing & Script Signature */}
            <div className="pt-6 border-t border-border-warm space-y-4">
              <p
                lang="ja"
                className="font-jp text-xl sm:text-2xl font-medium tracking-wide text-ink"
              >
                {FOUNDER_DATA.closing.japanese}
              </p>

              <div className="inline-block pt-2">
                <p className="font-hand text-4xl sm:text-5xl text-crimson">
                  {FOUNDER_DATA.closing.signature}
                </p>
                <div
                  className="mx-auto mt-1 h-px w-48 bg-gradient-to-r from-transparent via-crimson/55 to-transparent"
                  aria-hidden="true"
                />
                <p className="mt-2 font-label text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/70">
                  {FOUNDER_DATA.closing.title}
                </p>
                <p className="text-xs text-ink/60">
                  {FOUNDER_DATA.closing.academy}
                </p>
              </div>
            </div>
          </div>
        </section>
      </PaperTexture>
    </>
  );
}
