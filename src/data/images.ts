export interface ImageAsset {
  src: string;
  alt: string;
  requiredAssetNote?: string;
  aspectRatio?: string;
}

export const IMAGES = {
  branding: {
    logoMark: "/images/branding/sja-logo.png",
  },
  japan: {
    heroLandscape: {
      src: "/images/japan/hero-bg.jpg",
      alt: "Mount Fuji, traditional vermilion torii gate, and sakura lake reflection",
    },
    sakuraLeft: {
      src: "/images/sakura/sakura-left.png",
      alt: "Sakura cherry blossom branch on the left",
    },
    sakuraRight: {
      src: "/images/sakura/sakura-right.png",
      alt: "Sakura cherry blossom branch on the right",
    },
  },
  courses: {
    n5: {
      src: "/images/courses/n5.jpg",
      alt: "JLPT N5 Complete Beginner course visual with Mount Fuji, torii gate, and sakura",
    },
    n4: {
      src: "/images/courses/n4.jpg",
      alt: "JLPT N4 Elementary Japanese course visual with Kyoto pagoda and Mount Fuji",
    },
    n3: {
      src: "/images/courses/n3.jpg",
      alt: "JLPT N3 Intermediate Japanese course visual with Tokyo skyline and Mount Fuji",
    },
    n2: {
      src: "/images/courses/n2.jpg",
      alt: "JLPT N2 Upper-Intermediate course visual with Kyoto temple and sakura",
    },
    n1: {
      src: "/images/courses/n1.jpg",
      alt: "JLPT N1 Advanced Mastery course visual with Kinkaku-ji pavilion and Mount Fuji",
    },
    customized: {
      src: "/images/courses/customized.jpg",
      alt: "Customized Japanese Courses — JLPT Preparation, Business Japanese, and Conversation & Travel Japanese",
    },
  },
  founder: {
    heroPortrait: {
      src: "/images/founder/supriya-hero.jpg",
      alt: "Supriya Gaikar, Founder & Japanese Language Educator at Supriya's Japanese Academy",
    },
    editorialPortrait: {
      src: "/images/founder/supriya-hero.jpg",
      alt: "Portrait of Supriya Gaikar, Founder of Supriya's Japanese Academy",
    },
    teachingClassroom: {
      src: "/images/founder/teaching-01.jpg",
      alt: "Supriya Gaikar with students in the Japanese classroom",
    },
  },
  academy: {
    groupCelebration: {
      src: "/images/students/group-certificates.webp",
      alt: "SJA students holding JLPT certificates together",
      requiredAssetNote: "group-certificates.webp — Authentic group photo of SJA students with certificates",
    },
    classroomScene: {
      src: "/images/gallery/classroom-01.jpg",
      alt: "Interactive Japanese language classroom session at Supriya's Japanese Academy",
    },
  },
} as const;
