import {
  siPython, siCplusplus, siC, siGo, siPytorch, siNumpy, siOllama, siDocker, siKubernetes,
  siFastapi, siFlask, siExpress, siPostgresql, siMongodb, siRedis,
} from "simple-icons";

const ICONS: Record<string, { path: string; hex: string }> = {
  "C++": siCplusplus, C: { ...siC, hex: "5C6F91" }, Python: siPython, Go: siGo,
  PyTorch: siPytorch, NumPy: siNumpy, Ollama: siOllama,
  Docker: { ...siDocker, hex: "2496ED" }, Kubernetes: siKubernetes,
  FastAPI: siFastapi, Flask: { ...siFlask, hex: "2B8A9E" }, Express: siExpress,
  PostgreSQL: siPostgresql, MongoDB: siMongodb, Redis: siRedis,
};

export default function StackLogo({ name }: { name: string }) {
  const ic = ICONS[name];
  return (
    <div className="logo-tile" title={name}>
      {ic ? (
        <svg viewBox="0 0 24 24" aria-hidden="true" fill={`#${ic.hex}`}>
          <path d={ic.path} />
        </svg>
      ) : (
        // HPC has no brand mark, so a simple chip icon in the site green
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="var(--green)" strokeWidth="1.6" strokeLinecap="round">
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
          <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
        </svg>
      )}
      <span>{name}</span>
    </div>
  );
}
