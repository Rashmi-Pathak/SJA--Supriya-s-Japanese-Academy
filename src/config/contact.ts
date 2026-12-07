/**
 * Centralized WhatsApp contact configuration.
 * Currently set to the temporary testing number (+91 99874 72292).
 * Update WHATSAPP_NUMBER here when switching to the academy's permanent number.
 */
export const WHATSAPP_NUMBER = "919987472292";

export function buildWhatsAppUrl(message: string): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}
