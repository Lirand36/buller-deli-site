import type { Metadata } from "next";
import PageHeading from "@/components/PageHeading";
import GalleryGrid from "@/components/GalleryGrid";
import { galleryImages } from "@/lib/content";

export const metadata: Metadata = {
  title: "גלריה",
  description: "תמונות מהמקום ומהמנות של בולר – יקנעם עילית.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeading eyebrow="גלריה" title="רגעים מבולר">
        קצת מהמקום, קצת מהצלחות.
      </PageHeading>
      <GalleryGrid images={galleryImages} />
    </>
  );
}
