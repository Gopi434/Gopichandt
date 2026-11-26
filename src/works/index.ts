import { normalize } from "./normalize";
import type { Item } from "./types";
import { uiUx } from "./ui-ux";
import { graphicDesign } from "./graphic-design";
import { webDevelopment } from "./web-development";
import { motionDesign } from "./motion-design";
import { videoEditing } from "./video-editing";
import { threeD } from "./3d-design";
import { automation } from "./workflow-automation";

/**
 * WORKS PAGE DATA
 *
 * One file per domain (src/works/<domain>.ts), one line per work, so the page scales to any number of works:
 *   - add a work     -> add a line to that domain's file
 *   - remove / hide  -> delete the line, or use { src: "...", hidden: true }
 *   - reorder        -> move the line
 *   - new domain     -> add a section in src/data.ts, create a file like the others, and add it to the table below
 *
 * One line = one thumbnail. A work can hold SEVERAL images (first = thumbnail): ["a.jpg", "b.jpg", "c.jpg"].
 * Each image can be any format, a video file, or an embed (pasted <iframe> code or a YouTube / Vimeo / Loom link).
 * Every option (title, layout, ratio, thumb ...) is documented in src/works/types.ts.
 * Local files go in /public/works/<domain>/ and are written without a leading slash, e.g. "works/ui-ux/login.jpg".
 */
const TABLE = {
  "01": uiUx,
  "02": graphicDesign,
  "05": webDevelopment,
  "03": motionDesign,
  "04": videoEditing,
  "06": threeD,
  "07": automation,
};

/**
 * COLUMNS INSIDE AN OPENED WORK, per domain (keys = section numbers from src/data.ts). 1 = every image / video full width, one under the other;
 * 2 or more = that many side by side. A single work can override it: { columns: 3, images: [ ... ] } (1 to 10). Phones always show 1 column.
 */
const COLUMNS: Record<string, number> = {
  "01": 1, // UI/UX Design
  "02": 2, // Graphic Design
  "03": 1, // Motion Design
  "04": 1, // Video Editing
  "05": 1, // Web Development
  "06": 2, // 3D Design
  "07": 1, // Workflow Automation
};

/** Sections where the FIRST image of a work with a video is only the thumbnail (not shown again inside). Every other section shows it inside too. */
const COVER_ONLY = new Set(["03", "04"]); // Motion Design, Video Editing

// keys are the section numbers from src/data.ts
const cache = new Map<string, Item[]>();
export function getWorks(sectionNumber: string): Item[] {
  let items = cache.get(sectionNumber);
  if (!items) {
    items = normalize((TABLE as Record<string, typeof uiUx>)[sectionNumber] ?? [], sectionNumber, COLUMNS[sectionNumber] ?? 1, COVER_ONLY.has(sectionNumber));
    cache.set(sectionNumber, items);
  }
  return items;
}
