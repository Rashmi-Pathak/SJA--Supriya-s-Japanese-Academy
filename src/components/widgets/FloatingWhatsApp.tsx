"use client";

import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/data/site";

export function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Supriya's Japanese Academy on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-soft-white/30 bg-crimson px-4 py-3 text-xs font-medium text-soft-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-crimson/95 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-crimson focus:ring-offset-2"
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
    </a>
  );
}
