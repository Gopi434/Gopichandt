import fs from "node:fs";
import path from "node:path";

const root = process.argv[2];             // e.g. public/works
const apply = process.argv[3] === "--go"; // without --go it only previews
if (!root) { console.log("Usage: node rename-works.mjs <folder> [--go]"); process.exit(1); }

const MEDIA = /\.(jpe?g|png|webp|gif|avif|mp4|webm)$/i;
const SKIP = new Set(["_t", "_f"]); // the generated folders are never touched
const cmp = (a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = entries.filter((e) => e.isFile() && MEDIA.test(e.name)).map((e) => e.name).sort(cmp);
  if (files.length) {
    const pad = String(files.length).length;
    const plan = files.map((f, i) => [f, String(i + 1).padStart(pad, "0") + path.extname(f).toLowerCase()]);
    console.log("\n" + dir);
    plan.forEach(([a, b]) => console.log("  ", a, "->", b));
    if (apply) { // two steps, so a new name never overwrites a file not yet renamed
      plan.forEach(([a], i) => fs.renameSync(path.join(dir, a), path.join(dir, `__tmp${i}`)));
      plan.forEach(([, b], i) => fs.renameSync(path.join(dir, `__tmp${i}`), path.join(dir, b)));
    }
  }
  entries.filter((e) => e.isDirectory() && !SKIP.has(e.name)).forEach((e) => walk(path.join(dir, e.name)));
}

walk(root);
console.log(apply ? "\nDone." : "\nPreview only. Add --go to rename.");