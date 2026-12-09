/**
 * Centralized WhatsApp contact configuration.
 * Official academy WhatsApp number: +91 97029 54888.
 */
export const WHATSAPP_NUMBER = "919702954888";

export function buildWhatsAppUrl(message: string): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}
