import manifest from "./manifest.json";
import type { Item, Kind, Media, MediaGroup, MediaInput, Piece, WorkInput, WorkSet } from "./types";

export const VIDEO_FILE = /\.(mp4|webm|mov|m4v|ogv|ogg)(?:[?#].*)?$/i;

/** 1.5 | "3/2" | "3:2" | "1200x800"  ->  1.5 */
export function parseRatio(r: unknown): number | undefined {
  if (typeof r === "number") return r > 0 && isFinite(r) ? r : undefined;
  if (typeof r !== "string") return undefined;
  const m = /^\s*([\d.]+)\s*(?:[/:xX]\s*([\d.]+))?\s*$/.exec(r);
  if (!m) return undefined;
  const v = m[2] ? parseFloat(m[1]) / parseFloat(m[2]) : parseFloat(m[1]);
  return v > 0 && isFinite(v) ? v : undefined;
}

const http = (u: string) => (u.startsWith("//") ? "https:" + u : u);
const isWeb = (u: string) => /^https?:\/\//i.test(u);

/** Known video page links -> their embeddable player url (+ an automatic thumbnail and shape where the platform allows it). Anything else is used as is. */
function provider(url: string): { src: string; thumb?: string; ratio?: number } {
  let u: URL;
  try { u = new URL(url); } catch { return { src: url }; }
  const host = u.hostname.replace(/^www\./, "");
  const parts = u.pathname.split("/").filter(Boolean);
  if (host === "youtu.be" || host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
    const id = host === "youtu.be" ? parts[0] : parts[0] === "watch" ? u.searchParams.get("v") : parts[0] === "embed" || parts[0] === "shorts" || parts[0] === "live" ? parts[1] : null;
    if (id && /^[\w-]{6,}$/.test(id)) return { src: `https://www.youtube.com/embed/${id}`, thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, ratio: parts[0] === "shorts" ? 9 / 16 : undefined };
  }
  if (host === "vimeo.com") {
    const id = parts.find((p) => /^\d+$/.test(p));
    const hash = parts.find((p) => /^[0-9a-f]{8,}$/i.test(p) && p !== id);
    if (id) return { src: `https://player.vimeo.com/video/${id}${hash ? `?h=${hash}` : ""}` };
  }
  if (host === "loom.com" && parts[0] === "share" && parts[1]) return { src: `https://www.loom.com/embed/${parts[1]}` };
  return { src: url };
}

/** Pasted `<iframe ...>` code, or a plain link  ->  the player url (+ shape from the iframe's width / height). The code itself is never injected into the page: only its src is read. */
export function fromEmbed(code: string): { src: string; thumb?: string; ratio?: number } | null {
  const text = code.trim();
  let raw: string | null | undefined;
  let ratio: number | undefined;
  if (/^</.test(text)) {
    const f = new DOMParser().parseFromString(text, "text/html").querySelector("iframe");
    raw = f?.getAttribute("src");
    const w = f?.getAttribute("width") ?? "", h = f?.getAttribute("height") ?? "";
    if (/^\d+(\.\d+)?(px)?$/.test(w) && /^\d+(\.\d+)?(px)?$/.test(h)) ratio = parseFloat(w) / parseFloat(h);
    else { // width="100%" height="100%" (Behance / Vimeo style): use the iframe's own style="aspect-ratio:9/16" when it has one
      const m = /aspect-ratio\s*:\s*([\d.]+)\s*(?:\/\s*([\d.]+))?/i.exec(f?.getAttribute("style") ?? "");
      if (m) ratio = m[2] ? parseFloat(m[1]) / parseFloat(m[2]) : parseFloat(m[1]);
    }
  } else raw = text;
  if (!raw) return null;
  const src = http(raw.trim());
  if (!isWeb(src)) return null; // only http(s) players: nothing else is ever put into an iframe
  const p = provider(src);
  return { ...p, ratio: ratio ?? p.ratio };
}

function piece(entry: Exclude<MediaInput, MediaGroup>, id: string, label: string): Piece | null {
  const w: Media = typeof entry === "string" ? { src: entry } : entry;
  if (!w || w.hidden) return null;
  const title = w.title ?? "";
  const link = w.link && isWeb(w.link.trim()) ? w.link.trim() : undefined; // only http(s) addresses
  const ratio = parseRatio(w.ratio);
  if (w.embed) {
    const e = fromEmbed(w.embed);
    if (!e) { console.warn(`[works] ${label}: embed has no usable http(s) iframe src, skipped`); return null; }
    return { id, kind: "embed", src: e.src, thumb: w.thumb ?? e.thumb, ratio: ratio ?? e.ratio ?? 16 / 9, title, wide: w.wide, fit: w.fit };
  }
  if (!w.src) { console.warn(`[works] ${label}: needs "src" or "embed", skipped`); return null; }
  const kind: Kind = VIDEO_FILE.test(w.src) ? "video" : "image";
  const m = kind === "image" ? (manifest as Record<string, { r?: number; t?: string; f?: string }>)[w.src.replace(/^\//, "")] : undefined; // made by `npm run works`
  return { id, kind, src: w.src, full: m?.f, thumb: w.thumb ?? m?.t, ratio: ratio ?? m?.r ?? (kind === "video" ? 16 / 9 : undefined), title, link, wide: w.wide, fit: w.fit };
}

/** The domain files list works in the friendly form; this turns each into the strict form the page renders (and drops hidden / broken entries). */
export const MAX_COLUMNS = 10;
const clampCols = (n: unknown) => Math.min(MAX_COLUMNS, Math.max(1, Math.round(Number(n)) || 1));

/** `coverOnly` (default of Motion + Video Editing): in a work with a video, the first image is just the thumbnail and is not shown again inside. A work's own `coverOnly: true / false` overrides it. */
/** `defaultColumns` = the domain's default (see src/works/index.ts); a work's own `columns` (or the old `layout`) overrides it. */
export function normalize(list: WorkInput[], scope: string, defaultColumns: number, coverOnly = false): Item[] {
  const out: Item[] = [];
  list.forEach((entry, n) => {
    const id = `${scope}:${n}`;
    const set: WorkSet | null =
      Array.isArray(entry) ? { images: entry }
      : entry && typeof entry === "object" && "images" in entry ? entry
      : null;
    const raw = set ? set.images : [entry as MediaInput];
    if (set?.hidden) return;
    // a group { columns, images } inside a work: its media use the group's own number of columns
    const flat: { m: Exclude<MediaInput, MediaGroup>; cols?: number }[] = raw.flatMap((m) =>
      m && typeof m === "object" && "images" in m ? m.images.filter((x) => !(x && typeof x === "object" && "images" in x)).map((x) => ({ m: x as Exclude<MediaInput, MediaGroup>, cols: clampCols(m.columns) })) : [{ m: m as Exclude<MediaInput, MediaGroup> }]);
    const pieces = flat.map((f, k) => { const p = piece(f.m, `${id}.${k}`, `${scope} #${n + 1}.${k + 1}`); if (p && f.cols) p.cols = f.cols; return p; }).filter((p): p is Piece => !!p);
    if (!pieces.length) return;
    let cover = pieces[0];
    let shownPieces = pieces;
    if (set?.thumb) cover = { ...cover, kind: "image", src: set.thumb, full: undefined, thumb: undefined, ratio: parseRatio(set.ratio) };
    else if (pieces.length > 1 && pieces[0].kind === "image" && (set?.coverOnly ?? (coverOnly && pieces.some((p) => p.kind === "embed")))) shownPieces = pieces.slice(1); // the first image is only the thumbnail: by default in Motion + Video Editing (works with a video), in any other work with `coverOnly: true`
    else if (set && parseRatio(set.ratio)) cover = { ...cover, ratio: parseRatio(set.ratio) };
    out.push({ id, title: set?.title ?? pieces[0].title, columns: clampCols(set?.columns ?? (set?.layout ? (set.layout === "grid" ? 2 : 1) : defaultColumns)), pieces: shownPieces, cover });
  });
  return out;
}

/** YouTube / Vimeo players start playing right away when asked to (used after a click on a cover). Other players are left as they are. */
export function withAutoplay(url: string): string {
  try {
    const u = new URL(url);
    if (/(^|\.)(youtube(-nocookie)?\.com|player\.vimeo\.com)$/.test(u.hostname)) { u.searchParams.set("autoplay", "1"); return u.toString(); }
  } catch { /* keep the url */ }
  return url;
}
