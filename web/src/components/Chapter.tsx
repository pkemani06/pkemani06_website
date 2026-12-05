import type { ReactNode } from "react";
import { useInView } from "./Reveal";

type Props = {
  id: string;
  title: string;
  kicker?: string;
  accent: "green" | "red" | "yellow";
  children: ReactNode;
};

// Section header with a quick brush wipe in a flag color.
export function Chapter({ id, title, kicker, accent, children }: Props) {
  const { ref, seen } = useInView<HTMLDivElement>(0.4);
  return (
    <section id={id} className="chapter">
      <div ref={ref} className={`titlecard ${seen ? "in" : ""} accent-${accent}`}>
        <div className="brush" aria-hidden />
        <h2 className="tc-title">{title}</h2>
        {kicker && <p className="tc-kicker">{kicker}</p>}
      </div>
      <div className="chapter-body">{children}</div>
    </section>
  );
}
