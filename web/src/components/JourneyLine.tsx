import { useEffect, useState } from "react";

export type Stop = { id: string; label: string };

// Fixed rail beside the content. Each label is a section you can jump to,
// and the star glides to whichever section you're reading.
export function JourneyLine({ stops }: { stops: Stop[] }) {
  const [pos, setPos] = useState(0);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const onScroll = () => {
      const probe = window.scrollY + window.innerHeight * 0.45;
      const tops: number[] = [];
      for (const s of stops) {
        const el = document.getElementById(s.id);
        tops.push(el ? el.getBoundingClientRect().top + window.scrollY : Infinity);
      }
      let a = -1;
      for (let i = 0; i < tops.length; i++) {
        if (probe >= tops[i]) a = i;
      }
      // at the very bottom, light up the last stop
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) a = tops.length - 1;
      setActive(a);
      setPos(stops.length > 1 ? Math.max(0, a) / (stops.length - 1) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [stops]);

  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <nav className={`journey ${active >= 0 ? "live" : ""}`} aria-label="Sections" style={{ ["--p" as string]: pos }}>
      <div className="journey-track">
        <div className="journey-fill" />
        <div className="journey-star" aria-hidden>
          <Star />
        </div>
      </div>
      <ol className="journey-stops">
        {stops.map((s, i) => (
          <li key={s.id} className={active === i ? "on" : i < active ? "past" : ""}>
            <button onClick={() => jump(s.id)}>{s.label}</button>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Star({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path fill="currentColor" d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7-6.3-3.9-6.3 3.9 1.7-7L2 9.5l7.1-.6z" />
    </svg>
  );
}
