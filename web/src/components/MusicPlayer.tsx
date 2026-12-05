import { useEffect, useRef, useState } from "react";
import { me, tracks } from "../data";

// Floating player that stays with you the whole scroll.
// It plays 30-second previews straight from Apple Music's public search API,
// so it makes real sound with no sign-in. If me.appleMusicEmbed is set, the
// panel shows that full Apple Music embed instead.
type Status = "idle" | "loading" | "playing" | "paused" | "missing";

export function MusicPlayer() {
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const audio = useRef<HTMLAudioElement | null>(null);
  const cache = useRef<Record<string, string | null>>({});
  const t = tracks[i];

  const preview = async (idx: number): Promise<string | null> => {
    const tr = tracks[idx];
    const key = `${tr.title} ${tr.artist}`;
    if (key in cache.current) return cache.current[key];
    try {
      const r = await fetch(
        `https://itunes.apple.com/search?term=${encodeURIComponent(key)}&media=music&entity=song&limit=5`
      );
      const j = await r.json();
      const hit =
        (j.results || []).find((x: { artistName: string; previewUrl?: string }) =>
          x.previewUrl && x.artistName.toLowerCase().includes(tr.artist.toLowerCase().split(" ")[0])
        ) || (j.results || []).find((x: { previewUrl?: string }) => x.previewUrl);
      cache.current[key] = hit ? hit.previewUrl : null;
    } catch {
      cache.current[key] = null;
    }
    return cache.current[key];
  };

  // Plays track idx, or the next one that has a preview. Gives up after one lap.
  const play = async (idx: number, tries = 0): Promise<boolean> => {
    setI(idx);
    setStatus("loading");
    const url = await preview(idx);
    if (!url || !audio.current) {
      if (tries + 1 < tracks.length) return play((idx + 1) % tracks.length, tries + 1);
      setI(0);
      setStatus("missing");
      return false;
    }
    audio.current.src = url;
    try {
      await audio.current.play();
      setStatus("playing");
      return true;
    } catch {
      setStatus("paused");
      return false;
    }
  };

  const toggle = () => {
    const a = audio.current;
    if (status === "playing" && a) {
      userPaused.current = true;
      a.pause();
      setStatus("paused");
    } else if (status === "paused" && a && a.src) {
      userPaused.current = false;
      a.play().then(() => setStatus("playing")).catch(() => {});
    } else {
      play(i);
    }
  };

  const next = () => play((i + 1) % tracks.length);

  // Start the music as soon as the site opens. Browsers block sound until the visitor
  // interacts, so if the first try is refused we start on their first tap, click or key.
  const userPaused = useRef(false);
  useEffect(() => {
    let cancelled = false;
    const events = ["pointerdown", "keydown", "touchend"] as const;
    const onGesture = (e: Event) => {
      const a = audio.current;
      if (!a || userPaused.current) return;
      if ((e.target as HTMLElement | null)?.closest?.(".player")) return;
      if (a.src) a.play().then(() => setStatus("playing")).catch(() => {});
      else play(0);
      cleanup();
    };
    const cleanup = () => events.forEach((ev) => window.removeEventListener(ev, onGesture));
    play(0).then((ok) => {
      if (!ok && !cancelled) events.forEach((ev) => window.addEventListener(ev, onGesture));
    });
    return () => {
      cancelled = true;
      cleanup();
      audio.current?.pause();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const playing = status === "playing";

  return (
    <div className={`player ${open ? "open" : ""}`}>
      <audio ref={audio} onEnded={next} preload="none" />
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
                <li key={tr.title + tr.artist} className={idx === i ? "on" : ""}>
                  <button onClick={() => play(idx)}>
                    <span className="mono n">{idx === i && playing ? "♪" : String(idx + 1).padStart(2, "0")}</span>
                    <span className="tt">{tr.title}</span>
                    <span className="ta">{tr.artist}</span>
                  </button>
                  <a
                    className="am"
                    href={`https://music.apple.com/us/search?term=${encodeURIComponent(tr.title + " " + tr.artist)}`}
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
          {status === "missing" && !me.appleMusicEmbed && (
            <p className="player-note mono">Previews are not loading right now. Tap ↗ to open a song in Apple Music.</p>
          )}
          {me.appleMusicPlaylist && (
            <a className="player-open mono" href={me.appleMusicPlaylist} target="_blank" rel="noreferrer">
              Open my playlist in Apple Music ↗
            </a>
          )}
        </div>
      )}
      <div className="player-bar">
        <button className="player-play" onClick={toggle} aria-label={playing ? "Pause" : "Play"}>
          {status === "loading" ? "…" : playing ? "❚❚" : "▶"}
        </button>
        <button className="player-pill" onClick={() => setOpen(!open)} aria-expanded={open}>
          <span className={`bars ${playing ? "live" : ""}`} aria-hidden>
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
        <button className="icon-btn skip" onClick={next} aria-label="Next track">
          ⏭
        </button>
      </div>
    </div>
  );
}
