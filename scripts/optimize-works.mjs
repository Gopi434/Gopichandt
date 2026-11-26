// /**
//  * Works optimiser: run with  npm run works  (it also runs before `npm run dev` and `npm run build`).
//  * For every image in public/works it writes
//  *   - a small thumbnail   public/works/_t/<path>.webp  (640px wide)  -> used in the grids
//  *   - a web-sized version public/works/_f/<path>.webp  (max 2200px wide, only when the original is large) -> used in the full view
//  * and records every image's shape + those files in src/works/manifest.json, so pages draw instantly and load small files.
//  * Your original files are never changed. Safe to run again: only new / changed images are processed.
//  */
// import fs from "node:fs";
// import path from "node:path";
// import { fileURLToPath } from "node:url";

// const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
// const pub = path.join(root, "public");
// const base = path.join(pub, "works");
// const out = path.join(root, "src/works/manifest.json");
// const THUMB_W = 640, FULL_W = 2200, BIG_BYTES = 350 * 1024;

// let sharp = null;
// try { sharp = (await import("sharp")).default; } catch { console.warn("[works] 'sharp' is not installed: only shapes are recorded (run npm install)."); }

// const walk = (d) => (fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
//   const p = path.join(d, e.name);
//   return e.isDirectory() ? (e.name === "_t" || e.name === "_f" ? [] : walk(p)) : [p];
// }) : []);

// const manifest = {};
// for (const file of walk(base)) {
//   const ext = path.extname(file).toLowerCase();
//   const rel = path.relative(pub, file).split(path.sep).join("/"); // e.g. works/ui-ux/01.svg
//   const inner = path.relative(base, file).split(path.sep).join("/");
//   if (ext === ".svg") {
//     const s = fs.readFileSync(file, "utf8").slice(0, 2000);
//     const vb = /viewBox\s*=\s*["']\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/.exec(s);
//     const w = /\swidth\s*=\s*["']([\d.]+)/.exec(s), h = /\sheight\s*=\s*["']([\d.]+)/.exec(s);
//     const r = vb ? +vb[1] / +vb[2] : w && h ? +w[1] / +h[1] : 0;
//     if (r > 0) manifest[rel] = { r: +r.toFixed(4) };
//     continue;
//   }
//   if (!sharp || ![".jpg", ".jpeg", ".png", ".webp", ".avif", ".tif", ".tiff"].includes(ext)) continue;
//   try {
//     const meta = await sharp(file).metadata();
//     if (!meta.width || !meta.height) continue;
//     const w = meta.width, h = meta.height;
//     const entry = { r: +(w / h).toFixed(4) };
//     const stamp = fs.statSync(file).mtimeMs;
//     const job = async (dir, width, quality) => {
//       const target = path.join(base, dir, inner.replace(/\.[^.]+$/, "") + ".webp");
//       const url = `works/${dir}/${inner.replace(/\.[^.]+$/, "")}.webp`;
//       if (!fs.existsSync(target) || fs.statSync(target).mtimeMs < stamp) {
//         fs.mkdirSync(path.dirname(target), { recursive: true });
//         await sharp(file).rotate().resize({ width: Math.min(width, w), withoutEnlargement: true }).webp({ quality }).toFile(target);
//       }
//       return url;
//     };
//     if (w > THUMB_W) entry.t = await job("_t", THUMB_W, 74);
//     const size = fs.statSync(file).size;
//     const fullH = Math.round((h * Math.min(FULL_W, w)) / w);
//     if ((w > FULL_W || size > BIG_BYTES || ext === ".png") && fullH < 16000) entry.f = await job("_f", FULL_W, 82);
//     manifest[rel] = entry;
//   } catch (e) { console.warn(`[works] skipped ${rel}: ${e.message}`); }
// }
// const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
// const next = JSON.stringify(sorted, null, 1) + "\n";
// if (!fs.existsSync(out) || fs.readFileSync(out, "utf8") !== next) fs.writeFileSync(out, next);
// console.log(`[works] ${Object.keys(sorted).length} images recorded`);






/**
 * Works optimiser: run with npm run works
 * It also runs before npm run dev and npm run build.
 *
 * For every supported image in public/works it writes:
 *   - Thumbnail: public/works/_t/<path>.webp (640px wide)
 *   - Full version: public/works/_f/<path>.webp (max 2200px wide, when needed)
 *
 * Records image dimensions and generated files in src/works/manifest.json.
 * Original files are never changed.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  ".."
);

const pub = path.join(root, "public");
const base = path.join(pub, "works");
const out = path.join(root, "src/works/manifest.json");

const THUMB_W = 640;
const FULL_W = 2200;
const BIG_BYTES = 350 * 1024;

const SUPPORTED = [
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".avif",
  ".tif",
  ".tiff",
];

let sharp = null;

try {
  sharp = (await import("sharp")).default;
} catch {
  console.warn(
    "[works] 'sharp' is not installed. Only SVG shapes can be recorded. Run npm install."
  );
}

const skipped = [];

const walk = (dir) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const file = path.join(dir, entry.name);

        return entry.isDirectory()
          ? entry.name === "_t" || entry.name === "_f"
            ? []
            : walk(file)
          : [file];
      })
    : [];

const manifest = {};

for (const file of walk(base)) {
  const ext = path.extname(file).toLowerCase();

  const rel = path
    .relative(pub, file)
    .split(path.sep)
    .join("/");

  const inner = path
    .relative(base, file)
    .split(path.sep)
    .join("/");

  // SVG handling
  if (ext === ".svg") {
    try {
      const content = fs.readFileSync(file, "utf8").slice(0, 2000);

      const vb =
        /viewBox\s*=\s*["']\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/.exec(
          content
        );

      const w = /\swidth\s*=\s*["']([\d.]+)/.exec(content);
      const h = /\sheight\s*=\s*["']([\d.]+)/.exec(content);

      const ratio = vb
        ? Number(vb[1]) / Number(vb[2])
        : w && h
          ? Number(w[1]) / Number(h[1])
          : 0;

      if (ratio > 0 && Number.isFinite(ratio)) {
        manifest[rel] = {
          r: +ratio.toFixed(4),
        };
      } else {
        skipped.push(`${rel} — SVG aspect ratio not detected`);
      }
    } catch (error) {
      skipped.push(`${rel} — ${error.message}`);
    }

    continue;
  }

  // Unsupported formats
  if (!SUPPORTED.includes(ext)) {
    skipped.push(`${rel} — Unsupported format`);
    continue;
  }

  // Sharp unavailable
  if (!sharp) {
    skipped.push(`${rel} — Sharp not installed`);
    continue;
  }

  try {
    const meta = await sharp(file).metadata();

    if (!meta.width || !meta.height) {
      skipped.push(`${rel} — Missing image dimensions`);
      continue;
    }

    const w = meta.width;
    const h = meta.height;

    const entry = {
      r: +(w / h).toFixed(4),
    };

    const stamp = fs.statSync(file).mtimeMs;

    // Generate optimised WebP
    const job = async (dir, width, quality) => {
      const target = path.join(
        base,
        dir,
        inner.replace(/\.[^.]+$/, "") + ".webp"
      );

      const url = `works/${dir}/${inner.replace(/\.[^.]+$/, "")}.webp`;

      if (
        !fs.existsSync(target) ||
        fs.statSync(target).mtimeMs < stamp
      ) {
        fs.mkdirSync(path.dirname(target), {
          recursive: true,
        });

        await sharp(file)
          .rotate()
          .resize({
            width: Math.min(width, w),
            withoutEnlargement: true,
          })
          .webp({ quality })
          .toFile(target);
      }

      return url;
    };

    // Thumbnail
    if (w > THUMB_W) {
      entry.t = await job("_t", THUMB_W, 74);
    }

    // Full-size version
    const size = fs.statSync(file).size;

    const fullH = Math.round(
      (h * Math.min(FULL_W, w)) / w
    );

    if (
      (w > FULL_W || size > BIG_BYTES || ext === ".png") &&
      fullH < 16000
    ) {
      entry.f = await job("_f", FULL_W, 82);
    }

    manifest[rel] = entry;
  } catch (error) {
    skipped.push(`${rel} — Processing failed: ${error.message}`);
  }
}

// Sort manifest
const sorted = Object.fromEntries(
  Object.entries(manifest).sort(([a], [b]) =>
    a.localeCompare(b)
  )
);

const next = JSON.stringify(sorted, null, 1) + "\n";

// Write only when changed
if (
  !fs.existsSync(out) ||
  fs.readFileSync(out, "utf8") !== next
) {
  fs.writeFileSync(out, next);
}

// Final report
console.log("\n========== WORKS OPTIMISER ==========");

console.log(
  `[works] ${Object.keys(sorted).length} images recorded`
);

console.log(
  `[works] ${skipped.length} files skipped`
);

if (skipped.length) {
  console.log("\nSkipped files:");

  skipped.forEach((file) => {
    console.log(" - " + file);
  });
} else {
  console.log("\nNo files skipped.");
}

console.log("\n=====================================\n");
