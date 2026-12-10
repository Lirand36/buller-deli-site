import images from "@/content/images.json";
import menu from "@/content/menu.json";
import gallery from "@/content/gallery.json";

export type ImageId = keyof typeof images;
export type SiteImage = { src: string; alt: string; width: number; height: number };

export function getImage(id: string): SiteImage {
  const img = (images as Record<string, SiteImage>)[id];
  if (!img) throw new Error(`Unknown image id: ${id}`);
  return img;
}

export type MenuCategory = {
  id: string;
  title: string;
  tagline: string;
  image?: string;
  items: { name: string; description?: string }[];
};

export const menuCategories = menu.categories as MenuCategory[];
export const menuNote = menu.note;
export const galleryImages = gallery.images.map(getImage);
