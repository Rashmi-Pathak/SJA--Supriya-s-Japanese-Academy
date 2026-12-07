export type AchievementCategory =
  | "All"
  | "JLPT Certificates"
  | "Speech Competitions"
  | "Awards & Recognition"
  | "Group Celebrations";

export interface AchievementItem {
  id: string;
  title: string;
  category: Exclude<AchievementCategory, "All">;
  description: string;
  year: string;
  level: string;
  studentName?: string;
  requiredAsset: string;
  imageSrc?: string;
  featured?: boolean;
}

/**
 * Editable student achievements & gallery milestones.
 * Populate `imageSrc` with authentic academy photographs in /public/images/achievements/.
 */
export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "jlpt-group-certificates",
    title: "JLPT Certification Cohort Celebration",
    category: "Group Celebrations",
    description:
      "Students celebrating their Japanese Language Proficiency Test milestones together with Supriya Teacher.",
    year: "Editable Year",
    level: "JLPT N5 – N1",
    requiredAsset: "public/images/achievements/jlpt-group-celebration.webp",
    featured: true,
  },
  {
    id: "jlpt-n5-n4-certs",
    title: "JLPT N5 & N4 Certificate Recipients",
    category: "JLPT Certificates",
    description:
      "Dedicated learners receiving official JLPT certificates after months of structured preparation.",
    year: "Editable Year",
    level: "JLPT N5 / N4",
    requiredAsset: "public/images/achievements/certificates-01.webp",
  },
  {
    id: "speech-competition",
    title: "Japanese Speech Competition Participation",
    category: "Speech Competitions",
    description:
      "SJA students presenting speeches in Japanese, demonstrating pronunciation, poise, and cultural understanding.",
    year: "Editable Year",
    level: "All Levels",
    requiredAsset: "public/images/achievements/speech-competition-01.webp",
  },
  {
    id: "n3-n2-milestone",
    title: "Intermediate & Advanced JLPT Success",
    category: "JLPT Certificates",
    description:
      "Celebrating students advancing into N3, N2, and N1 proficiency for academic and career pathways.",
    year: "Editable Year",
    level: "JLPT N3 / N2 / N1",
    requiredAsset: "public/images/achievements/certificates-02.webp",
  },
  {
    id: "academy-recognition",
    title: "Cultural & Academic Recognition",
    category: "Awards & Recognition",
    description:
      "Recognition moments from regional Japanese language and cultural gatherings.",
    year: "Editable Year",
    level: "Academy Milestone",
    requiredAsset: "public/images/achievements/recognition-01.webp",
  },
  {
    id: "classroom-milestone",
    title: "Batch Completion & Certificate Distribution",
    category: "Group Celebrations",
    description:
      "Warm classroom celebrations marking the completion of another successful cohort.",
    year: "Editable Year",
    level: "JLPT N5",
    requiredAsset: "public/images/achievements/batch-celebration-01.webp",
  },
];

export const ACHIEVEMENT_CATEGORIES: AchievementCategory[] = [
  "All",
  "JLPT Certificates",
  "Speech Competitions",
  "Awards & Recognition",
  "Group Celebrations",
];
