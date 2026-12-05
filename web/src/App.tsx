import { useEffect, useRef, useState } from "react";
import StackLogo from "./components/StackLogo";
import { me, route, now, stack, origins, arrival, experience, photos } from "./data";
import { Chapter } from "./components/Chapter";
import { Reveal } from "./components/Reveal";
import { JourneyLine, Star, type Stop } from "./components/JourneyLine";
import { MusicPlayer } from "./components/MusicPlayer";
import { Backdrop } from "./components/Backdrop";
import { Scene } from "./components/Scene";
import { Photo } from "./components/Photo";
import { Projects } from "./components/Projects";
import { BrainMap } from "./components/BrainMap";

type View = "home" | "origin" | "arrival";

const STOPS: Stop[] = [
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Stack" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

function readView(): View {
  const h = window.location.hash.replace("#", "");
  return h === "origin" || h === "arrival" ? h : "home";
}

export default function App() {
  const [view, setView] = useState<View>(readView);

  useEffect(() => {
    const onHash = () => {
      setView(readView());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const open = (v: View) => {
    window.location.hash = v === "home" ? "" : v;
  };

  return (
    <>
      <Backdrop view={view} />
      <div className="flagbar top" aria-hidden>
        <span className="g" />
        <span className="r" />
        <span className="y" />
      </div>
      {view === "home" && <JourneyLine stops={STOPS} />}
      <MusicPlayer />
      <main>
        {view === "home" && <Home open={open} />}
        {view === "origin" && <OriginPage open={open} />}
        {view === "arrival" && <ArrivalPage open={open} />}
        <Footer />
      </main>
    </>
  );
}

/* ================= HOME ================= */

function Home({ open }: { open: (v: View) => void }) {
  return (
    <>
      <Hero />

      <Chapter id="experience" title="Experience" kicker="Where I've been building" accent="yellow">
        <Experience />
        <Reveal>
          <div className="backstory">
            <div>
              <span className="mono label">The backstory</span>
              <p>
                Cameroon to Maryland to San Francisco. If you want to know where I come from and how I
                got here, start here.
              </p>
            </div>
            <div className="backstory-links">
              <button className="story-card" onClick={() => open("origin")}>
                <span className="sc-scene"><Scene part="cm" /></span>
                <span className="sc-text">
                  <span className="sc-title">Origin</span>
                  <span className="sc-sub">Cameroon · 2007 to 2011 →</span>
                </span>
              </button>
              <button className="story-card" onClick={() => open("arrival")}>
                <span className="sc-scene"><Scene part="md" /></span>
                <span className="sc-text">
                  <span className="sc-title">Arrival</span>
                  <span className="sc-sub">Maryland · UMBC →</span>
                </span>
              </button>
            </div>
          </div>
        </Reveal>
      </Chapter>

      <Chapter id="stack" title="My Stack" kicker="What I build with" accent="green">
        <div className="pipe">
          {stack.map((g, i) => (
            <Reveal key={g.group} delay={i * 120}>
              <div className={`stage s${i}`}>
                <span className="stage-dot" aria-hidden />
                <span className="stage-verb mono">{g.verb}</span>
                <h3 className="stage-name">{g.group}</h3>
                <div className="stage-logos">
                  {g.items.map((it) => (
                    <StackLogo key={it} name={it} />
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Chapter>

      <Chapter id="projects" title="Projects" kicker="Things I've shipped" accent="red">
        <Projects />
      </Chapter>

      <Chapter id="about" title="Beyond the Résumé" kicker="Tap around" accent="green">
        <BrainMap open={(p) => open(p)} />
      </Chapter>

      <Chapter id="contact" title="Let's Talk" kicker="San Francisco · Summer 2027" accent="yellow">
        <Reveal className="scene-band">
          <Scene part="sf" />
          <span className="scene-tag mono">Next stop</span>
        </Reveal>
        <Reveal>
          <p className="lede big">
            If you're building something interesting, I want to hear about it.
          </p>
          <a className="cta" href={`mailto:${me.email}`}>
            {me.email} <span aria-hidden>→</span>
          </a>
          <ul className="links">
            {me.links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noreferrer">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Chapter>
    </>
  );
}

function Hero() {
  return (
    <header className="hero">
      <div className="hero-name-row">
        <h1 className="hero-name">
          {me.name}
          <span className="hero-star" aria-hidden>
            <Star size={44} />
          </span>
        </h1>
        <div className="popout open">
          <Photo src={photos.headshot} label="Prince" tilt={4} tape="yellow" className="hero-photo" />
        </div>
      </div>
      <p className="hero-role">{me.role}</p>
      <p className="hero-tag">{me.tagline}</p>

      <ol className="route">
        {route.map((r, idx) => (
          <li key={r.code} className={r.code === "SF" ? "has-inc" : ""} style={{ animationDelay: `${400 + idx * 250}ms` }}>
            <span className="code">{r.code}</span>
            <span className="place">{r.place}</span>
            {r.code === "SF" ? (
              <span className="inc-pill">
                <i aria-hidden />
                Incoming · {now[0].title}
              </span>
            ) : (
              <span className="note mono">{r.note}</span>
            )}
            {r.code === "SF" && <span className="note mono">{now[0].note}</span>}
          </li>
        ))}
      </ol>

      <div className="bleed hero-scene">
        <Scene part="all" />
      </div>
    </header>
  );
}

function Experience() {
  const [open, setOpen] = useState<number>(1);
  const wrap = useRef<HTMLDivElement>(null);
  const [rail, setRail] = useState({ prog: 0, total: 1, passed: 0 });

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const el = wrap.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const probe = window.innerHeight * 0.55;
      const prog = Math.max(0, Math.min(r.height, probe - r.top));
      let passed = 0;
      el.querySelectorAll<HTMLElement>(".job").forEach((j) => {
        if (j.getBoundingClientRect().top + 38 < probe) passed++;
      });
      setRail((o) => (Math.abs(o.prog - prog) < 0.5 && o.total === r.height && o.passed === passed ? o : { prog, total: r.height, passed }));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(measure); };
    measure();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    const ro = new ResizeObserver(on);
    if (wrap.current) ro.observe(wrap.current);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); ro.disconnect(); if (raf) cancelAnimationFrame(raf); };
  }, []);

  return (
    <div className="exp" ref={wrap}>
      <div className="exp-rail" aria-hidden>
        <div className="exp-rail-fill" style={{ height: rail.prog }}>
          <div className="exp-rail-grad" style={{ height: rail.total }} />
        </div>
        <span className="exp-rail-star" style={{ transform: `translate(-50%, ${rail.prog}px)` }}>
          <Star size={20} />
        </span>
      </div>
      {experience.map((j, idx) => {
        const isOpen = open === idx;
        const expandable = j.points.length > 0;
        return (
          <Reveal key={j.company} delay={idx * 60}>
            <div className={`job accent-${j.accent} ${isOpen ? "open" : ""} ${idx < rail.passed ? "lit" : ""}`}>
              <button
                className="job-head"
                onClick={() => expandable && setOpen(isOpen ? -1 : idx)}
                aria-expanded={isOpen}
                disabled={!expandable}
              >
                <span className="job-dot" aria-hidden />
                <span className="job-co">{j.company}</span>
                <span className="job-role">{j.role}</span>
                <span className="job-when mono">{j.when}</span>
                {expandable && <span className="job-plus" aria-hidden>{isOpen ? "−" : "+"}</span>}
              </button>
              <p className="job-sum">{j.summary}</p>
              {expandable && (
                <div className="job-body">
                  <div>
                    <ul className="job-points">
                      {j.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                    <ul className="stack">
                      {j.stack.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

/* ================= STORY PAGES ================= */

function PageHead({ title, kicker, open }: { title: string; kicker: string; open: (v: View) => void }) {
  return (
    <div className="page-head">
      <button className="back mono" onClick={() => open("home")}>
        ← Back home
      </button>
      <h1 className="page-title">{title}</h1>
      <p className="tc-kicker">{kicker}</p>
    </div>
  );
}

function OriginPage({ open }: { open: (v: View) => void }) {
  return (
    <article className="page">
      <PageHead title="Origin" kicker="Cameroon" open={open} />
      <div className="scene-band">
        <Scene part="cm" />
        <span className="scene-tag mono">Mount Cameroon · sunrise</span>
      </div>
      <div className="two-col">
        <div>
          {origins.body.map((p) => (
            <p className="lede" key={p}>
              {p}
            </p>
          ))}
        </div>
        <ol className="years">
          {origins.timeline.map((t) => (
            <li key={t.year}>
              <span className="yr">{t.year}</span>
              <span className="yplace">{t.place}</span>
              <span className="ynote mono">{t.note}</span>
            </li>
          ))}
        </ol>
      </div>
      <button className="next-page" onClick={() => open("arrival")}>
        <span className="mono">Next</span>
        <span className="np-title">Arrival →</span>
      </button>
    </article>
  );
}

function ArrivalPage({ open }: { open: (v: View) => void }) {
  return (
    <article className="page">
      <PageHead title="Arrival" kicker="Maryland · UMBC" open={open} />
      <div className="scene-band">
        <Scene part="md" />
        <span className="scene-tag mono">Maryland · home base</span>
      </div>
      <div className="two-col">
        <div>
          {arrival.body.map((p) => (
            <p className="lede" key={p}>
              {p}
            </p>
          ))}
          <ul className="badges">
            {arrival.badges.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
        <Photo src={photos.campus} label="You at UMBC" caption="UMBC" hint="Add photo" tilt={-2.5} tape="red" className="photo-lg" />
      </div>
      <div className="page-nav">
        <button className="next-page" onClick={() => open("origin")}>
          <span className="mono">Previous</span>
          <span className="np-title">← Origin</span>
        </button>
        <button className="next-page" onClick={() => open("home")}>
          <span className="mono">Back to</span>
          <span className="np-title">Experience & projects →</span>
        </button>
      </div>
    </article>
  );
}

function Footer() {
  return (
    <footer>
      <div className="flagbar" aria-hidden>
        <span className="g" />
        <span className="r">
          <Star size={10} />
        </span>
        <span className="y" />
      </div>
      <p className="mono">Built with pride · CM → MD → SF · {new Date().getFullYear()}</p>
    </footer>
  );
}
