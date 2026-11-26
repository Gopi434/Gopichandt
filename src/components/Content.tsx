import { PROFILE, SECTIONS, type Tool } from "../data";
import Roll from "./Roll";

const StarIcon = () => (
  <svg className="star" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3l2.4 5.2 5.6.7-4.1 3.9 1.1 5.6L12 15.6 7 18.4l1.1-5.6L4 8.9l5.6-.7z" />
  </svg>
);

/** Chips: one array entry = one chip. Skills are plain strings (star + label); tools are {name, icon} (icon + name). */
const Skills = ({ items }: { items: string[] }) => (
  <ul className="chips" aria-label="Skills">
    {items.map((k) => <li key={k}><StarIcon /><span>{k}</span></li>)}
  </ul>
);
const Tools = ({ items }: { items: Tool[] }) => (
  <ul className="chips" aria-label="Tools">
    {items.map((t) => <li key={t.name}><img src={t.icon} alt="" width={20} height={20} draggable={false} /><span>{t.name}</span></li>)}
  </ul>
);

/**
 * Fine tuning of where a text block sits against the animation on its left, in design units (1 unit = 1/600 of the animation's frame; + moves down).
 * Normally the block is centred in its column. These two animations are not centred in their frame (Motion's is low, Video's is high), so the text follows them.
 * Key = slide number (0 intro, 1 UI/UX, 2 Graphic, 3 Web, 4 Motion, 5 Video, 6 3D, 7 Automation). Not used on phones (text sits below the animation there).
 */
const TEXT_DY: Record<number, number> = { 4: 4, 5: -38 };

/** `onWorks(tab)` opens the Works page on that tab (index into SECTIONS; the intro opens the first one, UI/UX Design). */
export default function Content({ index, onWorks }: { index: number; onWorks: (tab: number) => void }) {
  const cls = (k: number) => "slide" + (k === index ? " on" : "");
  const dy = (k: number) => (TEXT_DY[k] ? ({ "--dy": TEXT_DY[k] } as React.CSSProperties) : undefined);
  const hidden = (k: number) => (k === index ? {} : ({ inert: "" } as object));
  return (
    <div className="slides" aria-live="polite">
      <article className={cls(0)} aria-label="Introduction" {...hidden(0)}>
        <h2 className="hero">{PROFILE.intro.role}</h2>
        <p className="desc intro">{PROFILE.intro.text}</p>
        <button type="button" className="btn roll" onClick={() => onWorks(0)}>
          <Roll>View Works</Roll>
        </button>
      </article>
      {SECTIONS.map((s, i) => (
        <article key={s.number} className={cls(i + 1)} style={dy(i + 1)} aria-label={s.title} {...hidden(i + 1)}>
          <h2 className="sr">{s.title}</h2>
          <p className="desc">{s.description}</p>
          <div className="lists">
            <Skills items={s.keywords} />
            <Tools items={s.tools} />
          </div>
          <button type="button" className="btn roll" onClick={() => onWorks(i)}>
            <Roll>View Works</Roll>
          </button>
        </article>
      ))}
    </div>
  );
}
