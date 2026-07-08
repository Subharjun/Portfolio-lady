// Optimizes the raw architectural drawings (multi-MB JPGs) into web-ready
// assets and generates blur placeholders. Static export disables next/image's
// on-demand optimizer, so we pre-bake everything here.
//
// For each source drawing we emit:
//   public/projects/<slug>/<key>.jpg        display / lightbox (<= 2600px, q82)
//   public/projects/<slug>/<key>-thumb.jpg  grid + inline (<= 1100px, q74)
// and a manifest at lib/generated/images.json keyed by "<slug>/<key>" with
// { src, thumb, width, height, blurDataURL }.

import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

// Source folder (repo root) -> output slug
const PROJECT_FOLDERS = {
  AMBUJA: "ambuja-neotia",
  BAGJOLA: "bagjola-canal-road",
  JAGARDANGA: "jagardanga",
  NEWTOWN: "oswal-newtown",
  "RANCHI SMART CITY": "ranchi-smart-city",
};

const DISPLAY_MAX = 2600;
const THUMB_MAX = 1100;

function slugifyFile(name) {
  return name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function fileExists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function processImage(srcPath, slug, key, outDir) {
  const displayName = `${key}.jpg`;
  const thumbName = `${key}-thumb.jpg`;
  const displayOut = path.join(outDir, displayName);
  const thumbOut = path.join(outDir, thumbName);

  const input = sharp(srcPath, { failOn: "none" });
  const meta = await input.metadata();

  // Display size
  if (!(await fileExists(displayOut))) {
    await sharp(srcPath, { failOn: "none" })
      .rotate()
      .resize({ width: DISPLAY_MAX, withoutEnlargement: true })
      .jpeg({ quality: 82, mozjpeg: true, chromaSubsampling: "4:4:4" })
      .toFile(displayOut);
  }

  // Thumb size
  if (!(await fileExists(thumbOut))) {
    await sharp(srcPath, { failOn: "none" })
      .rotate()
      .resize({ width: THUMB_MAX, withoutEnlargement: true })
      .jpeg({ quality: 74, mozjpeg: true })
      .toFile(thumbOut);
  }

  // Real output dimensions (after resize/withoutEnlargement)
  const outMeta = await sharp(displayOut).metadata();

  // Blur placeholder (tiny)
  const blurBuf = await sharp(srcPath, { failOn: "none" })
    .rotate()
    .resize({ width: 24, withoutEnlargement: true })
    .jpeg({ quality: 40 })
    .toBuffer();
  const blurDataURL = `data:image/jpeg;base64,${blurBuf.toString("base64")}`;

  return {
    src: `/projects/${slug}/${displayName}`,
    thumb: `/projects/${slug}/${thumbName}`,
    width: outMeta.width ?? meta.width ?? DISPLAY_MAX,
    height: outMeta.height ?? meta.height ?? DISPLAY_MAX,
    blurDataURL,
  };
}

async function loadExistingManifest(genDir) {
  try {
    const raw = await fs.readFile(path.join(genDir, "images.json"), "utf8");
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

async function main() {
  const genDir = path.join(ROOT, "lib", "generated");
  // Seed with whatever manifest is already committed. Deploy targets (e.g.
  // Render) only get the pre-optimized public/projects/ + this manifest
  // checked out — the multi-hundred-MB raw source folders are gitignored and
  // never present there. When a source folder is missing we must leave its
  // existing entries untouched rather than dropping them.
  const manifest = await loadExistingManifest(genDir);
  let processed = 0;
  let skippedFolders = 0;

  for (const [folder, slug] of Object.entries(PROJECT_FOLDERS)) {
    const srcDir = path.join(ROOT, folder);
    if (!(await fileExists(srcDir))) {
      skippedFolders += 1;
      continue;
    }
    const outDir = path.join(ROOT, "public", "projects", slug);
    await ensureDir(outDir);

    const entries = await fs.readdir(srcDir);
    for (const entry of entries) {
      if (!/\.jpe?g$/i.test(entry)) continue; // skip Thumbs.db etc.
      const key = slugifyFile(entry);
      const manifestKey = `${slug}/${key}`;
      const srcPath = path.join(srcDir, entry);
      try {
        manifest[manifestKey] = await processImage(srcPath, slug, key, outDir);
        processed += 1;
        process.stdout.write(`  ✓ ${manifestKey}\n`);
      } catch (err) {
        console.error(`  ✗ ${manifestKey}: ${err.message}`);
      }
    }
  }

  if (skippedFolders === Object.keys(PROJECT_FOLDERS).length) {
    console.log(
      "No raw source folders found — using the pre-optimized assets already committed under public/projects/.\n"
    );
    return;
  }

  await ensureDir(genDir);
  await fs.writeFile(
    path.join(genDir, "images.json"),
    JSON.stringify(manifest, null, 2) + "\n",
    "utf8"
  );

  console.log(`\nOptimized ${processed} drawings. Manifest -> lib/generated/images.json`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
