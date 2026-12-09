import { WHATSAPP_NUMBER } from "@/config/contact";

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
    greeting: "Minasan, Konnichiwa!",
    intro:
      "Supriya's Japanese Academy was established in 2014 with a vision of spreading the importance of foreign language learning, particularly Japanese.",
    philosophy:
      "My mission is to make Japanese learning accessible, engaging, and rewarding for all learners who wish to explore Japan's rich culture and opportunities through its language.",
    personalMessage:
      "My mission is to make Japanese learning accessible, engaging, and rewarding for all learners who wish to explore Japan’s rich culture and opportunities through its language.",
    bioParagraphs: [
      "I am an alumna of Birla College of Arts, Kalyan (Mumbai), where I secured 2nd Rank in HSC, and later graduated from Ruia College, Mumbai, with a Bachelor’s Degree in Mass Media (Advertising).",
      "My journey with the Japanese language began soon after completing HSC. Right after my final results, I started my professional career as a Japanese Guest Relations Executive with prestigious 5-star hotel properties such as Holiday Inn and Grand Hyatt.",
      "Since 2017, I have been teaching Japanese language at B.K. Birla College, Kalyan, training and guiding students towards success in the Japanese Language Proficiency Test (JLPT) and other Japan Government examinations.",
      "With over a decade of teaching experience, I have successfully completed four levels of the Japanese language and hold a Teacher Training Certification jointly recognized by the Ministry of Japan and the Ministry of India.",
      "In 2024, I earned my Master of Arts (Japanese Language) from Tilak Maharashtra Vidyapeeth, Pune, further strengthening my academic foundation in Japanese studies.",
      "Apart from teaching, I also work as a Freelance Translator for the popular cartoon series “Ninja Hattori”, aired on Nickelodeon Channel, contributing to cross-cultural exchange through language and media.",
      "My mission is to make Japanese learning accessible, engaging, and rewarding for all learners who wish to explore Japan’s rich culture and opportunities through its language.",
    ],
    confirmedHighlights: [
      "Founded Supriya's Japanese Academy in 2014 (10+ years of teaching experience)",
      "M.A. in Japanese Language from Tilak Maharashtra Vidyapeeth, Pune (2024)",
      "Teacher Training Certification jointly recognized by the Ministry of Japan & Ministry of India",
      "Teaching Japanese at B.K. Birla College, Kalyan since 2017",
      "Freelance Translator for “Ninja Hattori” (Nickelodeon Channel)",
      "Former Japanese Guest Relations Executive at Holiday Inn & Grand Hyatt",
    ],
  },
  contact: {
    phone: "+91-9702954888",
    secondaryPhone: "+91-9594840462",
    whatsappNumber: WHATSAPP_NUMBER,
    whatsappPrefill:
      "Hello, I would like to enquire about Japanese language courses at Supriya's Japanese Academy.",
    email: "supriyasjapacademy@gmail.com",
    regionLabel: "Kalyan West, Maharashtra (Online & Offline)",
    addressNote:
      "Second Floor, Khadakpada, Flower Valley, Fairy Tale Building, Shop No. 102, Kalyan, Maharashtra 421301, India.",
    googleMapsUrl:
      "https://www.google.com/maps/place/Supriya's+Japanese+Academy/@19.2550857,73.1385655,17z/data=!3m2!4b1!5s0x3be79686abe11a79:0x6674c1ecfa3e16ae!4m6!3m5!1s0x3be797bee6416d03:0xfd1783bb9d9962c!8m2!3d19.2550807!4d73.1411404!16s%2Fg%2F11lkzshrmb?entry=ttu",
    learningModes: ["Online Live Classes", "Offline Classroom Sessions"],
  },
  social: {
    instagram:
      "https://www.instagram.com/supriyasjapacademy?bqrl=aWpnc2t6OW11M2l3&utm_source=qr",
    youtube: "https://www.youtube.com/",
    facebook: "https://www.facebook.com/share/1CPRAc4ZHC/?mibextid=wwXIfr",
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
      value: 103,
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
  { label: "About", href: "/about", hasAboutDropdown: true },
  { label: "Courses", href: "/courses", hasDropdown: true },
  { label: "Achievements", href: "/achievements" },
  { label: "Alumni & Reviews", href: "/alumni-reviews" },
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
