import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { CONTACTS, PROFILE, SECTIONS, TICKER, TICKER_MS } from "./data";
import Stage from "./components/Stage";
import Content from "./components/Content";
import Reveal from "./components/Reveal";
import ContactModal from "./components/ContactModal";
import VideoModal from "./components/VideoModal";
import WorksPage from "./components/WorksPage";
import Tab from "./components/Tab";
import Roll from "./components/Roll";
import { useStageScroll } from "./useStageScroll";
import { useWorksRoute } from "./worksRoute";

/** "6 | Years" -> number slides up and out, text slides down and out, then the next pair arrives. Every TICKER_MS. */
function Ticker() {
  const [i, setI] = useState(0);
  const [ph, setPh] = useState<"in" | "out">("in");
  useEffect(() => {
    let t2 = 0;
    const t1 = window.setInterval(() => {
      setPh("out");
      t2 = window.setTimeout(() => { setI((v) => (v + 1) % TICKER.length); setPh("in"); }, 320);
    }, TICKER_MS);
    return () => { clearInterval(t1); clearTimeout(t2); };
  }, []);
  const [num, word] = TICKER[i];
  return (
    <span className={"ticker " + ph} aria-live="off">
      <span className="tk-n">{num}</span>
      <span className="tk-w">{word}</span>
    </span>
  );
}

/** How much bigger the hero (animation + text block) is than its base size, when the screen is wide / tall enough. */
const HERO_SCALE = 0.9;

export default function App() {
  const total = SECTIONS.length + 1; // intro + 7 disciplines
  const { index, go } = useStageScroll(total);
  const [full, setFull] = useState(false); // cursor reveal fully open
  const [contactOpen, setContactOpen] = useState(false); // Contact popup
  const [videoOpen, setVideoOpen] = useState(false); // intro video popup (the photo in the hero)
  const works = useWorksRoute(); // Works page (#works/<domain>): every "View Works" button opens it on its own tab
  const lastTab = useRef(0); // keeps the tab on screen while the page fades out
  if (works.tab !== null) lastTab.current = works.tab;
  const modal = contactOpen || works.tab !== null; // the page behind is on hold while an overlay is open

  // arrows switch sections (right/down = next, left/up = previous). Order: intro, 1..7, intro, ...
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || full || modal) return;
      if ((e.target as Element | null)?.closest?.("input,textarea,select,[contenteditable]")) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); go(index >= total - 1 ? 0 : index + 1, true); }
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); go(index === 0 ? total - 1 : index - 1, true); }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  });
  // scrolling / swiping past the last section wraps to the intro (and past the intro wraps back to the last section)
  useEffect(() => {
    let lock = 0, y0 = 0;
    const edge = (dir: number) => {
      if (performance.now() < lock || full || modal) return;
      const max = document.documentElement.scrollHeight - innerHeight;
      if (dir > 0 && index === total - 1 && scrollY >= max - 3) { lock = performance.now() + 1200; go(0, true); }
      else if (dir < 0 && index === 0 && scrollY <= 3) { lock = performance.now() + 1200; go(total - 1, true); }
    };
    const onWheel = (e: WheelEvent) => { if (Math.abs(e.deltaY) > 4) edge(Math.sign(e.deltaY)); };
    const onStart = (e: TouchEvent) => { y0 = e.touches[0].clientY; };
    const onEnd = (e: TouchEvent) => { const d = y0 - e.changedTouches[0].clientY; if (Math.abs(d) > 40) edge(Math.sign(d)); };
    addEventListener("wheel", onWheel, { passive: true });
    addEventListener("touchstart", onStart, { passive: true });
    addEventListener("touchend", onEnd, { passive: true });
    return () => { removeEventListener("wheel", onWheel); removeEventListener("touchstart", onStart); removeEventListener("touchend", onEnd); };
  });
  // first-load hint: the four arrow keys press one after another, then disappear
  const [hint, setHint] = useState(true);
  useEffect(() => { const t = setTimeout(() => setHint(false), 6400); return () => clearTimeout(t); }, []);
  // mobile menu (hamburger): closes on Esc, on a wider screen, and after a choice
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    const mq = matchMedia("(min-width: 901px)");
    const onMq = () => { if (mq.matches) setMenu(false); };
    addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => { removeEventListener("keydown", onKey); mq.removeEventListener("change", onMq); };
  }, [menu]);

  const worksOpen = works.tab !== null;
  const goHome = () => { setMenu(false); if (worksOpen) works.close(); go(0, true); };
  const goTab = (i: number) => { setMenu(false); if (worksOpen) works.select(i); else go(i + 1, true); };
  const openContact = () => { setMenu(false); setContactOpen(true); };
  const homeOn = !worksOpen && index === 0;
  const tabOn = (i: number) => (worksOpen ? works.tab === i : index === i + 1);

  // phones: the tab strip scrolls sideways, keep the active tab in view
  const tabsRef = useRef<HTMLDivElement>(null);
  const activeKey = worksOpen ? `w${works.tab}` : `m${index}`;
  useEffect(() => {
    const strip = tabsRef.current, tab = strip?.querySelector<HTMLElement>(".tb.on");
    if (!strip || !tab || strip.scrollWidth <= strip.clientWidth) return;
    const id = window.setTimeout(() => strip.scrollTo({ left: Math.max(0, tab.offsetLeft - 16 - (strip.clientWidth - 32 - tab.offsetWidth - 110) / 2), behavior: "smooth" }), 80);
    return () => clearTimeout(id);
  }, [activeKey]);

  // the hero (animation + text) is shown 1.1x bigger where the screen has room for it, and as big as fits otherwise
  const deck = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = deck.current;
    if (!el) return;
    const fit = () => {
      if (innerWidth <= 1024) { el.style.setProperty("--hs", "1"); return; }
      el.style.setProperty("--hs", "1");
      const nav = document.querySelector<HTMLElement>(".topbar")?.offsetHeight ?? 68;
      const k = Math.min(HERO_SCALE, (innerWidth - 48) / el.offsetWidth, (innerHeight - nav - 36) / el.offsetHeight);
      el.style.setProperty("--hs", Math.max(1, k).toFixed(4));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(document.documentElement);
    addEventListener("resize", fit);
    return () => { ro.disconnect(); removeEventListener("resize", fit); };
  }, []);

  return (
    <>
      <a className="skip" href="#content">Skip to content</a>
      {/* .fg = everything the cursor reveal splits into two halves (see Reveal.tsx) */}
      <div className="fg">
      {/* Top bar (also on the Works page), transparent. Left: logo + rotating phrases. Centre: Home + the 7 disciplines as icon tabs (the active one shows its label). Right: Contact. Phones: logo, phrases and a menu button. */}
      <nav className={"topbar" + (menu ? " open" : "")} aria-label="Primary">
        <div className="brand">
          <a className="logo" href="#top" onClick={(e) => { e.preventDefault(); goHome(); }} aria-label={`${PROFILE.name}, back to start`}>
            <img src={PROFILE.logo} alt={PROFILE.name} height={32} />
          </a>
          <i className="sep" aria-hidden="true" />
          <Ticker />
        </div>
        <div className="tabs" role="group" aria-label="Sections" ref={tabsRef}>
          <Tab icon="home" name="Home" on={homeOn} aria-current={homeOn ? "true" : undefined} onClick={goHome} />
          {SECTIONS.map((sec, i) => (
            <Tab key={sec.number} icon={sec.number} label={sec.title} on={tabOn(i)} aria-current={tabOn(i) ? "true" : undefined} onClick={() => goTab(i)} />
          ))}
        </div>
        <div className="nr">
          <button type="button" className="cta roll" onClick={openContact} aria-haspopup="dialog">
            <Roll>Contact</Roll>
          </button>
          <button type="button" className="burger" onClick={() => setMenu((v) => !v)} aria-expanded={menu} aria-controls="mobile-menu" aria-label={menu ? "Close menu" : "Open contact details"}>
            <span className="bars" aria-hidden="true"><i /><i /><i /></span>
          </button>
        </div>
        {/* phones: the menu holds the direct contact details (no separate Contact button) */}
        <div className="menu" id="mobile-menu" {...(!menu ? ({ inert: "" } as object) : {})}>
          <div className="menu-in">
            {CONTACTS.map((c) => (
              <a key={c.id} className="mc" href={c.href} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} onClick={() => setMenu(false)}>
                <span className="mc-i"><img src={c.icon} alt="" width={22} height={22} /></span>
                <span className="mc-t"><span className="mc-l">{c.label}</span><span className="mc-v">{c.value}</span></span>
              </a>
            ))}
          </div>
        </div>
      </nav>

      <main id="content">
        {/* Scroll runway: each 100vh block is one stage; snap points make one scroll step = one discipline. */}
        <div className="track" aria-hidden="true">
          {Array.from({ length: total }, (_, i) => <div className="snap" key={i} />)}
        </div>

        <section className="stage" aria-label="Portfolio" {...(worksOpen ? ({ inert: "" } as object) : {})}>
          <div className="deck" ref={deck}>
            <Stage index={index} onPlay={() => setVideoOpen(true)} playing={videoOpen} />
            <div className="right">
              <Content index={index} onWorks={works.open} />
            </div>
          </div>
        </section>
      </main>

      {hint && index === 0 && (
        <div className="kh" aria-hidden="true">
          <kbd className="u" style={{ "--n": 0 } as React.CSSProperties}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg></kbd>
          <kbd className="d" style={{ "--n": 1 } as React.CSSProperties}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg></kbd>
          <kbd className="l" style={{ "--n": 3 } as React.CSSProperties}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 5l-7 7 7 7" /></svg></kbd>
          <kbd className="rr" style={{ "--n": 2 } as React.CSSProperties}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg></kbd>
        </div>
      )}
      {/* the Works page sits between the stage and the top bar, so the top bar stays exactly the same */}
      <WorksPage open={worksOpen} tab={works.tab ?? lastTab.current} onTab={works.select} onClose={works.close} />
      </div>

      <Reveal onFull={setFull} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
    </>
  );
}
