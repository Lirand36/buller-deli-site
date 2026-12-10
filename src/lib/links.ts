import site from "@/content/site.json";

/** WhatsApp link with the pre-filled opening message. */
export const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`;
