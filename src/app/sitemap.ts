import type { MetadataRoute } from "next";
import { COURSES } from "@/data/courses";
import { JOURNAL_ARTICLES } from "@/data/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.supriyasjapacademy.com";

  const lastModified = new Date("2026-12-07");

  const staticRoutes = [
    "",
    "/about",
    "/courses",
    "/achievements",
    "/alumni",
    "/alumni-reviews",
    "/student-stories",
    "/gallery",
    "/founder",
    "/events",
    "/journal",
    "/contact",
    "/admissions",
    "/privacy-policy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
  }));

  const courseRoutes = COURSES.map((course) => ({
    url: `${baseUrl}/courses/${course.slug}`,
    lastModified,
  }));

  const journalRoutes = JOURNAL_ARTICLES.map((article) => ({
    url: `${baseUrl}/journal/${article.slug}`,
    lastModified,
  }));

  return [...staticRoutes, ...courseRoutes, ...journalRoutes];
}
