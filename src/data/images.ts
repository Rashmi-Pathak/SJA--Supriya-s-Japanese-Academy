export interface ImageAsset {
  src: string;
  alt: string;
  requiredAssetNote?: string;
  aspectRatio?: string;
}

export const IMAGES = {
  branding: {
    logoMark: "/images/branding/sja-seal.svg",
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
      src: "/images/courses/n5-torii-sakura.svg",
      alt: "Traditional vermilion torii gate framed by sakura blossoms representing JLPT N5",
    },
    n4: {
      src: "/images/courses/n4-kyoto-pagoda.svg",
      alt: "Traditional Kyoto wooden pagoda with cherry blossoms representing JLPT N4",
    },
    n3: {
      src: "/images/courses/n3-tokyo-fuji.svg",
      alt: "Tokyo skyline with Mount Fuji at dawn representing JLPT N3",
    },
    n2: {
      src: "/images/courses/n2-kyoto-garden.svg",
      alt: "Traditional Kyoto architecture and moss garden representing JLPT N2",
    },
    n1: {
      src: "/images/courses/n1-kyoto-shrine.svg",
      alt: "Traditional Japanese shrine and mountain silhouette representing JLPT N1",
    },
    customized: {
      src: "/images/courses/n2-kyoto-garden.svg",
      alt: "Serene Japanese architectural study space for customized learning",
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
