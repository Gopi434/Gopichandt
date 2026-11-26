import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import Modal from "./Modal";
import { SECTIONS } from "../data";
import { getWorks } from "../works";
import type { Item, Piece } from "../works/types";
import { withAutoplay } from "../works/normalize";

const CloseIcon = ({ size = 22 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
);
const Chevron = ({ dir }: { dir: "l" | "r" }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={dir === "l" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} /></svg>
);
const PlayIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" /></svg>
);

/* ---------------- shapes: measured BEFORE the grid is drawn, so the layout is always the same ---------------- */

const DEFAULT_RATIO = 4 / 3; // an image that cannot be read gets this shape
const seen = new Map<string, number>(); // image url -> width / height (0 = could not be read)

/** The image behind a piece's tile: the cover given for it, or the image itself. Videos / embeds without a cover have none (their shape is known up front). */
const shown = (p: Piece) => p.thumb ?? (p.kind === "image" ? p.src : undefined);

function probe(src: string): Promise<number> {
  const known = seen.get(src);
  if (known !== undefined) return Promise.resolve(known);
  return new Promise((res) => {
    const im = new Image();
    const t = window.setTimeout(() => res(0), 8000); // a slow image never blocks the page (it just gets the default shape this time)
    const done = (r: number) => { clearTimeout(t); seen.set(src, r); res(r); };
    im.onload = () => done(im.naturalWidth && im.naturalHeight ? im.naturalWidth / im.naturalHeight : 0);
    im.onerror = () => done(0);
    im.src = src;
  });
}

/**
 * Shapes of all `pieces` (id -> width / height). `null` until every one is known, so the grid is built once, from complete information:
 * the order of loading can never change the result, a refresh always gives the same layout.
 */
function useRatios(pieces: Piece[]): Map<string, number> | null {
  const ready = useMemo(() => {
    const m = new Map<string, number>();
    for (const p of pieces) {
      if (p.ratio) { m.set(p.id, p.ratio); continue; }
      const s = shown(p);
      const r = s ? seen.get(s) : DEFAULT_RATIO;
      if (r === undefined) return null;
      m.set(p.id, r || DEFAULT_RATIO);
    }
    return m;
  }, [pieces]);
  const [late, setLate] = useState<{ for: Piece[]; map: Map<string, number> } | null>(null);
  useEffect(() => {
    if (ready) return;
    let live = true;
    Promise.all(pieces.map(async (p): Promise<[string, number]> => [p.id, p.ratio ?? (shown(p) ? (await probe(shown(p)!)) || DEFAULT_RATIO : DEFAULT_RATIO)]))
      .then((e) => { if (live) setLate({ for: pieces, map: new Map(e) }); });
    return () => { live = false; };
  }, [pieces, ready]);
  return ready ?? (late && late.for === pieces ? late.map : null);
}

/* ---------------- masonry ---------------- */

/** Column count from the window width (never from the content, so it cannot change by itself). */
const colsFor = (w: number) => (w < 480 ? 2 : w < 760 ? 3 : 4); // at most 4 columns so the cards stay big
function useCols() {
  const [c, setC] = useState(() => colsFor(innerWidth));
  useEffect(() => {
    let raf = 0;
    const f = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => setC(colsFor(innerWidth))); };
    f();
    addEventListener("resize", f);
    return () => { removeEventListener("resize", f); cancelAnimationFrame(raf); };
  }, []);
  return c;
}

/** true on phones (width up to 640px): inside an opened work every image is then 1 column, straight at full width. */
const PHONE = "(max-width: 640px)";
function usePhone() {
  const [p, setP] = useState(() => matchMedia(PHONE).matches);
  useEffect(() => {
    const m = matchMedia(PHONE);
    const f = () => setP(m.matches);
    f();
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);
  return p;
}

/** Each tile goes to the currently shortest column, in reading order: no rows, no cells, every tile keeps its own shape. */
function pack(ratios: number[], cols: number): number[][] {
  const h = new Array(cols).fill(0);
  const out: number[][] = Array.from({ length: cols }, () => []);
  ratios.forEach((r, i) => {
    let c = 0;
    for (let k = 1; k < cols; k++) if (h[k] < h[c] - 1e-6) c = k;
    out[c].push(i);
    h[c] += 1 / r;
  });
  return out;
}

function Masonry({ ratios, cols, render, label }: { ratios: number[]; cols: number; render: (i: number) => ReactNode; label: string }) {
  const columns = useMemo(() => pack(ratios, cols), [ratios, cols]);
  return (
    <div className="wk-grid" role="list" aria-label={label}>
      {columns.map((col, c) => (
        <div className="wk-col" key={c}>
          {col.map((i) => <div role="listitem" key={i}>{render(i)}</div>)}
        </div>
      ))}
    </div>
  );
}

/** Width of the scrollbar of `ref` (0 for overlay scrollbars): floating buttons keep this far away from the right edge so they never touch it. */
function useScrollbar(ref: RefObject<HTMLElement | null>, dep: unknown) {
  const [w, setW] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const f = () => setW(el.offsetWidth - el.clientWidth);
    f();
    const ro = new ResizeObserver(f);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    return () => ro.disconnect();
  }, [ref, dep]);
  return w;
}

/** Starts downloading the full-size image of a piece before it is opened (once). */
const warmed = new Set<string>();
function warm(p: Piece) {
  if (p.kind !== "image") return;
  const s = p.full ?? p.src;
  if (warmed.has(s)) return;
  warmed.add(s);
  const im = new Image();
  im.decoding = "async";
  im.src = s;
}

/* ---------------- tile ---------------- */

/** One thumbnail. Its shape is fixed (given or measured beforehand), the picture fills it. */
function Tile({ piece, ratio, label, onOpen, onWarm, eager, big = false }: { piece: Piece; ratio: number; label: string; onOpen: () => void; onWarm?: () => void; eager: boolean; big?: boolean }) {
  // `big` (tiles INSIDE an opened work): the web-sized version (_f) or the original, so a large tile is sharp; the small version (_t) is only for the Works page thumbnails
  const [img, setImg] = useState(big && piece.kind === "image" ? piece.full ?? piece.src : shown(piece));
  const [state, setState] = useState<"load" | "ok" | "err">(piece.kind === "embed" && !img ? "ok" : "load");
  // a missing small version falls back to the original image
  const failed = () => { if (piece.kind === "image" && img !== piece.src) setImg(piece.src); else setState("err"); };
  return (
    <button type="button" className={"wk-shot " + state + (img || piece.kind === "video" ? "" : " bare")} style={{ aspectRatio: String(ratio) }} onClick={onOpen}
      onPointerEnter={onWarm} onFocus={onWarm} onTouchStart={onWarm} aria-label={label}>
      {img ? (
        <img src={img} alt="" loading={eager ? "eager" : "lazy"} decoding="async" draggable={false} onLoad={() => setState("ok")} onError={failed} />
      ) : piece.kind === "video" ? (
        <video src={piece.src.includes("#") ? piece.src : `${piece.src}#t=0.1`} muted playsInline preload="metadata" disablePictureInPicture onLoadedData={() => setState("ok")} onError={() => setState("err")} />
      ) : null}
      {piece.kind !== "image" && <span className="wk-play" aria-hidden="true"><PlayIcon /></span>}
    </button>
  );
}

/* ---------------- full media ---------------- */

/** Embedded player. With a cover image it first shows only the cover (nothing heavy loads); the player is loaded when the cover is clicked. */
function Embed({ p, alt }: { p: Piece; alt: string }) {
  const [live, setLive] = useState(!p.thumb);
  const [clicked, setClicked] = useState(false);
  const ratio = String(p.ratio ?? 16 / 9);
  const fit = p.fit ? " fit" : "";
  const st = { aspectRatio: ratio, "--r": ratio } as CSSProperties;
  if (!live) {
    return (
      <button type="button" className={"lb-media lb-embed lb-facade" + fit} style={st} onClick={() => { setClicked(true); setLive(true); }} aria-label={`Play ${alt}`}>
        <img src={p.thumb} alt="" decoding="async" draggable={false} onError={() => setLive(true)} />
        <span className="wk-play big" aria-hidden="true"><PlayIcon /></span>
      </button>
    );
  }
  return (
    <iframe className={"lb-media lb-embed" + fit} src={clicked ? withAutoplay(p.src) : p.src} title={alt} style={st}
      allow="autoplay; fullscreen; picture-in-picture; encrypted-media; clipboard-write" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
  );
}

/** An image / video / embed at full size: the full width of the screen (square images are fitted to the screen height instead). */
function Full({ p, eager = true, alt }: { p: Piece; eager?: boolean; alt: string }) {
  const [sq, setSq] = useState(!!p.ratio && Math.abs(p.ratio - 1) < 0.03);
  const [src, setSrc] = useState(p.full ?? p.src);
  const cls = "lb-media" + (sq || (p.fit && p.kind === "image") ? " sq" : "");
  if (p.kind === "image") {
    const img = (
      <img className={cls} src={src} alt={alt} draggable={false} loading={eager ? "eager" : "lazy"} decoding="async" {...(eager ? ({ fetchpriority: "high" } as object) : {})}
        onLoad={(e) => { const { naturalWidth: w, naturalHeight: h } = e.currentTarget; if (w && h) setSq(Math.abs(w / h - 1) < 0.03); }}
        onError={() => { if (src !== p.src) setSrc(p.src); }} />
    );
    // an image with a `link` (see src/works/types.ts) opens that address in a new tab when it is clicked
    return p.link ? <a className="lb-link" href={p.link} target="_blank" rel="noopener noreferrer" title="Opens in a new tab">{img}</a> : img;
  }
  if (p.kind === "video") return <video className={cls + (p.fit ? " fit" : "")} style={p.fit ? ({ "--r": p.ratio ?? 16 / 9 } as CSSProperties) : undefined} src={p.src} poster={p.thumb} controls playsInline preload="metadata" aria-label={alt} />;
  return <Embed p={p} alt={alt} />;
}

/** Close / previous / next, floating. Grey with a white icon, round, and kept clear of the scrollbar. */
function Controls({ onClose, onPrev, onNext, sb }: { onClose: () => void; onPrev?: () => void; onNext?: () => void; sb: number }) {
  return (
    <div className="lb-ui" style={{ "--sbw": `${sb}px` } as CSSProperties}>
      <button type="button" className="lb-btn lb-x" onClick={onClose} aria-label="Close" data-autofocus><CloseIcon /></button>
      {onPrev && <button type="button" className="lb-btn lb-nav prev" onClick={onPrev} aria-label="Previous"><Chevron dir="l" /></button>}
      {onNext && <button type="button" className="lb-btn lb-nav next" onClick={onNext} aria-label="Next"><Chevron dir="r" /></button>}
    </div>
  );
}

/** Arrow keys -> previous / next while `on`. */
function useArrows(on: boolean, step: (d: number) => void) {
  useEffect(() => {
    if (!on) return;
    const f = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    };
    addEventListener("keydown", f);
    return () => removeEventListener("keydown", f);
  }, [on, step]);
}

/** One image of a work (grid works), at the full width of the screen and scrollable; a square image is fitted to the screen. Previous / next walk through the images of that work. */
function Fit({ open, pieces, index, onIndex, onClose, title }: { open: boolean; pieces: Piece[]; index: number; onIndex: (i: number) => void; onClose: () => void; title: string }) {
  const n = pieces.length;
  const i = Math.min(Math.max(index, 0), Math.max(n - 1, 0));
  const step = useCallback((d: number) => onIndex((i + d + n) % n), [i, n, onIndex]);
  useArrows(open && n > 1, step);
  const scroller = useRef<HTMLDivElement>(null);
  const p = pieces[i];
  const sb = useScrollbar(scroller, p?.id);
  useEffect(() => { scroller.current?.scrollTo({ top: 0 }); }, [p?.id]);
  if (!p) return null;
  return (
    <Modal open={open} onClose={onClose} label="Image" className="lb fit-view">
      <Controls onClose={onClose} onPrev={n > 1 ? () => step(-1) : undefined} onNext={n > 1 ? () => step(1) : undefined} sb={sb} />
      <div className="lb-scroll" ref={scroller} onClick={(e) => { if (!(e.target as HTMLElement).closest(".lb-media")) onClose(); }}>
        <div className="lb-in is-one" key={p.id}><Full p={p} alt={p.title || title || `Image ${i + 1}`} /></div>
      </div>
    </Modal>
  );
}

/* ---------------- a work, opened ---------------- */

/**
 * The opened work, by its number of columns (default per domain in src/works/index.ts, `columns` on the work, or `columns` on a group of media inside it; phones always 1):
 * 1 column: all its images one after another, each at the full width of the screen, scrolling.
 * 2-10 columns: images in a masonry grid (a click opens that image at full width); videos / embeds in a work sit in the columns and play in place.
 * Previous / next move to the neighbouring work.
 */
function Viewer({ open, items, index, onIndex, onClose }: { open: boolean; items: Item[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const n = items.length;
  const i = Math.min(Math.max(index, 0), Math.max(n - 1, 0));
  const it = items[i];
  const [fit, setFit] = useState({ open: false, i: 0 });
  const scroller = useRef<HTMLDivElement>(null);
  const sb = useScrollbar(scroller, it?.id);
  const ratios = useRatios(it?.pieces ?? []);
  const phone = usePhone();
  const step = useCallback((d: number) => onIndex((i + d + n) % n), [i, n, onIndex]);
  useArrows(open && n > 1 && !fit.open, step);

  useEffect(() => { setFit((f) => (f.open ? { ...f, open: false } : f)); scroller.current?.scrollTo({ top: 0 }); }, [it?.id, open]);
  useEffect(() => { // warm the neighbouring works so previous / next is instant
    if (!open) return;
    [1, -1].forEach((d) => items[(i + d + n) % n]?.pieces.slice(0, 2).forEach(warm));
  }, [open, i, n, items]);

  if (!it) return null;
  const label = it.title || `Work ${i + 1}`;
  const many = it.pieces.length > 1;
  const imgs = it.pieces.filter((p) => p.kind === "image"); // what the big view (Fit) walks through
  // consecutive media with the same number of columns form one segment (a group { columns, images } inside a work sets its own); phones: always 1 column
  const segs: { cols: number; idx: number[] }[] = [];
  it.pieces.forEach((p, k) => {
    const c = phone ? 1 : p.cols ?? it.columns;
    const last = segs[segs.length - 1];
    if (last && last.cols === c) last.idx.push(k); else segs.push({ cols: c, idx: [k] });
  });
  const tile = (k: number) => <Tile big piece={it.pieces[k]} ratio={ratios?.get(it.pieces[k].id) ?? DEFAULT_RATIO} eager={k < 8} label={`${it.pieces[k].title || `${label}, image ${k + 1}`}, open`} onOpen={() => setFit({ open: true, i: imgs.indexOf(it.pieces[k]) })} onWarm={() => warm(it.pieces[k])} />;
  const full = (k: number) => <Full p={it.pieces[k]} eager={k < 2} alt={it.pieces[k].title || `${label}, image ${k + 1}`} />;
  const segment = (s: { cols: number; idx: number[] }, key: number): ReactNode => {
    const live = s.idx.some((k) => it.pieces[k].kind !== "image");
    if (s.cols === 1 || s.idx.length === 1) return <div className="lb-long" key={key}>{s.idx.map((k) => <div className="lb-one" key={it.pieces[k].id}>{full(k)}</div>)}</div>;
    if (live) {
      // 2+ columns with videos / embeds: side by side, playing in place; a media marked `wide: true` takes the full row
      return <div key={key} className={"lb-cols n" + s.cols} style={{ "--cols": s.cols } as CSSProperties}>{s.idx.map((k) => <div key={it.pieces[k].id} className={"lb-cell" + (it.pieces[k].wide ? " wide" : "")}>{full(k)}</div>)}</div>;
    }
    // images in `cols` columns (masonry, each keeps its own shape; a click opens it big); each one marked `wide: true` takes the full row (the grid continues after it)
    const groups: { wide: boolean; idx: number[] }[] = [];
    s.idx.forEach((k) => {
      const last = groups[groups.length - 1];
      if (it.pieces[k].wide) groups.push({ wide: true, idx: [k] });
      else if (last && !last.wide) last.idx.push(k);
      else groups.push({ wide: false, idx: [k] });
    });
    return ratios ? (
      <div key={key} className={"wk-segs n" + s.cols}>
        {groups.map((g) => g.wide
          ? <div key={g.idx[0]}>{tile(g.idx[0])}</div>
          : <Masonry key={g.idx[0]} label={label} ratios={g.idx.map((k) => ratios.get(it.pieces[k].id) ?? DEFAULT_RATIO)} cols={Math.min(s.cols, g.idx.length)} render={(j) => tile(g.idx[j])} />)}
      </div>
    ) : null;
  };
  const hasGrid = segs.some((s) => s.cols > 1 && s.idx.length > 1 && s.idx.every((k) => it.pieces[k].kind === "image"));
  const onlyGrid = segs.length === 1 && hasGrid;
  const body: ReactNode = !many ? <Full p={it.pieces[0]} alt={label} /> : segs.length === 1 ? segment(segs[0], 0) : <div className="lb-segs">{segs.map((s, k) => segment(s, k))}</div>;
  return (
    <Modal open={open} onClose={onClose} label="Work" className="lb">
      <Controls onClose={onClose} onPrev={n > 1 ? () => step(-1) : undefined} onNext={n > 1 ? () => step(1) : undefined} sb={sb} />
      {/* a click on the empty space around the work closes it */}
      <div className="lb-scroll" ref={scroller} onClick={(e) => { if (!(e.target as HTMLElement).closest(".lb-media,.lb-link,.wk-shot,.wk-grid,.wk-segs")) onClose(); }}>
        <div className={"lb-in " + (onlyGrid ? "is-grid" : !many ? "is-one" : "is-long")} key={it.id}>{body}</div>
      </div>
      {hasGrid && <Fit open={fit.open} pieces={imgs} index={fit.i} onIndex={(k) => setFit({ open: true, i: k })} onClose={() => setFit((f) => ({ ...f, open: false }))} title={label} />}
    </Modal>
  );
}

/* ---------------- page ---------------- */

function Works({ tab, onClose }: { tab: number; onClose: () => void }) {
  const sec = SECTIONS[tab] ?? SECTIONS[0];
  const items = useMemo(() => getWorks(sec.number), [sec.number]);
  const covers = useMemo(() => items.map((x) => x.cover), [items]);
  const ratios = useRatios(covers);
  const cols = useCols();
  const [view, setView] = useState({ open: false, i: 0 });
  const body = useRef<HTMLDivElement>(null);
  const sb = useScrollbar(body, tab);

  // once the grid is on screen, quietly fetch the first image of the first works so they open at once
  useEffect(() => {
    if (!ratios) return;
    const go = () => items.slice(0, 3).forEach((x) => warm(x.pieces[0]));
    const ric = (window as unknown as { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const id = ric ? ric(go, { timeout: 2500 }) : window.setTimeout(go, 1200);
    return () => { if (!ric) clearTimeout(id); };
  }, [ratios, items]);

  // a new tab starts at the top and closes an open work
  useEffect(() => { setView((v) => (v.open ? { ...v, open: false } : v)); body.current?.scrollTo({ top: 0 }); }, [tab]);

  return (
    <>
      <div className="wk-body" ref={body} id="wk-panel" role="region" aria-label={`${sec.title} works`} tabIndex={-1}>
        <div className="wk-in" key={sec.number}>
          {ratios ? (
            <Masonry label={sec.title} cols={cols} ratios={covers.map((c) => Math.min(1.7, Math.max(0.62, ratios.get(c.id) ?? DEFAULT_RATIO)))}
              render={(k) => <Tile piece={covers[k]} ratio={Math.min(1.7, Math.max(0.62, ratios.get(covers[k].id) ?? DEFAULT_RATIO))} eager={k < 8} label={`${items[k].title || `Work ${k + 1}`}, open`} onOpen={() => setView({ open: true, i: k })} onWarm={() => items[k].pieces.slice(0, 2).forEach(warm)} />} />
          ) : (
            <div className="wk-wait" aria-hidden="true">{Array.from({ length: cols * 2 }, (_, k) => <i key={k} style={{ aspectRatio: String([0.8, 1.2, 1, 1.5][k % 4]) }} />)}</div>
          )}
        </div>
      </div>
      <button type="button" className="wk-x" style={{ "--sbw": `${sb}px` } as CSSProperties} onClick={onClose} aria-label="Close works" data-autofocus><CloseIcon /></button>
      <Viewer open={view.open} items={items} index={view.i} onIndex={(k) => setView({ open: true, i: k })} onClose={() => setView((v) => ({ ...v, open: false }))} />
    </>
  );
}

interface Props { open: boolean; tab: number; onTab: (t: number) => void; onClose: () => void }

/**
 * The Works page: a full page under the main top bar (route #works/<domain>, see worksRoute.ts). The top bar stays exactly as it is:
 * its domain buttons switch the tab here, Home returns to the intro. Only the works are shown, no texts.
 */
export default function WorksPage({ open, tab, onTab, onClose }: Props) {
  const [mounted, setMounted] = useState(open);
  const [shownNow, setShown] = useState(false);
  const el = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  const nav = useRef({ tab, onTab });
  nav.current = { tab, onTab };

  useEffect(() => {
    if (open) {
      setMounted(true);
      let b = 0;
      const a = requestAnimationFrame(() => { b = requestAnimationFrame(() => setShown(true)); });
      return () => { cancelAnimationFrame(a); cancelAnimationFrame(b); };
    }
    setShown(false);
    const t = window.setTimeout(() => setMounted(false), 650);
    return () => clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (!open || !mounted) return;
    document.documentElement.classList.add("works-open");
    el.current?.querySelector<HTMLElement>(".wk-body")?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || document.documentElement.classList.contains("modal-open")) return; // a popup on top closes first
      closeRef.current();
    };
    addEventListener("keydown", onKey);
    return () => { removeEventListener("keydown", onKey); document.documentElement.classList.remove("works-open"); };
  }, [open, mounted]);

    // left / right arrow keys switch the domain; up / down and the mouse wheel only scroll the page
  useEffect(() => {
    if (!open || !mounted) return;
    const last = SECTIONS.length - 1;
    let lock = 0;
    const busy = () => document.documentElement.classList.contains("modal-open") || performance.now() < lock;
    const go = (d: number) => {
      const t = nav.current.tab;
      lock = performance.now() + 900;
      nav.current.onTab(d > 0 ? (t >= last ? 0 : t + 1) : t <= 0 ? last : t - 1);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || busy()) return;
      if ((e.target as Element | null)?.closest?.("input,textarea,select,[contenteditable]")) return;
      if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open, mounted]);

  useEffect(() => { if (el.current) el.current.inert = !open; });

  if (!mounted) return null;
  return (
    <div className={"wk" + (shownNow ? " show" : "")} ref={el} aria-label="Works">
      <Works tab={tab} onClose={onClose} />
    </div>
  );
}
