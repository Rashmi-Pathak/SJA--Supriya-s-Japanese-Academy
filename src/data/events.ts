export type EventCategory =
  | "All"
  | "Cultural Celebrations"
  | "Workshops"
  | "Speech Competitions"
  | "Classroom Activities";

export interface AcademyEvent {
  id: string;
  slug: string;
  title: string;
  category: Exclude<EventCategory, "All">;
  dateLabel: string;
  venue: string;
  description: string;
  highlights: string[];
  requiredAsset: string;
  imageSrc?: string;
}

/**
 * Editable academy events & cultural activities archive.
 * No fictional future dates are included; update with confirmed event dates & photos.
 */
export const EVENTS: AcademyEvent[] = [
  {
    id: "origami-calligraphy-workshop",
    slug: "origami-calligraphy-workshop",
    title: "Japanese Calligraphy & Origami Cultural Workshop",
    category: "Workshops",
    dateLabel: "Academy Archive",
    venue: "SJA Classroom & Online",
    description:
      "Hands-on cultural immersion introducing students to traditional brush strokes (Shodo), paper folding (Origami), and the aesthetics behind Japanese characters.",
    highlights: [
      "Guided brush-stroke practice for foundational Kanji",
      "Traditional Origami folding sessions",
      "Cultural storytelling and interactive Q&A",
    ],
    requiredAsset: "public/images/events/workshop-calligraphy.webp",
  },
  {
    id: "japanese-speech-showcase",
    slug: "japanese-speech-showcase",
    title: "Annual Japanese Speech & Expression Showcase",
    category: "Speech Competitions",
    dateLabel: "Academy Archive",
    venue: "Mumbai / Kalyan West",
    description:
      "Students across N5 to N2 prepare and deliver short speeches in Japanese, building stage confidence and natural intonation.",
    highlights: [
      "Original speeches written with mentor feedback",
      "Pronunciation and pitch-accent coaching",
      "Peer encouragement and certificate recognition",
    ],
    requiredAsset: "public/images/events/speech-showcase.webp",
  },
  {
    id: "seasonal-japan-celebration",
    slug: "seasonal-japan-celebration",
    title: "Sakura & Seasonal Japanese Culture Gathering",
    category: "Cultural Celebrations",
    dateLabel: "Academy Archive",
    venue: "SJA Community",
    description:
      "Exploring Japan's seasonal traditions—from Hanami cherry blossom appreciation to Tanabata wishes and Japanese tea etiquette.",
    highlights: [
      "Seasonal vocabulary and cultural idioms",
      "Interactive games and group activities",
      "Shared appreciation of Japanese traditions",
    ],
    requiredAsset: "public/images/events/cultural-gathering.webp",
  },
  {
    id: "jlpt-prep-clinic",
    slug: "jlpt-prep-clinic",
    title: "Interactive JLPT Reading & Listening Clinic",
    category: "Classroom Activities",
    dateLabel: "Academy Archive",
    venue: "Online & Offline",
    description:
      "Focused classroom activity sessions designed to build reading speed, listening focus, and exam-day calm.",
    highlights: [
      "Timed comprehension exercises",
      "Group discussion of tricky grammar nuances",
      "Personalized strategy tips from Supriya Teacher",
    ],
    requiredAsset: "public/images/events/classroom-clinic.webp",
  },
];

export const EVENT_CATEGORIES: EventCategory[] = [
  "All",
  "Cultural Celebrations",
  "Workshops",
  "Speech Competitions",
  "Classroom Activities",
];
