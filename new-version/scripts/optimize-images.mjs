// Builds responsive WebP variants for the new version from the office's existing photos
// and the brand package. Run from the repository root: node new-version/scripts/optimize-images.mjs
// The originals stay where they are; this only writes to new-version/public/img.
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const out = path.resolve(here, "../public/img");
const widths = [480, 800, 1200, 1600];

const sources = {
  p1: "public/photos/p1.jpg",
  p2: "public/photos/p2.jpg",
  p3: "public/photos/p3.jpg",
  p4: "public/photos/p4.jpg",
  p5: "public/photos/p5.jpg",
  p6: "public/photos/p6.jpg",
  p7: "public/photos/p7.jpg",
  p8: "public/photos/p8.jpg",
  aerial: "public/photos/aerial.jpg",
  hochbau: "public/photos/hochbau.jpg",
  scan: "public/photos/scan.jpg",
  bestand: "public/photos/bestand.jpg",
  "terrain-navy": "src/lumi_Brand_Identity/09_Mockups/Brand_Images/lumi_image_terrain_navy.jpg",
  "terrain-white": "src/lumi_Brand_Identity/09_Mockups/Brand_Images/lumi_image_terrain_white.jpg",
  "terrain-top": "src/lumi_Brand_Identity/09_Mockups/Brand_Images/lumi_image_terrain_top.jpg",
};

await mkdir(out, { recursive: true });
const manifest = {};

for (const [name, file] of Object.entries(sources)) {
  const input = sharp(path.join(root, file)).rotate();
  const meta = await input.metadata();
  const made = [];
  for (const width of widths) {
    const target = Math.min(width, meta.width);
    await input
      .clone()
      .resize({ width: target, withoutEnlargement: true })
      .webp({ quality: width <= 800 ? 72 : 70, effort: 6 })
      .toFile(path.join(out, `${name}-${width}.webp`));
    made.push(width);
  }
  manifest[name] = { width: meta.width, height: meta.height };
  console.log(name, meta.width, "x", meta.height);
}

await writeFile(
  path.resolve(here, "../lib/image-manifest.json"),
  `${JSON.stringify({ widths, images: manifest }, null, 2)}\n`,
);
