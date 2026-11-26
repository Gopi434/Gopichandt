/**
 * What you write in the domain files (src/works/<domain>.ts).
 * ONE ENTRY = ONE WORK (one thumbnail on the Works page). A work is made of one or more "media" (images / videos / embeds):
 * the FIRST media is the thumbnail, all of them open when the thumbnail is clicked. Entries can be written in four ways:
 *
 *   "works/ui-ux/login.jpg"                                   a work with ONE image (any format: jpg, png, webp, avif, gif, svg ...)
 *   ["works/ui-ux/a.jpg", "works/ui-ux/b.jpg", "https://..."]   a work with SEVERAL media: just put them in a list (first = thumbnail)
 *   { src: "works/ui-ux/a.png", title: "Checkout flow" }       one media with its own settings (see Media below)
 *   { src: "works/web-development/a.jpg", link: "https://..." }   an image that opens a web address (new tab) when it is clicked inside the work
 *   { title: "Banking app", layout: "long", images: [ ...any of the forms above, as many as you like... ] }   a work with its own settings
 *
 * WORKS WITH A VIDEO (Motion Design + Video Editing only): when a work contains an embed (video) and its FIRST entry is an image, that image is
 * only the thumbnail on the Works page; it is not shown again inside the opened work. In every other domain the first image is also shown inside, unless that work has `coverOnly: true`.
 *
 * A media can also be a video file ("works/motion/reel.mp4") or an embed: { embed: "<iframe src=...></iframe>" } (pasted code from
 * YouTube, Vimeo, Behance, Figma, Loom ...) or { embed: "https://www.youtube.com/watch?v=XXXXXXXXXXX" } (YouTube / Vimeo / Loom links are converted).
 */
export type MediaInput = string | Media | MediaGroup;
/** Several media of a work that use their OWN number of columns, e.g. [ "a.jpg", "b.jpg", { columns: 1, images: [ { embed: "..." }, { embed: "..." } ] } ] = 2 images in columns, then 2 videos full width. */
export interface MediaGroup {
  columns: number;
  images: MediaInput[];
}
export type WorkInput = MediaInput | MediaInput[] | WorkSet;

/** Old way to say how many columns: "long" = 1 column, "grid" = 2 columns. Still works; `columns` is the new way. */
export type Layout = "long" | "grid";

export interface Media {
  /** Image or video file: a path inside /public (no leading slash) or a web URL. Images and video files are told apart by the file extension. */
  src?: string;
  /** Pasted embed code (<iframe ...>) or a video page link. Use this instead of `src` for videos hosted on other platforms. */
  embed?: string;
  /** Cover shown for a video / embed (YouTube gets one automatically). For an image it replaces the small version in grids only. */
  thumb?: string;
  /** Shape, e.g. "16/9", "4:5", 1.5 (width / height). Normally NOT needed: it is measured from the image (the page waits for it, so layouts never jump), taken from the embed's width/height, or 16:9 for videos. */
  ratio?: number | string;
  /** Accessible description (screen readers / tooltip). */
  title?: string;
  /** true = keep the entry in the file but do not show it. */
  hidden?: boolean;
  /** A web address: when this IMAGE is clicked inside the opened work, the address opens in a new tab. */
  link?: string;
  /** true = this image / video takes the FULL row in a work with 2 or more columns. Only the ones you mark. */
  wide?: boolean;
  /** true = fit the screen: the media is shown as large as it can be WITHOUT being taller than the screen (a tall phone-shaped video / image no longer needs a long scroll). Only the ones you mark. */
  fit?: boolean;
}

/** A work with several media and/or its own settings. */
export interface WorkSet {
  images: MediaInput[];
  title?: string;
  /** Old option: "long" = 1 column, "grid" = 2 columns. Use `columns` instead. */
  layout?: Layout;
  /**
   * How many images / videos / embeds sit side by side INSIDE the opened work, 1 to 10. Overrides the default of the domain
   * (UI/UX 1, Graphic 2, Web 1, Motion 1, Video 1, 3D 2, Automation 1; set in src/works/index.ts). 1 = full width, one under the other.
   * On phones every work is always 1 column. Add `wide: true` to a media to make it take a full row, `fit: true` to fit it to the screen height.
   */
  columns?: number;
  /**
   * true = the FIRST image is only the thumbnail on the Works page and is not shown again inside the opened work (e.g. a work that holds only videos).
   * false = the first image is shown inside too. Leave it out for the default of the domain (Motion + Video Editing hide it in works with a video, every other domain shows it).
   */
  coverOnly?: boolean;
  /** Thumbnail on the Works page, when it should not be the first media. */
  thumb?: string;
  ratio?: number | string;
  hidden?: boolean;
}

export type Kind = "image" | "video" | "embed";

/** One image / video / embed after it has been read and checked. */
export interface Piece {
  id: string;
  kind: Kind;
  /** image url, video file url, or iframe url */
  src: string;
  thumb?: string;
  /** web-sized version opened in the full view (made by `npm run works`); `src` is the fallback */
  full?: string;
  /** width / height when known up front (from the optimiser's manifest, or measured before the grid is drawn) */
  ratio?: number;
  title: string;
  /** opens in a new tab when the image is clicked in the opened work */
  link?: string;
  /** columns of the group this media belongs to (unset = the work's columns) */
  cols?: number;
  /** takes a full row in a work with 2 or more columns */
  wide?: boolean;
  /** fitted to the screen height (see Media.fit) */
  fit?: boolean;
}

/** A work after it has been read and checked: this is what the Works page renders. */
export interface Item {
  id: string;
  title: string;
  /** how many columns the opened work uses on a computer (1-10); phones always use 1 */
  columns: number;
  pieces: Piece[];
  /** what the thumbnail shows (the first piece, or the `thumb` override) */
  cover: Piece;
}
