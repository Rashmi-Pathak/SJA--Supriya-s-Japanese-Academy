export const SITE_CONFIG = {
  name: "Supriya's Japanese Academy",
  shortName: "SJA",
  tagline: "Learn · Explore · Grow",
  quote: "A small step in Japanese, a big step for your future.",
  established: 2014,
  founder: {
    name: "Supriya Gaikar",
    fullName: "Mrs. Supriya Gaikar Dhatrak",
    role: "Founder & Japanese Language Educator",
    intro:
      "Supriya's Japanese Academy was established in 2014 with a vision of spreading the importance of foreign language learning, particularly Japanese.",
    philosophy:
      "At SJA, students don't just prepare for an examination. They build a foundation that allows them to understand, use, and enjoy the Japanese language with confidence and cultural appreciation.",
    personalMessage:
      "Language is a bridge between worlds. Whether you are beginning with your very first Hiragana stroke or preparing for upper-intermediate fluency, we walk every step of the journey together.",
    confirmedHighlights: [
      "Founded Supriya's Japanese Academy in 2014",
      "Structured JLPT N5 to N1 instruction & customized guidance",
      "Online and offline teaching across Mumbai / Kalyan West & beyond",
    ],
  },
  contact: {
    phone: "+91-9702954888",
    secondaryPhone: "+91-9594840462",
    whatsappNumber: "919702954888",
    whatsappPrefill:
      "Hello, I would like to enquire about Japanese language courses at Supriya's Japanese Academy.",
    email: "supriyasjapacademy@gmail.com",
    regionLabel: "Mumbai & Kalyan West (Online & Offline)",
    addressNote:
      "Offline classes in Mumbai / Kalyan West region (exact centre details shared upon enquiry).",
    learningModes: ["Online Live Classes", "Offline Classroom Sessions"],
  },
  social: {
    instagram: "https://www.instagram.com/",
    youtube: "https://www.youtube.com/",
    facebook: "https://www.facebook.com/",
  },
  /**
   * Existing website figures displayed on supriyasjapacademy.com.
   * Marked editable pending academy confirmation before final publication.
   */
  stats: [
    {
      value: 350,
      suffix: "+",
      label: "Enrolling",
      note: "Existing website figure",
    },
    {
      value: 86,
      suffix: "",
      label: "Countries for JLPT Test",
      note: "JLPT global reach",
    },
    {
      value: 8,
      suffix: "",
      label: "JLPT Test Centres in India",
      note: "National test centres",
    },
    {
      value: 555,
      suffix: "+",
      label: "Happy Students",
      note: "Existing website figure",
    },
  ],
  /**
   * Reference admissions banner details (editable; confirm with academy before publishing).
   */
  upcomingAdmissions: {
    badge: "Next Batch Admissions",
    courseTitle: "JLPT N5 — Complete Beginners",
    subtitle: "Structured foundation for first-time learners (Batch details editable)",
    details: [
      { label: "Starting", value: "Upcoming Batch (Confirm Date)" },
      { label: "Duration", value: "6 Months (Reference)" },
      { label: "Schedule", value: "Twice a week (Reference)" },
      { label: "Format", value: "Online & Offline options" },
    ],
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Courses", href: "/courses", hasDropdown: true },
  { label: "Achievements", href: "/achievements" },
  { label: "Events & Workshops", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;

export function getWhatsAppUrl(customMessage?: string) {
  const text = encodeURIComponent(
    customMessage ?? SITE_CONFIG.contact.whatsappPrefill
  );
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${text}`;
}
