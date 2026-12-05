// Hand-drawn SVG panorama of the journey: Cameroon → Maryland → San Francisco.
// One drawing, cropped with viewBox for each chapter.

type Part = "all" | "cm" | "md" | "sf";

const VIEW: Record<Part, string> = {
  all: "0 20 1600 300",
  cm: "0 52 540 225",
  md: "540 52 540 225",
  sf: "1060 52 540 225",
};

const SKY: Record<Part, [string, string, string]> = {
  all: ["#e1e9dd", "#ebe0c9", "#efcfa6"],
  cm: ["#e4ebdf", "#f2d6b1", "#ecac7c"], // sunrise
  md: ["#dde6e0", "#cfdbd6", "#e9d2b8"], // soft evening
  sf: ["#e6e6d6", "#f2d8ae", "#eeb372"], // golden hour
};

// deterministic pseudo-random so stars don't jump between renders
function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

function Palm({ x, y, h, s = 1 }: { x: number; y: number; h: number; s?: number }) {
  const tx = x + 10 * s;
  const ty = y - h;
  const fronds: [number, number][] = [
    [-46, 14], [-34, 30], [-12, 38], [40, 16], [30, 34], [8, 40], [-40, -4], [42, -2],
  ];
  return (
    <g stroke="#2f4a3b" strokeLinecap="round" fill="none">
      <path d={`M${x} ${y} Q${x + 14 * s} ${y - h / 2} ${tx} ${ty}`} strokeWidth={5 * s} />
      {fronds.map(([dx, dy], i) => {
        const ex = tx + dx * s;
        const ey = ty + dy * s;
        const mx = tx + (dx / 2) * s;
        const my = ty - 20 * s;
        return (
          <path
            key={i}
            d={`M${tx} ${ty} Q${mx} ${my - 6 * s} ${ex} ${ey} Q${mx} ${my + 8 * s} ${tx} ${ty}Z`}
            fill="#2f4a3b"
            strokeWidth={1}
          />
        );
      })}
    </g>
  );
}

function RowHouses() {
  const houses = [];
  for (let i = 0; i < 11; i++) {
    const x = 560 + i * 44;
    const h = 92 + Math.round(rand(i + 3) * 46);
    const top = 262 - h;
    const windows = [];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 2; c++) {
        const lit = rand(i * 7 + r * 3 + c) > 0.45;
        windows.push(
          <rect
            key={`${r}-${c}`}
            x={x + 9 + c * 16}
            y={top + 16 + r * 24}
            width={9}
            height={13}
            fill={lit ? "#f7d877" : "#f3ece0"}
            opacity={lit ? 1 : 0.9}
            className={lit ? "win" : undefined}
            style={lit ? { animationDelay: `${rand(i + r + c) * 6}s` } : undefined}
          />
        );
      }
    }
    houses.push(
      <g key={i}>
        <rect x={x} y={top} width={43} height={h} fill={["#b8664f", "#a65840", "#c58062", "#9f6a52"][i % 4]} />
        <rect x={x - 1} y={top - 5} width={45} height={6} fill="#7d3f30" />
        {windows}
        <rect x={x + 16} y={244} width={11} height={18} fill="#4c2a20" />
      </g>
    );
  }
  return <g>{houses}</g>;
}

function GoldenGate() {
  const red = "#c9462f";
  const hangers = [];
  for (let k = 0; k <= 20; k++) {
    const x = 1220 + k * 13;
    const t = k / 20;
    // cable y along a quadratic from (1220,92) ctrl (1350,250) to (1480,92)
    const cy = (1 - t) * (1 - t) * 92 + 2 * (1 - t) * t * 250 + t * t * 92;
    hangers.push(<line key={k} x1={x} y1={cy} x2={x} y2={218} stroke={red} strokeWidth={1} opacity={0.7} />);
  }
  return (
    <g>
      {/* hills */}
      <path d="M1060 250 Q1110 200 1170 232 L1170 262 L1060 262Z" fill="#7f9a86" />
      <path d="M1500 240 Q1550 190 1600 214 L1600 262 L1500 262Z" fill="#7f9a86" />
      {hangers}
      <path d="M1220 92 Q1350 250 1480 92" stroke={red} strokeWidth={3} fill="none" />
      <path d="M1220 92 Q1180 170 1120 218" stroke={red} strokeWidth={3} fill="none" />
      <path d="M1480 92 Q1520 170 1580 218" stroke={red} strokeWidth={3} fill="none" />
      <rect x={1100} y={216} width={500} height={7} fill={red} />
      {[1214, 1474].map((x) => (
        <g key={x} fill={red}>
          <rect x={x} y={84} width={5} height={178} />
          <rect x={x + 9} y={84} width={5} height={178} />
          <rect x={x - 1} y={112} width={16} height={4} />
          <rect x={x - 1} y={150} width={16} height={4} />
          <rect x={x - 1} y={188} width={16} height={4} />
          <rect x={x - 2} y={80} width={18} height={6} />
        </g>
      ))}
      {/* fog */}
      <g className="fog" opacity={0.9}>
        <ellipse cx={1180} cy={240} rx={140} ry={16} fill="#ffffff" opacity={0.35} />
        <ellipse cx={1420} cy={246} rx={170} ry={14} fill="#ffffff" opacity={0.3} />
      </g>
    </g>
  );
}

function Cloud({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g className="cloud" fill="#ffffff" opacity={0.75}>
      <ellipse cx={x} cy={y} rx={46 * s} ry={13 * s} />
      <ellipse cx={x - 16 * s} cy={y - 9 * s} rx={20 * s} ry={14 * s} />
      <ellipse cx={x + 12 * s} cy={y - 13 * s} rx={24 * s} ry={17 * s} />
    </g>
  );
}

export function Scene({ part = "all", className = "" }: { part?: Part; className?: string }) {
  const [c0, c1, c2] = SKY[part];
  const id = `sky-${part}`;

  return (
    <svg className={`scene ${className}`} viewBox={VIEW[part]} preserveAspectRatio="xMidYMax slice" role="img"
      aria-label={part === "cm" ? "Mount Cameroon at sunrise" : part === "md" ? "Maryland rowhouses at night" : part === "sf" ? "Golden Gate Bridge at golden hour" : "Cameroon to Maryland to San Francisco"}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c0} />
          <stop offset=".6" stopColor={c1} />
          <stop offset="1" stopColor={c2} />
        </linearGradient>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9fb8ab" />
          <stop offset="1" stopColor="#7e9a8c" />
        </linearGradient>
        <radialGradient id="sun">
          <stop offset="0" stopColor="#fbe08a" />
          <stop offset=".5" stopColor="#fbe08a" stopOpacity=".45" />
          <stop offset="1" stopColor="#fbe08a" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="0" y="0" width="1600" height="320" fill={`url(#${id})`} />

      <Cloud x={120} y={110} s={0.9} />
      <Cloud x={470} y={92} s={0.7} />
      <Cloud x={700} y={110} s={1.1} />
      <Cloud x={960} y={86} s={0.8} />
      <Cloud x={1180} y={120} s={0.9} />
      <Cloud x={1530} y={100} s={0.75} />

      {/* sun over Cameroon, moon over Maryland, low sun in SF */}
      <circle cx={300} cy={150} r={90} fill="url(#sun)" />
      <circle cx={300} cy={150} r={26} fill="#f6c84a" />
      <circle cx={1350} cy={205} r={70} fill="url(#sun)" />

      {/* Cameroon: Mount Cameroon + palms */}
      <path d="M0 262 L0 214 Q90 190 170 132 Q215 102 250 104 Q290 106 330 138 Q420 200 540 232 L540 262Z" fill="#5b7a64" />
      <path d="M200 116 Q235 98 270 108 L258 120 L240 112 L222 122Z" fill="#f4f1e8" opacity={0.85} />
      <path d="M0 262 L0 236 Q120 222 260 240 Q400 228 560 244 L560 262Z" fill="#46644f" />
      <Palm x={70} y={262} h={110} />
      <Palm x={110} y={262} h={80} s={0.8} />
      <Palm x={470} y={262} h={100} s={0.95} />

      {/* Maryland */}
      <RowHouses />

      {/* SF */}
      <GoldenGate />

      {/* ground + water */}
      <rect x="0" y="262" width="1600" height="58" fill="url(#water)" />
      <g stroke="#ffffff" strokeWidth={1.5} opacity={0.6} className="ripple">
        <line x1={280} y1={276} x2={320} y2={276} />
        <line x1={290} y1={288} x2={312} y2={288} />
        <line x1={1330} y1={274} x2={1372} y2={274} />
        <line x1={1338} y1={286} x2={1362} y2={286} />
      </g>

      {/* the flight path */}
      {part === "all" && (
        <g>
          <path id="flight" d="M250 98 Q600 -10 930 60 T1480 70" fill="none" stroke="#1c2a22"
            strokeOpacity={0.35} strokeWidth={1.5} strokeDasharray="4 8" className="dash" />
          <g>
            <circle r={14} fill="url(#sun)" />
            <path fill="#e8b923" stroke="#a87a10" strokeWidth={0.8} d="M0 -9l2.6 6.2 6.4.5-4.9 4.2 1.5 6.3L0 4.7l-5.6 3.5 1.5-6.3-4.9-4.2 6.4-.5z" />
            <animateMotion dur="10s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;0.8;1" calcMode="linear">
              <mpath href="#flight" />
            </animateMotion>
          </g>
        </g>
      )}
    </svg>
  );
}
