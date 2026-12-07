export interface TestimonialItem {
  id: string;
  studentName: string;
  level: string;
  quote: string;
  courseContext: string;
  photoNote: string;
  photoSrc?: string;
  isReferencePlaceholder?: boolean;
  featured?: boolean;
}

/**
 * Editable student testimonials.
 * Note: Replace placeholder entries with academy-confirmed, permission-approved student reviews and portraits.
 */
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "aditi-s",
    studentName: "Aditi S.",
    level: "JLPT N3 Student",
    quote:
      "Supriya Teacher is very supportive and helpful. Her teaching style is clear and structured, and she always motivates us to keep going. Thanks to SJA, I was able to clear my JLPT N3!",
    courseContext: "Reference sample from academy design brief",
    photoNote: "student-aditi.webp — Confirmed student portrait",
    isReferencePlaceholder: true,
    featured: true,
  },
  {
    id: "student-n5-sample",
    studentName: "SJA Learner (Editable Slot)",
    level: "JLPT N5 Cohort",
    quote:
      "Starting Japanese felt intimidating at first, especially the scripts. The step-by-step classroom practice and patient guidance made Hiragana, Katakana, and basic conversation feel natural.",
    courseContext: "Editable placeholder — replace with verified student review",
    photoNote: "student-02.webp — Confirmed student portrait",
    isReferencePlaceholder: true,
  },
  {
    id: "student-n4-sample",
    studentName: "SJA Learner (Editable Slot)",
    level: "JLPT N4 Cohort",
    quote:
      "Beyond grammar and exam preparation, learning about Japanese etiquette and cultural context in class made every session something I looked forward to each week.",
    courseContext: "Editable placeholder — replace with verified student review",
    photoNote: "student-03.webp — Confirmed student portrait",
    isReferencePlaceholder: true,
  },
  {
    id: "student-online-sample",
    studentName: "SJA Learner (Editable Slot)",
    level: "Online & Customized Batch",
    quote:
      "Even in online sessions, the personal attention and interactive speaking drills ensured every student participated and felt confident.",
    courseContext: "Editable placeholder — replace with verified student review",
    photoNote: "student-04.webp — Confirmed student portrait",
    isReferencePlaceholder: true,
  },
];
