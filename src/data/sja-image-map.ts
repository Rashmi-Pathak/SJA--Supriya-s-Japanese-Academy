export interface SjaImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  category:
    | "founder-and-academy"
    | "student-achievements"
    | "classroom-and-learning"
    | "cultural-events"
    | "events-and-recognition"
    | "group-photos"
    | "online-classes-hidden";
  caption?: string;
}

/**
 * Centralized placement map for the 40 authentic SJA photographs in /public/images/sja/.
 * Note: `review-before-publication/online-classes/` assets are intentionally excluded from public rendering
 * until participant consent is confirmed and visible names are blurred/removed.
 */
export const SJA_IMAGES = {
  homepage: {
    founderArchive: [
      {
        src: "/images/sja/founder-and-academy/03_founder_with_japanese_educator_archive.png",
        alt: "Historical academy photograph with Japanese educator",
        width: 768,
        height: 1299,
        category: "founder-and-academy",
        caption: "Historical academy exchange",
      },
      {
        src: "/images/sja/founder-and-academy/05_founder_with_japanese_guest_archive.webp",
        alt: "Historical academy photograph with Japanese guest",
        width: 1254,
        height: 1536,
        category: "founder-and-academy",
        caption: "Academy archive moment",
      },
    ] satisfies SjaImageAsset[],
    achievementsPreview: [
      {
        src: "/images/sja/student-achievements/24_students_holding_certificates_group.jpg",
        alt: "Group of SJA students holding Japanese language certificates together",
        width: 1512,
        height: 1512,
        category: "student-achievements",
        caption: "Students celebrating certificate milestones",
      },
      {
        src: "/images/sja/student-achievements/21_student_with_trophy.jpg",
        alt: "Student holding an award trophy at an academy recognition moment",
        width: 1258,
        height: 2048,
        category: "student-achievements",
        caption: "Competition & recognition trophy",
      },
      {
        src: "/images/sja/student-achievements/09_student_certificate_event_background.jpg",
        alt: "Student holding certificate at an academy event venue",
        width: 1200,
        height: 1500,
        category: "student-achievements",
        caption: "Certificate presentation milestone",
      },
      {
        src: "/images/sja/student-achievements/25_two_students_with_certificates.jpg",
        alt: "Two students holding their Japanese language certificates",
        width: 1257,
        height: 801,
        category: "student-achievements",
        caption: "Shared JLPT learning milestone",
      },
    ] satisfies SjaImageAsset[],
    eventsPreview: [
      {
        src: "/images/sja/cultural-events/cultural-exchange-saree.jpg",
        alt: "Japanese cultural exchange participants wearing traditional Indian sarees at SJA",
        width: 1024,
        height: 1024,
        category: "cultural-events",
        caption: "Cross-cultural exchange celebration",
      },
      {
        src: "/images/sja/cultural-events/16_cultural_workshop_group_activity.jpg",
        alt: "Students engaged in a Japanese cultural workshop activity",
        width: 1076,
        height: 1077,
        category: "cultural-events",
        caption: "Cultural workshop session",
      },
      {
        src: "/images/sja/cultural-events/28_students_cultural_festival_group.jpg",
        alt: "Students in coordinated traditional attire during a cultural celebration",
        width: 1600,
        height: 1524,
        category: "cultural-events",
        caption: "Traditional cultural celebration",
      },
      {
        src: "/images/sja/cultural-events/29_students_performance_stage.jpg",
        alt: "Students performing on stage during a Japanese cultural event",
        width: 1600,
        height: 1523,
        category: "cultural-events",
        caption: "Stage performance showcase",
      },
    ] satisfies SjaImageAsset[],
  },

  about: {
    classroomGallery: [
      {
        src: "/images/sja/classroom-and-learning/18_classroom_teaching_session.jpg",
        alt: "Interactive Japanese classroom teaching session at SJA",
        width: 1600,
        height: 1200,
        category: "classroom-and-learning",
        caption: "Interactive classroom teaching",
      },
      {
        src: "/images/sja/classroom-and-learning/17_classroom_group_photo_01.jpg",
        alt: "Group of students in the SJA classroom",
        width: 1600,
        height: 900,
        category: "classroom-and-learning",
        caption: "Classroom cohort community",
      },
      {
        src: "/images/sja/classroom-and-learning/23_classroom_group_learning_session.jpg",
        alt: "Students learning Japanese together in a classroom session",
        width: 1600,
        height: 1200,
        category: "classroom-and-learning",
        caption: "Focused group learning",
      },
    ] satisfies SjaImageAsset[],
    historicalArchive: [
      {
        src: "/images/sja/founder-and-academy/02_founder_certificate_presentation_archive.webp",
        alt: "Historical certificate presentation photograph from the academy archive",
        width: 1152,
        height: 1536,
        category: "founder-and-academy",
        caption: "Historical certificate presentation (Archive)",
      },
      {
        src: "/images/sja/founder-and-academy/03_founder_with_japanese_educator_archive.png",
        alt: "Historical photograph with a Japanese educator",
        width: 768,
        height: 1299,
        category: "founder-and-academy",
        caption: "Academic exchange (Archive)",
      },
    ] satisfies SjaImageAsset[],
  },

  founder: {
    historicalPhotos: [
      {
        src: "/images/sja/founder-and-academy/02_founder_certificate_presentation_archive.webp",
        alt: "Historical certificate presentation photograph",
        width: 1152,
        height: 1536,
        category: "founder-and-academy",
        caption: "Historical certificate presentation",
      },
      {
        src: "/images/sja/founder-and-academy/03_founder_with_japanese_educator_archive.png",
        alt: "Historical photograph with a Japanese educator",
        width: 768,
        height: 1299,
        category: "founder-and-academy",
        caption: "With Japanese educator (Archive)",
      },
      {
        src: "/images/sja/founder-and-academy/05_founder_with_japanese_guest_archive.webp",
        alt: "Historical photograph with a Japanese guest",
        width: 1254,
        height: 1536,
        category: "founder-and-academy",
        caption: "With Japanese guest (Archive)",
      },
      {
        src: "/images/sja/founder-and-academy/05_founder_with_student_or_colleague_archive.jpg",
        alt: "Academy two-person archival photograph",
        width: 960,
        height: 1280,
        category: "founder-and-academy",
        caption: "Academy archive photograph",
      },
    ] satisfies SjaImageAsset[],
    certificateDocuments: [
      {
        src: "/images/sja/founder-and-academy/02_supriya_certificate_document.jpg",
        alt: "Certificate document from the founder archive",
        width: 702,
        height: 960,
        category: "founder-and-academy",
        caption: "Founder credential document (Archive)",
      },
      {
        src: "/images/sja/founder-and-academy/11_japanese_language_certificate_document.jpg",
        alt: "Japanese language certificate document from the academy archive",
        width: 976,
        height: 1440,
        category: "founder-and-academy",
        caption: "Japanese language certificate document (Archive)",
      },
    ] satisfies SjaImageAsset[],
  },

  achievementsPage: [
    {
      src: "/images/sja/student-achievements/24_students_holding_certificates_group.jpg",
      alt: "Group of students holding certificates together",
      width: 1512,
      height: 1512,
      category: "student-achievements",
    },
    {
      src: "/images/sja/student-achievements/21_student_with_trophy.jpg",
      alt: "Student holding an award trophy",
      width: 1258,
      height: 2048,
      category: "student-achievements",
    },
    {
      src: "/images/sja/student-achievements/06_student_certificate_yellow_top.jpg",
      alt: "Student holding a Japanese language certificate",
      width: 782,
      height: 1280,
      category: "student-achievements",
    },
    {
      src: "/images/sja/student-achievements/07_student_certificate_pink_shirt.jpg",
      alt: "Student holding a Japanese language certificate",
      width: 923,
      height: 1280,
      category: "student-achievements",
    },
    {
      src: "/images/sja/student-achievements/08_student_certificate_white_top.jpg",
      alt: "Student holding a Japanese language certificate",
      width: 847,
      height: 1599,
      category: "student-achievements",
    },
    {
      src: "/images/sja/student-achievements/09_student_certificate_event_background.jpg",
      alt: "Student holding certificate at an event venue",
      width: 1200,
      height: 1500,
      category: "student-achievements",
    },
    {
      src: "/images/sja/student-achievements/10_student_certificate_black_striped_top.jpg",
      alt: "Student holding a Japanese language certificate",
      width: 2048,
      height: 2048,
      category: "student-achievements",
    },
    {
      src: "/images/sja/student-achievements/12_student_certificate_mint_top.jpg",
      alt: "Student holding a Japanese language certificate",
      width: 2048,
      height: 2048,
      category: "student-achievements",
    },
    {
      src: "/images/sja/student-achievements/13_student_certificate_red_top.jpg",
      alt: "Student holding a Japanese language certificate",
      width: 2048,
      height: 2048,
      category: "student-achievements",
    },
    {
      src: "/images/sja/student-achievements/22_students_group_achievement_photo.jpg",
      alt: "Students posing together in an achievement photograph",
      width: 1290,
      height: 1326,
      category: "student-achievements",
    },
    {
      src: "/images/sja/events-and-recognition/19_students_stage_recognition_event.jpg",
      alt: "Students recognized on stage at an academy event",
      width: 1600,
      height: 900,
      category: "events-and-recognition",
    },
  ] satisfies SjaImageAsset[],

  eventsPage: {
    cultural: [
      {
        src: "/images/sja/events/event-whatsapp-01.jpeg",
        alt: "SJA students and Japanese visitors posing together in the decorated classroom",
        width: 1600,
        height: 1200,
        category: "cultural-events",
      },
      {
        src: "/images/sja/events/event-whatsapp-02.jpeg",
        alt: "Japanese guests welcomed with traditional shawls and hospitality at SJA",
        width: 1600,
        height: 1200,
        category: "cultural-events",
      },
      {
        src: "/images/sja/events/event-whatsapp-03.jpeg",
        alt: "Native Japanese sensei leading an interactive classroom session at SJA",
        width: 1600,
        height: 1200,
        category: "cultural-events",
      },
      {
        src: "/images/sja/events/event-whatsapp-04.jpeg",
        alt: "Supriya Dhatrak and students welcoming Japanese guests with a floral bouquet",
        width: 1600,
        height: 1200,
        category: "cultural-events",
      },
      {
        src: "/images/sja/cultural-events/14_students_japanese_calligraphy_activity.jpg",
        alt: "Students participating in Japanese calligraphy",
        width: 2048,
        height: 2048,
        category: "cultural-events",
      },
      {
        src: "/images/sja/cultural-events/15_students_cultural_costume_activity.jpg",
        alt: "Students in traditional cultural attire",
        width: 1600,
        height: 1600,
        category: "cultural-events",
      },
      {
        src: "/images/sja/cultural-events/16_cultural_workshop_group_activity.jpg",
        alt: "Students at a cultural workshop activity",
        width: 1076,
        height: 1077,
        category: "cultural-events",
      },
      {
        src: "/images/sja/cultural-events/20_students_cultural_event_group.jpg",
        alt: "Students gathered at a cultural event",
        width: 650,
        height: 1156,
        category: "cultural-events",
      },
      {
        src: "/images/sja/cultural-events/28_students_cultural_festival_group.jpg",
        alt: "Students in coordinated traditional attire at a cultural festival",
        width: 1600,
        height: 1524,
        category: "cultural-events",
      },
      {
        src: "/images/sja/cultural-events/29_students_performance_stage.jpg",
        alt: "Students performing on stage",
        width: 1600,
        height: 1523,
        category: "cultural-events",
      },
      {
        src: "/images/sja/cultural-events/30_students_group_performance_event.jpg",
        alt: "Students at a group cultural performance",
        width: 1587,
        height: 1512,
        category: "cultural-events",
      },
      {
        src: "/images/sja/cultural-events/04_academy_cultural_group_photo_01.png",
        alt: "Group photograph at an academy cultural gathering",
        width: 768,
        height: 576,
        category: "cultural-events",
      },
    ] satisfies SjaImageAsset[],
    recognition: [
      {
        src: "/images/sja/events-and-recognition/19_students_stage_recognition_event.jpg",
        alt: "Students at a stage recognition event",
        width: 1600,
        height: 900,
        category: "events-and-recognition",
      },
      {
        src: "/images/sja/events-and-recognition/26_academy_event_award_group.jpg",
        alt: "Academy group at a formal award event",
        width: 1200,
        height: 1600,
        category: "events-and-recognition",
      },
      {
        src: "/images/sja/events-and-recognition/27_academy_association_group_event.jpg",
        alt: "Academy group at an association event",
        width: 1600,
        height: 1200,
        category: "events-and-recognition",
      },
      {
        src: "/images/sja/events-and-recognition/08_academy_award_ceremony.webp",
        alt: "Award presentation photograph",
        width: 300,
        height: 219,
        category: "events-and-recognition",
      },
    ] satisfies SjaImageAsset[],
  },

  groupPhotos: [
    {
      src: "/images/sja/group-photos/01_students_group_event_stage.jpg",
      alt: "Large student group photograph on stage at an academy event",
      width: 2048,
      height: 1364,
      category: "group-photos",
    },
  ] satisfies SjaImageAsset[],

  onlineClasses: [
    {
      src: "/images/sja/online-classes/online-class-01.jpg",
      alt: "Supriya's Japanese Academy live online class session with students",
      width: 960,
      height: 540,
      category: "classroom-and-learning",
    },
    {
      src: "/images/sja/online-classes/online-class-02.jpg",
      alt: "Interactive online Japanese origami and cultural session",
      width: 1280,
      height: 720,
      category: "classroom-and-learning",
    },
  ] satisfies SjaImageAsset[],
} as const;
