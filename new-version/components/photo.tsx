import Image from "next/image";
import manifest from "@/lib/image-manifest.json";

type Props = {
  name: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  position?: string;
};

const images = manifest.images as Record<string, { width: number; height: number }>;

/** A photograph from the office archive, filling its frame. Variants come from scripts/optimize-images.mjs. */
export function Photo({ name, alt, sizes, priority, className = "", position }: Props) {
  if (!images[name]) throw new Error(`Unknown image: ${name}`);
  return (
    <Image
      src={name}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`photo ${className}`}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
