import { useEffect, useRef, useState, type ReactNode } from "react";
import { projects, type Project } from "../data";

// Slide deck of projects. Each slide has the story on the left and a window
// on the right that flips between the live site and the real code.
export function Projects() {
  const track = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const holdUntil = useRef(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const i = Math.round(el.scrollLeft / el.clientWidth);
      setIdx(Math.max(0, Math.min(projects.length - 1, i)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-cycle every 8s while the deck is on screen and nobody's touching it.
  useEffect(() => {
    if (paused) return;
    const t = window.setInterval(() => {
      const el = track.current;
      if (!el || Date.now() < holdUntil.current) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const n = (Math.round(el.scrollLeft / el.clientWidth) + 1) % projects.length;
      el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
    }, 8000);
    return () => window.clearInterval(t);
  }, [paused]);

  const touch = () => {
    holdUntil.current = Date.now() + 20000;
  };

  const go = (i: number) => {
    touch();
    const el = track.current;
    if (!el) return;
    const n = (i + projects.length) % projects.length;
    el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div
      className="deck"
      tabIndex={0}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={touch}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(idx + 1);
        if (e.key === "ArrowLeft") go(idx - 1);
      }}
    >
      <div className="deck-track" ref={track}>
        {projects.map((p) => (
          <Slide key={p.name} p={p} />
        ))}
      </div>
      <div className="deck-nav">
        <button className="icon-btn" onClick={() => go(idx - 1)} aria-label="Previous project">
          ←
        </button>
        <div className="deck-dots">
          {projects.map((p, i) => (
            <button
              key={p.name}
              className={i === idx ? "on" : ""}
              onClick={() => go(i)}
              aria-label={`Go to ${p.name}`}
            />
          ))}
        </div>
        <span className="deck-timer" aria-hidden>
          <i key={`${idx}-${paused}`} className={paused ? "paused" : ""} />
        </span>
        <span className="mono deck-count">
          {String(idx + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </span>
        <button className="icon-btn" onClick={() => go(idx + 1)} aria-label="Next project">
          →
        </button>
      </div>
    </div>
  );
}

function Slide({ p }: { p: Project }) {
  const hasCode = Boolean(p.snippet);
  const hasLive = Boolean(p.walkthrough || p.shot);
  const [tab, setTab] = useState<"live" | "code">(hasLive || !hasCode ? "live" : "code");

  return (
    <article className="slide">
      <div className="slide-info">
        <h3>{p.name}</h3>
        {p.stat && <p className="p-stat mono">{p.stat}</p>}
        <p className="slide-line">{p.line}</p>
        <ul className="stack">
          {p.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <div className="slide-links">
          {p.live && (
            <a href={p.live} target="_blank" rel="noreferrer" className="btn solid">
              Live site ↗
            </a>
          )}
          {p.code && (
            <a href={p.code} target="_blank" rel="noreferrer" className="btn">
              GitHub ↗
            </a>
          )}
        </div>
      </div>

      <div className="window">
        <div className="win-bar">
          <span className="lights" aria-hidden>
            <i />
            <i />
            <i />
          </span>
          <div className="win-tabs" role="tablist">
            <button role="tab" aria-selected={tab === "live"} className={tab === "live" ? "on" : ""} onClick={() => setTab("live")}>
              Live
            </button>
            {hasCode && (
              <button role="tab" aria-selected={tab === "code"} className={tab === "code" ? "on" : ""} onClick={() => setTab("code")}>
                Code
              </button>
            )}
          </div>
          <span className="win-url mono">
            {tab === "code" ? p.file : p.live ? p.live.replace(/^https?:\/\//, "") : p.name.toLowerCase()}
          </span>
        </div>
        <div className="win-body">
          {tab === "code" && p.snippet ? (
            <pre className="code">
              <code>{highlight(p.snippet)}</code>
            </pre>
          ) : p.walkthrough ? (
            <video src={p.walkthrough} className="shot" autoPlay muted loop playsInline />
          ) : p.shot ? (
            <img src={p.shot} alt={`${p.name} screenshot`} className="shot" loading="lazy" />
          ) : p.live ? (
            <iframe src={p.live} title={`${p.name} live site`} className="live-frame" loading="lazy" />
          ) : (
            <div className="shot-empty">
              <span className="mono">Live walkthrough coming</span>
              <span>web/public/walkthroughs/{p.name.toLowerCase().replace(/\s+/g, "-")}.mp4</span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

// Tiny highlighter: comments, strings, keywords. Enough to read like an editor.
const KW = new Set([
  "def", "class", "return", "import", "from", "for", "in", "if", "not", "and", "or", "with", "as",
  "None", "self", "const", "await", "async", "let", "new", "true", "false", "function",
]);

function highlight(src: string) {
  const out: ReactNode[] = [];
  const re = /(#[^\n]*|\/\/[^\n]*|"""[\s\S]*?"""|`[^`]*`|"[^"\n]*"|'[^'\n]*'|\b[A-Za-z_]\w*\b)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(src))) {
    if (m.index > last) out.push(src.slice(last, m.index));
    const t = m[0];
    if (t.startsWith("#") || t.startsWith("//")) out.push(<span key={k++} className="tk-c">{t}</span>);
    else if (/^["'`]/.test(t)) out.push(<span key={k++} className="tk-s">{t}</span>);
    else if (KW.has(t)) out.push(<span key={k++} className="tk-k">{t}</span>);
    else out.push(t);
    last = m.index + t.length;
  }
  out.push(src.slice(last));
  return out;
}
