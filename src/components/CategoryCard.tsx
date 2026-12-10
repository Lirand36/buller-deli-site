import Image from "next/image";
import Link from "next/link";
import { getImage, type MenuCategory } from "@/lib/content";

export default function CategoryCard({ category }: { category: MenuCategory }) {
  const img = category.image ? getImage(category.image) : null;
  const summary = category.items.map((i) => i.name).slice(0, 3).join(" · ");
  return (
    <Link
      href={`/menu#${category.id}`}
      className="group block w-[78vw] shrink-0 snap-start sm:w-[300px]"
    >
      <div className="relative h-[380px] overflow-hidden bg-sand">
        {img ? (
          <Image
            src={img.src}
            alt={img.alt}
            fill
            sizes="(min-width: 640px) 300px, 78vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-8 text-center text-3xl font-extralight leading-snug tracking-[0.03em]">
            {category.title}
          </div>
        )}
      </div>
      <div className="mt-4 text-[17px] font-normal tracking-wide">{category.title}</div>
      <div className="mt-1.5 text-xs leading-7 tracking-[0.08em] text-muted">{summary}</div>
    </Link>
  );
}
