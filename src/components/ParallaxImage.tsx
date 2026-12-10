import Image from "next/image";
import type { SiteImage } from "@/lib/content";

/** Fills its (relative) parent. Slight parallax while scrolling; the load zoom is optional. */
export default function ParallaxImage({
  image,
  sizes,
  priority = false,
  zoom = false,
}: {
  image: SiteImage;
  sizes: string;
  priority?: boolean;
  zoom?: boolean;
}) {
  return (
    <div className="absolute inset-0 overflow-clip">
      <div className="parallax absolute inset-0">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={priority}
          sizes={sizes}
          className={`object-cover ${zoom ? "zoom-in" : ""}`}
        />
      </div>
    </div>
  );
}
