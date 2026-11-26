import type { ButtonHTMLAttributes, CSSProperties } from "react";
import { DOCK_ICONS, DOCK_SCALE } from "./DockIcons";

interface Props extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** key into DOCK_ICONS: "home" or a section number ("01" ...) */
  icon: string;
  /** shown next to the icon only while the tab is active. Leave out for an icon-only tab (Home). */
  label?: string;
  on: boolean;
  /** accessible name for an icon-only tab */
  name?: string;
}

/**
 * One tab of the top bar and of the Works page: icon only; the active tab also shows its label.
 * Hovering plays the icon's draw-on animation (the `tp` shapes, see DockIcons.tsx / styles.css).
 */
export default function Tab({ icon, label, on, name, className = "", ...rest }: Props) {
  return (
    <button type="button" className={"tb" + (on ? " on" : "") + (className ? " " + className : "")} title={label ?? name} aria-label={label ? undefined : name} {...rest}>
      <span className="dk-ic" style={{ "--s": DOCK_SCALE[icon] ?? 1 } as CSSProperties}>
        <svg viewBox="0 0 24 24" aria-hidden="true">{DOCK_ICONS[icon]}</svg>
      </span>
      {label && <span className="tb-l"><span><i>{label}</i></span></span>}
    </button>
  );
}
