import Link from "next/link";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { IMAGES } from "@/data/images";
import { getWhatsAppUrl, SITE_CONFIG } from "@/data/site";
import { COURSES } from "@/data/courses";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-charcoal text-washi border-t border-ink/20">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Quote */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src={IMAGES.branding.logoMark}
                alt="Supriya's Japanese Academy seal"
                className="h-11 w-11"
              />
              <div>
                <p className="font-serif text-xl font-semibold text-soft-white">
                  {SITE_CONFIG.name}
                </p>
                <p className="font-label text-[10px] uppercase tracking-[0.16em] text-sakura/85">
                  Established {SITE_CONFIG.established} · {SITE_CONFIG.tagline}
                </p>
              </div>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-washi/75">
              Structured Japanese language education from JLPT N5 to N1 and
              customized learning paths—available online and offline with
              personalized mentorship.
            </p>
            <blockquote className="border-l-2 border-crimson pl-3.5 font-serif text-lg italic text-sakura">
              &ldquo;{SITE_CONFIG.quote}&rdquo;
            </blockquote>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-label text-[11px] font-semibold uppercase tracking-[0.16em] text-sakura">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-washi/80">
              <li><Link href="/about" className="hover:text-sakura transition-colors">About the Academy</Link></li>
              <li><Link href="/founder" className="hover:text-sakura transition-colors">Meet the Founder</Link></li>
              <li><Link href="/achievements" className="hover:text-sakura transition-colors">Achievements</Link></li>
              <li><Link href="/events" className="hover:text-sakura transition-colors">Events & Workshops</Link></li>
              <li><Link href="/gallery" className="hover:text-sakura transition-colors">Gallery</Link></li>
              <li><Link href="/journal" className="hover:text-sakura transition-colors">Japanese Journal</Link></li>
            </ul>
          </div>

          {/* Column 3: Japanese Courses */}
          <div className="lg:col-span-3">
            <h3 className="font-label text-[11px] font-semibold uppercase tracking-[0.16em] text-sakura">
              Japanese Courses
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-washi/80">
              <li>
                <Link href="/courses" className="hover:text-sakura transition-colors">
                  All Japanese Courses
                </Link>
              </li>
              {COURSES.map((course) => (
                <li key={course.slug}>
                  <Link
                    href={`/courses/${course.slug}`}
                    className="hover:text-sakura transition-colors"
                  >
                    {course.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/admissions" className="text-sakura hover:underline">
                  Admissions & Trial Classes
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-label text-[11px] font-semibold uppercase tracking-[0.16em] text-sakura">
              Contact Information
            </h3>
            <ul className="space-y-3 text-sm text-washi/80">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sakura" />
                <a
                  href={`tel:${SITE_CONFIG.contact.phone.replace(/-/g, "")}`}
                  className="hover:text-sakura transition-colors"
                >
                  {SITE_CONFIG.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sakura" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="break-all hover:text-sakura transition-colors"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sakura" />
                <span>{SITE_CONFIG.contact.regionLabel}</span>
              </li>
            </ul>

            <div className="pt-2">
              <p className="font-label text-[10px] uppercase tracking-[0.14em] text-washi/60 mb-2.5">
                Connect With Us
              </p>
              <div className="flex items-center gap-2.5">
                <a
                  href={SITE_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="rounded-full border border-washi/20 p-2 text-washi/80 transition-colors hover:border-sakura hover:text-sakura"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <a
                  href={SITE_CONFIG.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="rounded-full border border-washi/20 p-2 text-washi/80 transition-colors hover:border-sakura hover:text-sakura"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                    <path d="m10 15 5-3-5-3v6z" />
                  </svg>
                </a>
                <a
                  href={SITE_CONFIG.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="rounded-full border border-washi/20 p-2 text-washi/80 transition-colors hover:border-sakura hover:text-sakura"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Enquiry"
                  className="rounded-full border border-washi/20 p-2 text-washi/80 transition-colors hover:border-sakura hover:text-sakura"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-washi/15 pt-6 text-xs text-washi/60 sm:flex-row">
          <p>
            © {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-sakura transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-sakura transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/sitemap.xml" className="hover:text-sakura transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
