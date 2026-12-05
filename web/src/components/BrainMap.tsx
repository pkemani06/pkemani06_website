import { useRef, useState } from "react";
import { brain, teaching, photos, type BrainNode } from "../data";
import { Scene } from "./Scene";
import { Photo } from "./Photo";

// Node positions around the center, in % of the map box.
const SPOTS: [number, number][] = [
  [18, 20], [50, 9], [82, 20], [90, 54], [78, 86], [50, 93], [22, 86], [10, 54],
];

export function BrainMap({ open }: { open: (page: "origin" | "arrival") => void }) {
  const [sel, setSel] = useState<string>("origin");
  const node = brain.find((b) => b.id === sel) ?? brain[0];
  const detail = useRef<HTMLDivElement>(null);
  const pick = (id: string) => {
    setSel(id);
    // on phones the detail card sits below the map, so bring it into view
    if (window.innerWidth <= 900) {
      window.setTimeout(() => detail.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 50);
    }
  };

  return (
    <div className="brain">
      <div className="brain-map">
        <svg className="brain-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          {brain.map((b, i) => {
            const [x, y] = SPOTS[i % SPOTS.length];
            return (
              <line
                key={b.id}
                x1={50} y1={52} x2={x} y2={y}
                className={b.id === sel ? "on" : ""}
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>
        <div className="brain-center">
          <div className="bc-photo">
            {photos.headshot ? <img src={photos.headshot} alt="Prince" /> : null}
          </div>
          <span>Prince</span>
        </div>
        {brain.map((b, i) => {
          const [x, y] = SPOTS[i % SPOTS.length];
          return (
            <button
              key={b.id}
              className={`bnode ${b.id === sel ? "on" : ""}`}
              style={{ left: `${x}%`, top: `${y}%` }}
              onClick={() => pick(b.id)}
              aria-pressed={b.id === sel}
            >
              <Thumb b={b} />
              <span className="bn-title">{b.title}</span>
              <span className="bn-sub">{b.sub}</span>
            </button>
          );
        })}
      </div>

      <div className="brain-detail" key={node.id} ref={detail}>
        <span className="mono label">{node.title}</span>
        <h3>{node.sub}</h3>
        {node.id === "teaching" ? (
          <>
            <p>{teaching.quote}</p>
            <ul className="teach-list">
              {teaching.roles.map((t) => (
                <li key={t.role}>
                  <span className="t-role">{t.role}</span>
                  <span className="t-where">
                    {t.where}
                    {t.when ? ` · ${t.when}` : ""}
                  </span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p>{node.body}</p>
        )}
        {node.photos && (
          <div className="detail-photos">
            {node.photos.map((p, i) => (
              <Photo key={p.caption} src={p.src} label={p.caption} caption={p.caption} hint="Add photo" tilt={[-2, 1.5, -1][i % 3]} tape={(["green", "red", "yellow"] as const)[i % 3]} />
            ))}
          </div>
        )}
        {!node.photos && !node.scene && node.id !== "teaching" && (
          <div className="detail-photos one">
            <Photo src={node.src ?? ""} label={node.sub} caption={node.sub} hint="Add photo" tilt={-1.5} tape="yellow" />
          </div>
        )}
        {node.page && (
          <button className="btn solid" onClick={() => open(node.page!)}>
            Read the full story →
          </button>
        )}
      </div>
    </div>
  );
}

function Thumb({ b }: { b: BrainNode }) {
  if (b.scene) {
    return (
      <span className="bn-thumb">
        <Scene part={b.scene} />
      </span>
    );
  }
  if (b.src) {
    return (
      <span className="bn-thumb">
        <img src={b.src} alt="" />
      </span>
    );
  }
  return (
    <span className="bn-thumb icon" aria-hidden>
      <Icon id={b.id} />
    </span>
  );
}

function Icon({ id }: { id: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (id === "teaching")
    return (
      <svg viewBox="0 0 24 24" {...common}>
        <path d="M3 7l9-4 9 4-9 4z" />
        <path d="M7 9v5c0 1.5 2.2 3 5 3s5-1.5 5-3V9" />
        <path d="M21 7v6" />
      </svg>
    );
  if (id === "pitch")
    return (
      <svg viewBox="0 0 24 24" {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7.5l3.2 2.3-1.2 3.8h-4l-1.2-3.8z" />
        <path d="M12 3v4.5M15.2 9.8l4.5-1.6M14 13.6l2.6 3.7M10 13.6l-2.6 3.7M8.8 9.8L4.3 8.2" />
      </svg>
    );
  if (id === "sundays")
    return (
      <svg viewBox="0 0 24 24" {...common}>
        <ellipse cx="12" cy="12" rx="10" ry="6" transform="rotate(-35 12 12)" />
        <path d="M9.5 14.5l5-5M10 11.5l1 1M11.5 10l1 1M13 8.5l1 1" />
      </svg>
    );
  if (id === "anime")
    return (
      <svg viewBox="0 0 24 24" {...common}>
        <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
        <path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" />
      </svg>
    );
  if (id === "courtside")
    return (
      <svg viewBox="0 0 24 24" {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3v18M5.6 5.6c2.6 2.6 2.6 10.2 0 12.8M18.4 5.6c-2.6 2.6-2.6 10.2 0 12.8" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" {...common}>
      <circle cx="12" cy="12" r="8" />
    </svg>
  );
}
