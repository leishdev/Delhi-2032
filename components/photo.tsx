// Photo: next/image over a 4K master. `sizes` tells the browser the rendered width, so a phone
// gets a ~1200px AVIF and a 4K display gets the full-resolution file. Optional tint keeps
// text legible and lets a sport colour sit over the image.
import Image from "next/image";
import type { PhotoDef } from "@/data/photos";

export function Photo({
  photo, sizes, className, tint, tintOpacity = 0.55, priority, decorative,
}: {
  photo: PhotoDef;
  sizes: string;
  className?: string;
  tint?: string;
  tintOpacity?: number;
  priority?: boolean;
  /** Purely visual next to a text label: hide from screen readers. */
  decorative?: boolean;
}) {
  return (
    <span className={`${/\babsolute\b/.test(className ?? "") ? "" : "relative "}block overflow-hidden ${className ?? ""}`}>
      <Image
        src={photo.src}
        alt={decorative ? "" : photo.alt}
        fill
        sizes={sizes}
        quality={80}
        placeholder="blur"
        priority={priority}
        className="object-cover"
        style={{ objectPosition: photo.position ?? "50% 50%" }}
      />
      {tint && <span aria-hidden="true" className="absolute inset-0" style={{ background: tint, opacity: tintOpacity }} />}
    </span>
  );
}
