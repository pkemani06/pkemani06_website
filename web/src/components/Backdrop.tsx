import { useEffect } from "react";

// Soft sage backdrop with two slow-drifting color fields that shift
// tone depending on which section (or story page) you're in.
const SECTIONS: Record<string, [string, string]> = {
  experience: ["#ecd796", "#b5c9ad"],
  stack: ["#b5c9ad", "#c4d1d8"],
  projects: ["#e0b5a6", "#c4d1d8"],
  about: ["#a9c7a5", "#ecd796"],
  contact: ["#f0cfa4", "#e0b5a6"],
};
const PAGES: Record<string, [string, string]> = {
  home: ["#b5c9ad", "#ead9b0"],
  origin: ["#a9c7a5", "#f0cfa4"],
  arrival: ["#e0b5a6", "#bccbd3"],
};

export function Backdrop({ view }: { view: string }) {
  useEffect(() => {
    const root = document.documentElement;
    let last = "";
    const set = (c: [string, string], key: string) => {
      if (key === last) return;
      last = key;
      root.style.setProperty("--glow-a", c[0]);
      root.style.setProperty("--glow-b", c[1]);
    };
    const onScroll = () => {
      if (view !== "home") return set(PAGES[view] ?? PAGES.home, view);
      let key = "home";
      for (const id of Object.keys(SECTIONS)) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.6) key = id;
      }
      set(key === "home" ? PAGES.home : SECTIONS[key], key);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [view]);

  return (
    <div className="backdrop" aria-hidden>
      <div className="glow a" />
      <div className="glow b" />
    </div>
  );
}
