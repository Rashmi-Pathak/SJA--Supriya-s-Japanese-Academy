import type { Metadata } from "next";
import { PageHeader } from "@/components/editorial/PageHeader";
import { AlumniSection } from "@/components/alumni/AlumniSection";
import { ALUMNI_SECTION_COPY } from "@/data/alumni";

export const metadata: Metadata = {
  title: "Alumni Success Stories",
  description:
    "Meet members of the Supriya's Japanese Academy learning community and discover the Japan-connected careers and opportunities they have pursued.",
  alternates: { canonical: "/alumni" },
};

export default function AlumniPage() {
  return (
    <>
      <PageHeader
        label={ALUMNI_SECTION_COPY.eyebrow}
        japaneseLabel={ALUMNI_SECTION_COPY.japaneseLabel}
        japaneseMeaning={ALUMNI_SECTION_COPY.japaneseMeaning}
        title={ALUMNI_SECTION_COPY.heading}
        description={`${ALUMNI_SECTION_COPY.supportingLine} ${ALUMNI_SECTION_COPY.intro}`}
      />

      <AlumniSection showFullPageLink={false} />
    </>
  );
}
