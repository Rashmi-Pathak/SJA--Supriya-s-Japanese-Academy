export interface FounderTimelineItem {
  id: string;
  institutionOrRole: string;
  detail: string;
  dateLabel?: string;
}

export interface FounderBioSection {
  id: string;
  subheading: string;
  paragraphs: string[];
}

export const FOUNDER_DATA = {
  name: "Supriya Dhatrak",
  publicSignature: "Supriya Gaikar Dhatrak",
  role: "Founder & Director, Supriya’s Japanese Academy",
  descriptors: [
    "Japanese Language Educator",
    "Translator",
    "Interpreter",
    "Consular Services Specialist",
    "Visa Advisor",
    "M.A. in Japanese Language",
    "Open to Freelancing (Translation & Interpretation)",
  ],
  freelanceNote:
    "Open to Freelancing: Available for Japanese translation, interpretation, and cross-cultural language assignments.",
  greeting: "Minasan, Konnichiwa!",
  heroTitle: "Meet Supriya Dhatrak",
  heroSubtitle: "Founder & Director, Supriya’s Japanese Academy",
  heroIntro:
    "I am Supriya Dhatrak, an accomplished Japanese language educator and the Founder of Supriya’s Japanese Academy (SJA), with over a decade of experience in Japanese language education, translation, and Japan-related professional services.",
  biographySections: [
    {
      id: "academic-foundations",
      subheading: "Academic Foundations",
      paragraphs: [
        "My academic journey began at B.K. Birla College of Arts, Science and Commerce, Kalyan, where I secured Second Rank in the HSC examinations. I subsequently graduated from Ramnarain Ruia College, Mumbai, with a Bachelor’s Degree in Mass Media (Advertising).",
      ],
    },
    {
      id: "hospitality-and-teaching",
      subheading: "From Hospitality to Japanese Language Education",
      paragraphs: [
        "My association with the Japanese language began shortly after completing my HSC. I started my professional career as a Japanese Guest Relations Executive with prestigious five-star hospitality brands, including Holiday Inn and Grand Hyatt. This experience provided me with valuable opportunities to interact with Japanese nationals and develop a deeper understanding of Japanese culture, communication, and hospitality.",
        "Since 2017, I have been associated with B.K. Birla College, Kalyan, where I teach Japanese language and mentor students aspiring to achieve success in the Japanese Language Proficiency Test (JLPT) and other Japan-related examinations.",
      ],
    },
    {
      id: "credentials-and-media",
      subheading: "Certifications, Master’s Studies & Cross-Cultural Work",
      paragraphs: [
        "With over a decade of professional experience, I have successfully completed all four levels of Japanese language proficiency and hold a Japanese Language Teacher Training Certification jointly recognised by the Ministries of Japan and India.",
        "Further strengthening my academic credentials, I earned my Master of Arts in Japanese Language from Tilak Maharashtra Vidyapeeth, Pune, in 2024.",
        "Beyond academics, I contribute to cross-cultural communication through my work as a Freelance Japanese Translator for the popular animated television series Ninja Hattori, aired on Nickelodeon.",
      ],
    },
    {
      id: "consular-and-visa-work",
      subheading: "Consular Services & Visa Advisory",
      paragraphs: [
        "Currently, I also serve as a Specialist in Consular Services at the Consulate-General of Japan, where my professional responsibilities include consular-related services and visa advisory work. This experience has further broadened my understanding of Japan-related procedures, documentation, and cross-cultural interactions.",
      ],
    },
  ] satisfies FounderBioSection[],
  educationAndCredentials: [
    {
      id: "edu-birla",
      institutionOrRole: "B.K. Birla College of Arts, Science and Commerce, Kalyan",
      detail: "HSC; secured Second Rank.",
    },
    {
      id: "edu-ruia",
      institutionOrRole: "Ramnarain Ruia College, Mumbai",
      detail: "Bachelor’s Degree in Mass Media (Advertising).",
    },
    {
      id: "edu-tmv",
      institutionOrRole: "Tilak Maharashtra Vidyapeeth, Pune",
      detail: "M.A. in Japanese Language, 2024.",
      dateLabel: "2024",
    },
    {
      id: "cred-teacher-training",
      institutionOrRole: "Japanese Language Teacher Training Certification",
      detail: "Jointly recognised by the Ministries of Japan and India.",
    },
    {
      id: "cred-proficiency",
      institutionOrRole: "Japanese Language Proficiency",
      detail: "Completed all four levels of Japanese language proficiency.",
    },
  ] satisfies FounderTimelineItem[],
  professionalExperience: [
    {
      id: "exp-hospitality",
      institutionOrRole: "Holiday Inn and Grand Hyatt",
      detail: "Japanese Guest Relations Executive with Holiday Inn and Grand Hyatt.",
    },
    {
      id: "exp-birla-teaching",
      institutionOrRole: "B.K. Birla College, Kalyan",
      detail:
        "Japanese language teaching and student mentoring at B.K. Birla College, Kalyan, since 2017.",
      dateLabel: "Since 2017",
    },
    {
      id: "exp-ninja-hattori",
      institutionOrRole: "Ninja Hattori (Nickelodeon)",
      detail:
        "Freelance Japanese Translator for Ninja Hattori, aired on Nickelodeon.",
    },
    {
      id: "exp-consulate",
      institutionOrRole: "Consulate-General of Japan",
      detail:
        "Consular services and visa advisory work at the Consulate-General of Japan.",
    },
  ] satisfies FounderTimelineItem[],
  experienceDisclaimer:
    "Her consular role is part of her individual professional experience and does not imply institutional affiliation with or endorsement of Supriya’s Japanese Academy.",
  philosophy: {
    visionTitle: "Vision",
    vision:
      "To make Japanese language learning accessible, practical, engaging, and rewarding.",
    missionTitle: "Mission",
    mission:
      "To inspire learners to go beyond learning Japanese and truly experience the language, culture, and opportunities that Japan has to offer.",
    note: "I believe that learning a language goes beyond mastering grammar and vocabulary — it is about understanding a culture, building meaningful connections, and discovering new opportunities.",
  },
  closing: {
    japanese: "どうぞよろしくお願いいたします！",
    signature: "Supriya Gaikar Dhatrak",
    title: "Founder & Director",
    academy: "Supriya’s Japanese Academy",
  },
} as const;
