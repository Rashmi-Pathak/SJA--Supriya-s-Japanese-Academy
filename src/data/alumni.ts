export interface AlumniProfile {
  id: string;
  order: number;
  image: string;
  name: string | null;
  namePending: boolean;
  jlptLevel?: string;
  organization: string;
  designation: string;
  location?: string;
  quote?: string;
  width: number;
  height: number;
  objectPositionClass?: string;
  alt: string;
}

export const ALUMNI_SECTION_COPY = {
  eyebrow: "Alumni Success Stories",
  japaneseLabel: "卒業生の活躍",
  japaneseMeaning: "Graduates making an impact",
  heading: "Our Alumni, Their Global Stories",
  supportingLine: "From learning Japanese to building careers across borders.",
  intro:
    "Meet members of the SJA learning community and discover the professional paths they have pursued. Their profiles reflect a range of Japan-connected roles, industries and opportunities.",
  disclaimer:
    "Profiles reflect individual career paths pursued by SJA learners and alumni.",
  ctaLabel: "Begin Your Japanese Journey",
  ctaHref: "/admissions",
} as const;

export const ALUMNI_PROFILES: AlumniProfile[] = [
  {
    id: "alumni-03-ncr-voyix",
    order: 1,
    image: "/images/sja/alumni/03_ncr_voyix_japanese_language_financial_analyst.webp",
    name: "Hijab Khan",
    namePending: false,
    jlptLevel: "JLPT N2",
    organization: "NCR Voyix",
    designation: "Japanese Language Financial Analyst",
    location: "Bangalore, India",
    width: 976,
    height: 1088,
    alt: "Portrait of SJA alumna Hijab Khan (JLPT N2), Japanese Language Financial Analyst at NCR Voyix in Bangalore, India",
  },
  {
    id: "alumni-02-queen-bee-capital",
    order: 2,
    image: "/images/sja/alumni/02_tokyo_queen_bee_capital_sales_marketing.webp",
    name: "Anay",
    namePending: false,
    jlptLevel: "JLPT N2",
    organization: "Queen Bee Capital Co., Ltd., Tokyo, Japan",
    designation: "Sales & Marketing Executive — SAP SD S/4HANA and AI Automation",
    location: "Tokyo, Japan",
    width: 1536,
    height: 2048,
    objectPositionClass: "object-center",
    alt: "Portrait of SJA alumnus Anay (JLPT N2), Sales & Marketing Executive at Queen Bee Capital Co., Ltd. in Tokyo, Japan",
  },
  {
    id: "alumni-01-namrata-juwatkar",
    order: 3,
    image: "/images/sja/alumni/01_namrata_bharat_juwatkar_consular_services.webp",
    name: "Namrata Bharat Juwatkar",
    namePending: false,
    jlptLevel: "JLPT N2",
    organization: "Consulate General of Japan in Mumbai",
    designation: "Visa and Consular Assistant",
    location: "Mumbai, India",
    width: 899,
    height: 1599,
    objectPositionClass: "object-[50%_62%]",
    alt: "Portrait of SJA alumna Namrata Bharat Juwatkar (JLPT N2), Visa and Consular Assistant at the Consulate General of Japan in Mumbai",
  },
  {
    id: "alumni-04-ashwin-bolane",
    order: 4,
    image: "/images/sja/alumni/04_ashwin_bolane_global_engineer_cal_japan.webp",
    name: "Ashwin Bolane",
    namePending: false,
    jlptLevel: "JLPT N3",
    organization: "株式会社キャル (CAL Co., Ltd.), Japan",
    designation: "Global Engineer",
    location: "Japan",
    width: 853,
    height: 1280,
    alt: "Portrait of SJA alumnus Ashwin Bolane (JLPT N3), Global Engineer at CAL Co., Ltd. in Japan",
  },
  {
    id: "alumni-05-vd-dia",
    order: 5,
    image: "/images/sja/alumni/05_vd_dia_sales_marketing_executive.webp",
    name: "Harsh Acharekar",
    namePending: false,
    jlptLevel: "JLPT N3",
    organization: "VD DIA 株式会社",
    designation: "Sales & Marketing Executive",
    location: "Japan",
    width: 852,
    height: 1600,
    objectPositionClass: "object-[50%_62%]",
    alt: "Portrait of SJA alumnus Harsh Acharekar (JLPT N3), Sales & Marketing Executive at VD DIA 株式会社 in Japan",
  },
  {
    id: "alumni-06-varad-pathak",
    order: 6,
    image: "/images/sja/alumni/06_varad_pathak_manulife_japan.jpg",
    name: "Varad Pathak",
    namePending: false,
    jlptLevel: "JLPT N2",
    organization: "Manulife Japan",
    designation: "Test Engineer (Quality Assurance)",
    location: "Japan",
    width: 600,
    height: 1066,
    objectPositionClass: "object-[50%_15%]",
    alt: "Portrait of SJA alumnus Varad Pathak (JLPT N2), Test Engineer (Quality Assurance) at Manulife Japan",
  },
  {
    id: "alumni-07-reshal-shejwalkar",
    order: 7,
    image: "/images/sja/alumni/07_reshal_pushkar_shejwalkar_surat.jpg",
    name: "Reshal Pushkar Shejwalkar",
    namePending: false,
    organization: "Japanese Language Education & Freelance Services",
    designation: "Japanese Language Instructor, Translator & Interpreter",
    location: "Surat",
    width: 600,
    height: 680,
    objectPositionClass: "object-top",
    alt: "Portrait of SJA alumna Reshal Pushkar Shejwalkar, Japanese Language Instructor, Translator and Interpreter in Surat",
  },
];
