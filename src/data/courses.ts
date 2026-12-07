import { IMAGES } from "./images";

export interface CourseItem {
  slug: "n5" | "n4" | "n3" | "n2" | "n1" | "customized";
  level: string;
  japaneseLabel: string;
  japaneseMeaning: string;
  title: string;
  stageLabel: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  whoShouldJoin: string[];
  learningOutcomes: string[];
  skillsCovered: {
    title: string;
    detail: string;
  }[];
  curriculumOutline: {
    module: string;
    topics: string;
  }[];
  format: string;
  durationPlaceholder: string;
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const COURSES: CourseItem[] = [
  {
    slug: "n5",
    level: "N5",
    japaneseLabel: "初級 · 入門",
    japaneseMeaning: "Beginner · Introduction",
    title: "JLPT N5 — Complete Beginner",
    stageLabel: "Start Here",
    shortDescription:
      "Learn Hiragana, Katakana, foundational Kanji, essential grammar, and everyday Japanese conversation.",
    fullDescription:
      "Designed for complete beginners with no prior knowledge of Japanese. Build a strong, structured foundation in reading, writing, listening, and speaking while preparing methodically for the JLPT N5 examination.",
    image: IMAGES.courses.n5.src,
    imageAlt: IMAGES.courses.n5.alt,
    whoShouldJoin: [
      "Complete beginners starting Japanese from scratch",
      "School and college students exploring a new global language",
      "Working professionals planning careers or study in Japan",
      "Anime, culture, and travel enthusiasts wanting real comprehension",
    ],
    learningOutcomes: [
      "Read and write Hiragana and Katakana fluently",
      "Recognize and use foundational N5 Kanji characters",
      "Construct clear everyday sentences using core grammar patterns",
      "Understand slow, clear spoken Japanese in daily situations",
    ],
    skillsCovered: [
      { title: "Scripts", detail: "Hiragana, Katakana & introductory Kanji" },
      { title: "Grammar", detail: "Particles, verb conjugations & polite forms" },
      { title: "Communication", detail: "Greetings, introductions, shopping & travel" },
      { title: "JLPT Readiness", detail: "Mock practice for vocabulary, grammar & listening" },
    ],
    curriculumOutline: [
      { module: "Module 01 · Writing Systems", topics: "Hiragana & Katakana mastery, pronunciation & stroke order" },
      { module: "Module 02 · Core Grammar & Verbs", topics: "Sentence structure, particles, present/past/te-form" },
      { module: "Module 03 · Everyday Vocabulary & Kanji", topics: "Numbers, time, family, daily routines & N5 Kanji" },
      { module: "Module 04 · Reading & Listening Practice", topics: "Short passages, dialogues & JLPT N5 mock papers" },
    ],
    format: "Online & Offline · Guided interactive batches",
    durationPlaceholder: "Batch duration & schedule confirmed upon enquiry",
    faqs: [
      {
        question: "Do I need any prior knowledge of Japanese for N5?",
        answer:
          "No prior knowledge is required. We begin from the very basics—Hiragana, Katakana, and pronunciation.",
      },
      {
        question: "Are both online and offline classes available?",
        answer:
          "Yes, Supriya's Japanese Academy offers both online live sessions and offline classroom batches.",
      },
      {
        question: "How do I know the upcoming batch timings and fees?",
        answer:
          "Batch schedules and fee details are shared directly by our team when you submit an enquiry or message us on WhatsApp.",
      },
    ],
  },
  {
    slug: "n4",
    level: "N4",
    japaneseLabel: "初級 · 基礎",
    japaneseMeaning: "Beginner · Foundation",
    title: "JLPT N4 — Elementary Japanese",
    stageLabel: "Build Foundation",
    shortDescription:
      "Strengthen grammar, expand vocabulary and Kanji, and gain confidence in reading and listening.",
    fullDescription:
      "JLPT N4 bridges basic familiarity with practical everyday communication. Learners deepen their command of verb forms, expressions, and reading comprehension to handle real-world conversations with ease.",
    image: IMAGES.courses.n4.src,
    imageAlt: IMAGES.courses.n4.alt,
    whoShouldJoin: [
      "Learners who have completed JLPT N5 or equivalent basics",
      "Students aiming to read longer Japanese passages and dialogues",
      "Professionals preparing for higher JLPT milestones",
    ],
    learningOutcomes: [
      "Master N4-level Kanji and expanded everyday vocabulary",
      "Use conditional, potential, passive, and honorific basics",
      "Read and comprehend short stories and everyday notices",
      "Follow natural-paced everyday conversations",
    ],
    skillsCovered: [
      { title: "Kanji & Vocab", detail: "Expanded elementary Kanji & compound words" },
      { title: "Grammar Depth", detail: "Complex clauses, intentions, comparisons & requests" },
      { title: "Reading", detail: "Multi-paragraph passages & contextual comprehension" },
      { title: "Listening", detail: "Structured audio comprehension & response skills" },
    ],
    curriculumOutline: [
      { module: "Module 01 · N5 Review & Bridge", topics: "Consolidating core patterns and verb groups" },
      { module: "Module 02 · Intermediate-Ready Grammar", topics: "Conditionals, giving/receiving, passive & causative basics" },
      { module: "Module 03 · Elementary Kanji & Reading", topics: "Reading comprehension strategies & Kanji compounds" },
      { module: "Module 04 · Listening & Exam Strategy", topics: "JLPT N4 timed practice and error analysis" },
    ],
    format: "Online & Offline · Small-group focused learning",
    durationPlaceholder: "Batch duration & schedule confirmed upon enquiry",
    faqs: [
      {
        question: "Can I join N4 directly if I self-studied N5?",
        answer:
          "Yes, we can assess your current level during a brief interaction or trial session to recommend the right starting point.",
      },
      {
        question: "Does N4 include speaking practice?",
        answer:
          "Yes, every level balances JLPT exam preparation with practical spoken communication.",
      },
    ],
  },
  {
    slug: "n3",
    level: "N3",
    japaneseLabel: "中級 · 実践",
    japaneseMeaning: "Intermediate · Practical",
    title: "JLPT N3 — Intermediate Japanese",
    stageLabel: "Independent Use",
    shortDescription:
      "Develop fluent reading comprehension, nuanced grammar, Kanji mastery, and natural communication.",
    fullDescription:
      "JLPT N3 is the pivotal transition from elementary study to independent Japanese comprehension. Students learn to understand everyday articles, nuanced expressions, and natural spoken Japanese.",
    image: IMAGES.courses.n3.src,
    imageAlt: IMAGES.courses.n3.alt,
    whoShouldJoin: [
      "Learners who have completed JLPT N4",
      "Students and professionals seeking workplace-ready Japanese",
      "Learners aiming to read authentic Japanese media and articles",
    ],
    learningOutcomes: [
      "Understand written materials with specific content on everyday topics",
      "Grasp nuances between similar grammatical expressions",
      "Follow coherent conversations spoken at near-natural speed",
      "Communicate ideas clearly in structured spoken Japanese",
    ],
    skillsCovered: [
      { title: "Nuanced Grammar", detail: "Formal vs casual registers & expressive structures" },
      { title: "Reading Speed", detail: "Newspaper-style excerpts, essays & inference" },
      { title: "Kanji Mastery", detail: "Intermediate Kanji readings and context" },
      { title: "Natural Listening", detail: "Longer dialogues and implied meaning" },
    ],
    curriculumOutline: [
      { module: "Module 01 · Intermediate Grammar Core", topics: "Conjunctions, modality, formal & conversational nuances" },
      { module: "Module 02 · Reading & Comprehension", topics: "Authentic passages, opinion pieces & speed reading" },
      { module: "Module 03 · Intermediate Kanji", topics: "Contextual Kanji recognition & compound analysis" },
      { module: "Module 04 · JLPT N3 Intensive Practice", topics: "Section-wise mock drills and personalized feedback" },
    ],
    format: "Online & Offline · Structured intermediate cohorts",
    durationPlaceholder: "Batch duration & schedule confirmed upon enquiry",
    faqs: [
      {
        question: "Why is N3 considered a major milestone?",
        answer:
          "N3 bridges textbook Japanese and real-world Japanese, equipping you for university programs, workplaces, and deeper cultural fluency.",
      },
    ],
  },
  {
    slug: "n2",
    level: "N2",
    japaneseLabel: "中上級 · 応用",
    japaneseMeaning: "Upper-Intermediate · Applied",
    title: "JLPT N2 — Upper-Intermediate",
    stageLabel: "Advanced Fluency",
    shortDescription:
      "Strengthen advanced grammar, extensive Kanji, critical reading, and professional communication for JLPT N2.",
    fullDescription:
      "Designed for committed learners aiming for professional and academic proficiency. JLPT N2 develops the ability to understand Japanese used in a wide range of everyday and workplace contexts.",
    image: IMAGES.courses.n2.src,
    imageAlt: IMAGES.courses.n2.alt,
    whoShouldJoin: [
      "Learners who have cleared or completed JLPT N3",
      "Candidates targeting Japanese corporate roles or higher education",
      "Advanced learners seeking structured mentorship and exam precision",
    ],
    learningOutcomes: [
      "Read articles, critiques, and commentaries on diverse topics",
      "Master upper-intermediate grammar and formal business expressions",
      "Comprehend natural-speed discussions, news, and presentations",
      "Approach the JLPT N2 exam with disciplined time management",
    ],
    skillsCovered: [
      { title: "Advanced Grammar", detail: "Literary, formal & business-grade structures" },
      { title: "Critical Reading", detail: "Long-form essays, editorials & argument tracking" },
      { title: "Extensive Kanji", detail: "High-frequency N2 Kanji & idiomatic compounds" },
      { title: "Exam Precision", detail: "Timed mock tests with detailed review" },
    ],
    curriculumOutline: [
      { module: "Module 01 · Upper-Intermediate Grammar", topics: "Complex written structures & formal expressions" },
      { module: "Module 02 · Analytical Reading", topics: "Editorial comprehension, abstract topics & inference" },
      { module: "Module 03 · Business & Cultural Context", topics: "Keigo refinement & professional communication" },
      { module: "Module 04 · JLPT N2 Mastery Drills", topics: "Full-length timed simulations & strategy" },
    ],
    format: "Online & Offline · Mentored advanced cohorts",
    durationPlaceholder: "Batch duration & schedule confirmed upon enquiry",
    faqs: [
      {
        question: "Is N2 suitable for corporate Japanese?",
        answer:
          "Yes, N2 is widely recognized as a strong benchmark for professional communication and academic readiness.",
      },
    ],
  },
  {
    slug: "n1",
    level: "N1",
    japaneseLabel: "上級 · 熟達",
    japaneseMeaning: "Advanced · Mastery",
    title: "JLPT N1 — Advanced Mastery",
    stageLabel: "Mastery Level",
    shortDescription:
      "Achieve near-native reading, nuanced comprehension, and executive-level Japanese communication.",
    fullDescription:
      "The highest level of the Japanese Language Proficiency Test. JLPT N1 equips learners to read complex essays, literature, and critiques, and to follow fast-paced discussions with nuanced understanding.",
    image: IMAGES.courses.n1.src,
    imageAlt: IMAGES.courses.n1.alt,
    whoShouldJoin: [
      "Learners who have cleared or completed JLPT N2",
      "Professionals seeking senior bilingual roles or academic research in Japan",
      "Committed learners aiming for the highest JLPT certification",
    ],
    learningOutcomes: [
      "Comprehend abstract, literary, and editorial texts with nuance",
      "Master advanced idiomatic expressions and formal registers",
      "Follow natural-speed lectures, news broadcasts, and debates",
      "Approach the JLPT N1 exam with disciplined precision",
    ],
    skillsCovered: [
      { title: "Executive Grammar", detail: "Literary, academic & formal discourse structures" },
      { title: "Deep Reading", detail: "Critiques, essays & complex argumentation" },
      { title: "Full Kanji Fluency", detail: "Advanced Kanji compounds & subtle distinctions" },
      { title: "Exam Strategy", detail: "Full-length N1 mock drills and review" },
    ],
    curriculumOutline: [
      { module: "Module 01 · Advanced Grammar & Nuance", topics: "Literary expressions, formal discourse & subtle distinctions" },
      { module: "Module 02 · Critical & Literary Reading", topics: "Abstract essays, editorials & rapid argument analysis" },
      { module: "Module 03 · High-Speed Listening", topics: "Lectures, interviews & implied meaning" },
      { module: "Module 04 · JLPT N1 Mock Mastery", topics: "Timed full-paper simulations & personalized feedback" },
    ],
    format: "Online & Offline · Mentored advanced cohorts",
    durationPlaceholder: "Batch duration & schedule confirmed upon enquiry",
    faqs: [
      {
        question: "Who is JLPT N1 best suited for?",
        answer:
          "N1 is ideal for N2 graduates aiming for top-tier bilingual careers, university research, or complete mastery of Japanese.",
      },
    ],
  },
  {
    slug: "customized",
    level: "Custom",
    japaneseLabel: "個別 · 目的別",
    japaneseMeaning: "Individual · Goal-oriented",
    title: "Customized Japanese Courses",
    stageLabel: "Tailored Path",
    shortDescription:
      "Personalized Japanese learning tailored to your pace, goals, travel plans, or corporate requirements.",
    fullDescription:
      "Every learner has a unique goal. SJA's customized courses adapt curriculum, pace, and focus areas—whether you need conversational travel Japanese, interview preparation, school support, or one-on-one mentoring.",
    image: IMAGES.courses.customized.src,
    imageAlt: IMAGES.courses.customized.alt,
    whoShouldJoin: [
      "Learners needing flexible schedules or one-on-one attention",
      "Professionals preparing for Japan relocation or client meetings",
      "School students seeking focused academic support",
      "Travelers wanting practical conversational readiness",
    ],
    learningOutcomes: [
      "Learn at a pace tailored to your availability and goals",
      "Focus on speaking, business etiquette, or exam prep as needed",
      "Receive direct, continuous feedback from Supriya Gaikar",
    ],
    skillsCovered: [
      { title: "Custom Syllabus", detail: "Built around your specific objectives" },
      { title: "Flexible Pacing", detail: "1-on-1 or small custom group sessions" },
      { title: "Practical Focus", detail: "Conversation, etiquette, or targeted JLPT" },
      { title: "Direct Mentorship", detail: "Personalized guidance and progress tracking" },
    ],
    curriculumOutline: [
      { module: "Step 01 · Goal Assessment", topics: "Understanding your current level, timeline, and objectives" },
      { module: "Step 02 · Tailored Study Plan", topics: "Custom mix of speaking, script, grammar, and culture" },
      { module: "Step 03 · Guided Sessions", topics: "Interactive online or offline lessons with practice tasks" },
    ],
    format: "Online & Offline · Flexible personalized scheduling",
    durationPlaceholder: "Designed around your timeline upon consultation",
    faqs: [
      {
        question: "How do I start a customized course?",
        answer:
          "Book a consultation or trial class via our enquiry form or WhatsApp, and we will design a learning plan around your goals.",
      },
    ],
  },
];

export function getCourseBySlug(slug: string): CourseItem | undefined {
  return COURSES.find((c) => c.slug === slug);
}
