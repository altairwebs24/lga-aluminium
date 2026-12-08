export type QuoteRequestDetails = {
  name: string;
  phone: string;
  email?: string;
  service: string;
  location: string;
  projectDetails: string;
};

export const LGA_WHATSAPP_NUMBER = "27693169087";

export function buildQuoteWhatsAppUrl(details: QuoteRequestDetails): string {
  const message = [
    "Hello LGA Aluminium, I would like to request a quote.",
    "",
    `Name: ${details.name.trim()}`,
    `Contact number: ${details.phone.trim()}`,
    ...(details.email?.trim() ? [`Email: ${details.email.trim()}`] : []),
    `Service: ${details.service}`,
    `Location: ${details.location.trim()}`,
    `Project details: ${details.projectDetails.trim()}`,
  ].join("\n");

  return `https://wa.me/${LGA_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}