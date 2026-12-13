/** Update with the villa WhatsApp number (country code, no + or spaces). */
export const WHATSAPP_NUMBER = "94770000000";

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
