import { useCallback, useEffect, useRef, useState } from "react";
import { SECTIONS } from "./data";

/**
 * The Works page lives at  #works/<domain>  (for example  #works/graphic-design ).
 * So the browser Back button closes it, a link can open it directly, and every "View Works" button just sets the hash.
 * The slug is made from the section title in data.ts.
 */
const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const SLUGS = SECTIONS.map((s) => slug(s.title));
const read = (): number | null => {
  const m = /^#\/?works(?:\/([\w-]+))?/.exec(location.hash);
  if (!m) return null;
  const i = SLUGS.indexOf(m[1] ?? "");
  return i < 0 ? 0 : i; // unknown / missing domain -> the first tab
};

/** `tab` = index into SECTIONS while the Works page is open, otherwise null. */
export function useWorksRoute() {
  const [tab, setTab] = useState<number | null>(read);
  const pushed = useRef(false); // true when WE added the history entry (so closing can simply go back)

  useEffect(() => {
    const f = () => setTab(read());
    addEventListener("hashchange", f);
    return () => removeEventListener("hashchange", f);
  }, []);

  const open = useCallback((i: number) => { pushed.current = true; location.hash = `works/${SLUGS[i]}`; }, []);
  const select = useCallback((i: number) => { history.replaceState(null, "", `#works/${SLUGS[i]}`); setTab(i); }, []);
  const close = useCallback(() => {
    if (pushed.current) { pushed.current = false; history.back(); }
    else { history.replaceState(null, "", location.pathname + location.search); setTab(null); }
  }, []);
  return { tab, open, select, close };
}
