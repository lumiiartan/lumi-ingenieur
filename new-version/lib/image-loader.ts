// Maps next/image width requests to the WebP variants written by scripts/optimize-images.mjs.
const widths = [480, 800, 1200, 1600];
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function imageLoader({ src, width }: { src: string; width: number }) {
  const pick = widths.find((candidate) => candidate >= width) ?? widths[widths.length - 1];
  return `${base}/img/${src}-${pick}.webp`;
}
