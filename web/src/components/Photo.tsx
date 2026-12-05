// A photo frame. If src is empty it shows a styled placeholder so you can
// see where your picture goes. Put images in web/public/photos/ and set the
// path in data.ts, e.g. "photos/headshot.jpg".
export function Photo({
  src,
  label,
  caption,
  tilt = 0,
  tape = "yellow",
  className = "",
  hint,
}: {
  src: string;
  label: string;
  caption?: string;
  tilt?: number;
  tape?: "green" | "red" | "yellow";
  className?: string;
  hint?: string;
}) {
  return (
    <figure className={`photo ${className}`} style={{ transform: `rotate(${tilt}deg)` }}>
      <span className={`tape tape-${tape}`} aria-hidden />
      {src ? (
        <img src={src} alt={label} loading="lazy" />
      ) : (
        <div className="photo-empty">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
            <path d="M4 7h3l2-2h6l2 2h3v12H4z" />
            <circle cx="12" cy="13" r="3.5" />
          </svg>
          <span>{hint ?? label}</span>
        </div>
      )}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
