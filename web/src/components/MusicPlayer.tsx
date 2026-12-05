import { useState } from "react";
import { me, tracks } from "../data";

// Floating player that stays with you the whole scroll.
// If you set me.appleMusicEmbed in data.ts, the panel shows your real
// Apple Music playlist (plays previews, or full songs if the visitor is signed in).
export function MusicPlayer() {
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const t = tracks[i];

  const next = () => {
    if (i + 1 < tracks.length) setI(i + 1);
    else setI(0);
  };

  return (
    <div className={`player ${open ? "open" : ""}`}>
      {open && (
        <div className="player-panel">
          <div className="player-head">
            <span className="mono">On rotation</span>
            <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Close player">
              ×
            </button>
          </div>
          {me.appleMusicEmbed ? (
            <iframe
              title="Apple Music playlist"
              allow="autoplay *; encrypted-media *; clipboard-write"
              sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation-by-user-activation"
              src={me.appleMusicEmbed}
              className="player-embed"
            />
          ) : (
            <ol className="tracklist">
              {tracks.map((tr, idx) => (
                <li key={tr.title} className={idx === i ? "on" : ""}>
                  <button onClick={() => setI(idx)}>
                    <span className="mono n">{String(idx + 1).padStart(2, "0")}</span>
                    <span className="tt">{tr.title}</span>
                    <span className="ta">{tr.artist}</span>
                  </button>
                  <a
                    className="am"
                    href={`https://music.apple.com/us/search?term=${encodeURIComponent(
                      tr.title + " " + tr.artist
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${tr.title} in Apple Music`}
                  >
                    ↗
                  </a>
                </li>
              ))}
            </ol>
          )}
          {me.appleMusicPlaylist && (
            <a className="player-open mono" href={me.appleMusicPlaylist} target="_blank" rel="noreferrer">
              Open my playlist in Apple Music ↗
            </a>
          )}
        </div>
      )}
      <button className="player-pill" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span className="bars" aria-hidden>
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className="np">
          <span className="tt">{t.title}</span>
          <span className="ta">{t.artist}</span>
        </span>
      </button>
      {!open && (
        <button className="icon-btn skip" onClick={next} aria-label="Next track">
          ⏭
        </button>
      )}
    </div>
  );
}
