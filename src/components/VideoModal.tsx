import Modal from "./Modal";
import { PROFILE } from "../data";
import { VIDEO_FILE, fromEmbed, withAutoplay } from "../works/normalize";

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
);

/** The intro video as a mid-sized popup (PROFILE.introVideo in src/data.ts). Closing it removes the player, so the sound stops. */
export default function VideoModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const raw = PROFILE.introVideo.trim();
  const file = raw && VIDEO_FILE.test(raw) ? raw : null;
  const e = raw && !file ? fromEmbed(raw) : null;
  return (
    <Modal open={open} onClose={onClose} label="Intro video" className="video-modal">
      <div className="vm">
        <button type="button" className="vm-x" onClick={onClose} aria-label="Close video" data-autofocus><CloseIcon /></button>
        <div className="vm-frame" style={{ aspectRatio: String(e?.ratio ?? 16 / 9) }}>
          {file ? <video src={file} controls autoPlay playsInline /> : e ? (
            <iframe src={withAutoplay(e.src)} title="Intro video" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
          ) : <p>Add your intro video link in <b>src/data.ts</b> (<code>PROFILE.introVideo</code>).</p>}
        </div>
      </div>
    </Modal>
  );
}
