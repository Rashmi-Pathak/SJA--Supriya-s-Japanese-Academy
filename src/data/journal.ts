import { IMAGES } from "./images";

export type JournalCategory =
  | "All"
  | "Japanese Vocabulary"
  | "Hiragana & Katakana"
  | "JLPT Preparation"
  | "Japanese Grammar"
  | "Japanese Culture"
  | "Learning Tips";

export interface JournalArticle {
  slug: string;
  title: string;
  japaneseTitle?: string;
  category: Exclude<JournalCategory, "All">;
  excerpt: string;
  readingTime: string;
  publishedLabel: string;
  author: string;
  coverImage: string;
  coverAlt: string;
  content: string[];
}

export interface DailyWord {
  japanese: string;
  reading: string;
  romaji: string;
  meaning: string;
  exampleJp: string;
  exampleEn: string;
  note: string;
}

export const DAILY_WORDS: DailyWord[] = [
  {
    japanese: "一期一会",
    reading: "いちごいちえ",
    romaji: "Ichigo Ichie",
    meaning: "One time, one meeting — treasure every encounter.",
    exampleJp: "この出会いは一期一会です。",
    exampleEn: "This encounter is a once-in-a-lifetime moment.",
    note: "A cherished Japanese tea-ceremony philosophy reminding us to value each moment.",
  },
  {
    japanese: "木漏れ日",
    reading: "こもれび",
    romaji: "Komorebi",
    meaning: "Sunlight filtering gently through tree leaves.",
    exampleJp: "森の中で美しい木漏れ日を見ました。",
    exampleEn: "I saw beautiful sunlight filtering through the trees in the forest.",
    note: "One of Japan's untranslatable poetic words celebrating quiet nature.",
  },
  {
    japanese: "頑張る",
    reading: "がんばる",
    romaji: "Ganbaru",
    meaning: "To persevere and do one's very best.",
    exampleJp: "JLPTの試験に向けて毎日頑張っています。",
    exampleEn: "I am doing my best every day for the JLPT exam.",
    note: "Often heard as 'Ganbatte!' to encourage friends and classmates.",
  },
  {
    japanese: "言葉",
    reading: "ことば",
    romaji: "Kotoba",
    meaning: "Word, language, or expression.",
    exampleJp: "言葉は世界をつなぎます。",
    exampleEn: "Language connects worlds.",
    note: "Literally combines 'koto' (matter/speech) and 'ha' (leaves).",
  },
  {
    japanese: "桜",
    reading: "さくら",
    romaji: "Sakura",
    meaning: "Cherry blossom.",
    exampleJp: "春になると日本の桜が咲きます。",
    exampleEn: "When spring arrives, Japan's cherry blossoms bloom.",
    note: "Symbolizes renewal, beauty, and the beginning of the Japanese academic year.",
  },
];

/**
 * Editable editorial journal articles (sample educational content for development).
 */
export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "starting-hiragana-and-katakana-with-confidence",
    title: "Starting Hiragana & Katakana Without Overwhelm",
    japaneseTitle: "ひらがな・カタカナの第一歩",
    category: "Hiragana & Katakana",
    excerpt:
      "A calm, structured approach to mastering Japan's two phonetic scripts in your first few weeks of study.",
    readingTime: "4 min read",
    publishedLabel: "SJA Editorial Guide",
    author: "SJA Editorial Desk",
    coverImage: IMAGES.courses.n5.src,
    coverAlt: IMAGES.courses.n5.alt,
    content: [
      "Every Japanese learning journey begins with two foundational phonetic scripts: Hiragana (ひらがな) and Katakana (カタカナ). Together, they represent every sound in the Japanese language.",
      "Rather than trying to memorize all 46 basic characters in a single sitting, group them by vowel rows—starting with あ・い・う・え・お, followed by か・き・く・け・こ. Writing each character slowly while speaking its sound aloud builds both muscle memory and listening recognition.",
      "Stroke order matters more than speed. Following the natural top-to-bottom, left-to-right flow gives your handwriting balance and prepares you for Kanji later on.",
      "Once Hiragana feels comfortable, Katakana becomes much easier because it mirrors the exact same sounds—unlocking menu items, loanwords, and everyday signs across Japan.",
    ],
  },
  {
    slug: "how-to-prepare-calmly-for-jlpt-n5-to-n2",
    title: "Preparing Calmly for the JLPT: N5 Through N2",
    japaneseTitle: "日本語能力試験への道",
    category: "JLPT Preparation",
    excerpt:
      "Why consistent daily habits, balanced listening practice, and clear grammar foundations outperform last-minute cramming.",
    readingTime: "5 min read",
    publishedLabel: "SJA Editorial Guide",
    author: "SJA Editorial Desk",
    coverImage: IMAGES.courses.n4.src,
    coverAlt: IMAGES.courses.n4.alt,
    content: [
      "The Japanese Language Proficiency Test (JLPT) evaluates three core pillars: language knowledge (vocabulary and grammar), reading comprehension, and listening.",
      "Many learners focus heavily on memorizing vocabulary lists while leaving listening until the final month. In reality, training your ear early—even for ten minutes a day—transforms how naturally you recall grammar patterns.",
      "At Supriya's Japanese Academy, we encourage learners to connect every grammar point to a real spoken sentence. When you can use a pattern in conversation, recognizing it under exam time pressure becomes far more intuitive.",
    ],
  },
  {
    slug: "understanding-ma-and-japanese-politeness",
    title: "Understanding 'Ma' & Politeness in Japanese Culture",
    japaneseTitle: "日本の礼儀と「間」の美学",
    category: "Japanese Culture",
    excerpt:
      "How silence, thoughtful pauses, and respectful phrasing shape everyday communication in Japan.",
    readingTime: "4 min read",
    publishedLabel: "SJA Cultural Note",
    author: "SJA Editorial Desk",
    coverImage: IMAGES.courses.n2.src,
    coverAlt: IMAGES.courses.n2.alt,
    content: [
      "Learning Japanese is never just about translating words—it is about understanding the cultural rhythm behind them. One of the most illuminating concepts is 'Ma' (間), the meaningful space or pause between moments.",
      "In conversation, a brief pause is not awkwardness; it shows attentiveness and respect for what the other person has just shared. Similarly, polite forms (Keigo and Desu/Masu) express warmth, consideration, and social harmony.",
      "When students appreciate why Japanese is structured this way, expressions like 'Sumimasen' and 'Otsukaresama desu' come alive with genuine meaning.",
    ],
  },
];

export const JOURNAL_CATEGORIES: JournalCategory[] = [
  "All",
  "Japanese Vocabulary",
  "Hiragana & Katakana",
  "JLPT Preparation",
  "Japanese Grammar",
  "Japanese Culture",
  "Learning Tips",
];

export function getArticleBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug);
}
