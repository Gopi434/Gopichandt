import { useEffect, useRef, useState } from "react";
import Modal from "./Modal";
import { CONTACTS, type Contact } from "../data";

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" /></svg>
);
const ArrowIcon = () => (
  <svg className="cc-go" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
);
const CopyIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="8.5" y="8.5" width="11" height="11" rx="2.2" /><path d="M15.5 8.5V6.7a2.2 2.2 0 0 0-2.2-2.2H6.7a2.2 2.2 0 0 0-2.2 2.2v6.6a2.2 2.2 0 0 0 2.2 2.2h1.8" /></svg>
);
const CheckIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
);

/** Copies `text` to the clipboard (with a fallback for old browsers) and reports success for 1.4s. */
function useCopy(text: string) {
  const [done, setDone] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = () => {
    const ok = () => { setDone(true); clearTimeout(timer.current); timer.current = window.setTimeout(() => setDone(false), 1400); };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(ok, () => {});
    else {
      const t = document.createElement("textarea");
      t.value = text; document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); ok(); } catch { /* ignore */ }
      t.remove();
    }
  };
  return [done, copy] as const;
}

function Card({ c }: { c: Contact }) {
  const [done, copy] = useCopy(c.copy ?? "");
  const ext = c.external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <li className="cc">
      <a className="cc-link" href={c.href} {...ext} aria-label={`${c.label}: ${c.value}${c.external ? " (opens in a new tab)" : ""}`}>
        <span className="cc-ic"><img src={c.icon} alt="" width={22} height={22} draggable={false} /></span>
        <span className="cc-tx">
          <span className="cc-l">{c.label}</span>
          <span className="cc-v">{c.value}</span>
        </span>
        {!c.copy && <ArrowIcon />}
      </a>
      {c.copy && (
        <button type="button" className={"cc-copy" + (done ? " done" : "")} onClick={copy} aria-label={done ? "Copied" : `Copy ${c.label.toLowerCase()}`}>
          {done ? <CheckIcon /> : <CopyIcon />}
          <span className="cc-tip" role="status">{done ? "Copied" : ""}</span>
        </button>
      )}
    </li>
  );
}

export default function ContactModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose} label="Contact" className="contact-modal">
      <div className="cm">
        <button type="button" className="wk-x cm-x" onClick={onClose} aria-label="Close contact" data-autofocus><CloseIcon /></button>
        <h2 className="cm-title">Let’s work together</h2>
        <ul className="cm-grid">
          {CONTACTS.map((c) => <Card key={c.id} c={c} />)}
        </ul>
      </div>
    </Modal>
  );
}
