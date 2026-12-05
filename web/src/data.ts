import pingraphCode from "./snippets/pingraph.py.txt?raw";
import gigiCode from "./snippets/gigi.js.txt?raw";
import snapstudyCode from "./snippets/snapstudy.py.txt?raw";

// Everything on the site lives here. Edit this file, push, and Vercel redeploys.

export const me = {
  name: "Prince",
  role: "Software engineer · ML + backend infrastructure",
  tagline: "I'm from Cameroon originally, I live in Maryland, and this summer I'll be in San Francisco.",
  location: "Maryland → San Francisco",
  email: "princemichaelkemani7@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/pkemani06" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/pkemani/" },
    { label: "Instagram", href: "https://www.instagram.com/princeprograms/" },
    { label: "Resume", href: "/resume.pdf" }, // drop resume.pdf into web/public/
  ],
  // Paste an Apple Music playlist embed URL here, e.g.
  // https://embed.music.apple.com/us/playlist/your-playlist/pl.xxxxxxxx
  appleMusicEmbed: "",
  // Your playlist (opens in Apple Music). A library link cannot be embedded, see README.
  appleMusicPlaylist: "https://music.apple.com/library/playlist/p.kGoqX6rTd4dx66B",
};

export const route = [
  { code: "CM", place: "Cameroon", note: "where it starts" },
  { code: "MD", place: "Maryland", note: "UMBC · Meyerhoff" },
  { code: "SF", place: "San Francisco", note: "Coinbase · Summer 2027" },
];

export const origins = {
  body: [
    "Born in Ohio in '06, but my story starts in Cameroon. I lived there from 2007 to 2011, and I carry the flag everywhere I go.",
    "Home taught me to show up for my people and to move with pride in where I come from.",
  ],
  timeline: [
    { year: "2006", place: "Ohio", note: "born" },
    { year: "2007", place: "Cameroon", note: "home" },
    { year: "2011", place: "Maryland", note: "new chapter" },
  ],
};

export const arrival = {
  body: [
    "Landed in Maryland and found my people at UMBC: Computer Science, AI/ML track, Class of 2028.",
    "I'm on the ColorStack e-board as Events Chair, building the kind of room I wish I had walked into on day one.",
  ],
  badges: [
    "Meyerhoff Scholar · M36",
    "ColorStack E-Board · Events Chair",
    "3.84 GPA",
  ],
};

// "Right now" strip under the intro
export const now = [
  { label: "Incoming", title: "Coinbase", note: "SWE Intern · Summer 2027" },
];

// Reads left to right like a pipeline: write it, train it, serve it, ship it.
export const stack = [
  { group: "Languages", verb: "Write it", items: ["Python", "C++", "C", "Go"] },
  { group: "ML / AI", verb: "Train it", items: ["PyTorch", "NumPy", "Ollama"] },
  { group: "Backend", verb: "Serve it", items: ["FastAPI", "PostgreSQL", "MongoDB", "Redis"] },
  { group: "Infra", verb: "Ship it", items: ["Docker", "Kubernetes", "HPC"] },
];

export type Job = {
  company: string;
  role: string;
  when: string;
  where?: string;
  summary: string;
  points: string[];
  stack: string[];
  accent: "green" | "red" | "yellow";
};

export const experience: Job[] = [
  {
    company: "Coinbase",
    role: "Software Engineer Intern",
    when: "Incoming · Summer 2027",
    where: "San Francisco",
    summary: "Next chapter. Heading west to build on crypto infrastructure.",
    points: [],
    stack: [],
    accent: "yellow",
  },
  {
    company: "Northrop Grumman",
    role: "ML Engineering Intern",
    when: "Jun to Aug 2026",
    summary: "Computer vision models built to be accurate and fast.",
    points: [
      "Built an end-to-end Python pipeline on Linux to train, test, and compare 4 detection models (YOLO26n/s, MobileNet, Faster R-CNN)",
      "Designed and deployed a custom model to production that hit 92% accuracy and ran 39% faster than the baseline",
      "Added automated data validation and early stopping, catching bad data before training and cutting training time by 25%",
    ],
    stack: ["Python", "PyTorch", "YOLO", "Linux"],
    accent: "green",
  },
  {
    company: "DIDARA Technologies",
    role: "Software Engineer Intern",
    when: "Feb to May 2026",
    summary: "AI health startup. Built Pearl, an ambient voice companion with a clinical portal.",
    points: [
      "Built FastAPI REST APIs and a Next.js interface for an AI voice assistant serving 3,000+ patients",
      "Drove the technical design of the backend architecture and the customer-facing UI",
      "Built a RAG pipeline that grounds AI answers in real patient records, cutting incorrect answers by 11%",
      "Added a caching layer that made responses 27% faster",
    ],
    stack: ["FastAPI", "Next.js", "RAG", "Redis"],
    accent: "red",
  },
  {
    company: "Hoffman Lab · UMBC",
    role: "Undergraduate Researcher",
    when: "2025 to now",
    summary: "Teaching computers to track how weakly electric fish move.",
    points: [
      "Scaled fish pose tracking from 8 to 50 body points across 15,000+ video frames",
      "Upgraded the lab's shared setup to DeepLabCut 3 (PyTorch), running jobs on UMBC's HPC cluster",
      "Presented at URCAD 2025",
    ],
    stack: ["DeepLabCut", "PyTorch", "ResNet-50", "HPC"],
    accent: "green",
  },
  {
    company: "RIT Trustworthy AI Lab",
    role: "Undergraduate AI Research Intern",
    when: "Jun to Aug 2025",
    summary: "Stress-testing chatbots for toxic and biased answers.",
    points: [
      "Built automated tools that tested 10,000+ responses from 15 AI chatbots for toxic or biased content",
      "Built a live dashboard for stakeholders at multiple universities and presented at RIT's symposium",
    ],
    stack: ["Python", "LLMs", "AI Safety"],
    accent: "red",
  },
  {
    company: "Vinjamuri Lab · UMBC",
    role: "Undergraduate Researcher",
    when: "Jan to May 2025",
    summary: "Computer vision that tells a prosthetic hand what to grab.",
    points: [
      "Connected a real-time YOLOv8 model to a robotic hand that grasps objects on its own, as part of a multi-person team",
      "Made the system 13% faster and fixed bugs between the vision software and the hand's hardware",
      "Won 1st Place in Engineering at ABRCMS 2025 out of 4,000+ presenters",
    ],
    stack: ["YOLOv8", "Python", "Computer Vision"],
    accent: "yellow",
  },
];

export const teaching = {
  quote:
    "I take pride in helping people who are held back by their belief in their own ability to learn. Usually the ability was there the whole time.",
  roles: [
    { role: "Calculus I Tutor", where: "UMBC", when: "" },
    { role: "Precalculus Tutor", where: "UMBC", when: "Freshman year" },
    { role: "AP Computer Science Tutor", where: "High school", when: "" },
  ],
};

export type Project = {
  name: string;
  line: string;
  stat?: string;
  stack: string[];
  live?: string; // live site URL
  code?: string; // GitHub URL
  shot?: string; // screenshot in public/shots/, e.g. "shots/atlasprep.png"
  walkthrough?: string; // screen recording in public/walkthroughs/, e.g. "walkthroughs/atlasprep.mp4"
  file?: string; // filename shown on the code tab
  snippet?: string; // real code from the repo
};

export const projects: Project[] = [
  {
    name: "AtlasPrep",
    line: "Career prep platform. Won Best Underclassman at the ColorStack Winter Hackathon, then kept growing.",
    stat: "5,000+ users · 200+ placements",
    stack: ["Next.js", "Gemini", "PostgreSQL", "Docker"],
    live: "", // TODO: live URL
    shot: "",
  },
  {
    name: "Gigi Psychiatric",
    line: "Live site for a psychiatric practice with real-time booking and email confirmations.",
    stat: "300+ patients served",
    stack: ["React", "Express", "SendGrid", "Railway"],
    live: "https://gigi-psychiatric-services.vercel.app/",
    code: "https://github.com/pkemani06/gigi-psychiatric-services",
    file: "backend/server.js",
    snippet: gigiCode,
  },
  {
    name: "PinGraph",
    line: "Pinterest-style recommendations from a pin/board graph, inspired by PinSage. Random walks over an in-memory bipartite graph.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Redis"],
    code: "https://github.com/pkemani06/PinGraph",
    file: "app/graph.py",
    snippet: pingraphCode,
  },
  {
    name: "SnapStudy",
    line: "Upload lecture slides as a PDF, get back AI-generated summaries and flashcards.",
    stack: ["React", "Flask", "Gemini", "PyMuPDF"],
    code: "https://github.com/pkemani06/SnapStudy",
    file: "backend/generate_from_pdf.py",
    snippet: snapstudyCode,
  },
  {
    name: "AgentDesk",
    line: "Agentic RAG coding assistant with a custom MCP server that can search, test, and propose diffs.",
    stack: ["LangChain", "Claude", "Azure AI Search", "MCP"],
    shot: "",
  },
  {
    name: "SarcoGuard",
    line: "Predicts muscle-loss risk for GLP-1 patients. Built for a Pfizer hackathon.",
    stack: ["PyTorch", "FastAPI", "React"],
    shot: "",
  },
];

// Brain map in "Beyond the résumé". src = photo path in web/public/photos/.
// "page" nodes open the Origin / Arrival pages.
export type BrainNode = {
  id: string;
  title: string;
  sub: string;
  scene?: "cm" | "md" | "sf";
  src?: string;
  page?: "origin" | "arrival";
  body: string;
  photos?: { caption: string; src: string }[];
};

export const brain: BrainNode[] = [
  {
    id: "origin",
    title: "Origin",
    sub: "Cameroon · 2007 to 2011",
    scene: "cm",
    page: "origin",
    body: "Born in Ohio in '06, but my story starts in Cameroon. That's home, and the flag goes everywhere I go.",
  },
  {
    id: "arrival",
    title: "Arrival",
    sub: "Maryland · UMBC",
    scene: "md",
    page: "arrival",
    body: "Moved to Maryland, found my people at UMBC, and started building.",
  },
  {
    id: "teaching",
    title: "Teaching",
    sub: "Calc I · Precalc · AP CS",
    src: "",
    body: "",
  },
  {
    id: "pitch",
    title: "The pitch",
    sub: "First team all-state",
    src: "photos/soccer-balls.jpg",
    photos: [
      { caption: "First team all-state", src: "photos/soccer-allstate.jpg" },
      { caption: "On the ball", src: "photos/soccer-ball.jpg" },
      { caption: "Celebrating a goal", src: "photos/soccer-goal.jpg" },
    ],
    body: "Played all through high school and made first team all-state. Now I captain my club team. Man City till I die.",
  },
  {
    id: "sundays",
    title: "Sundays",
    sub: "Browns · Shedeur Sanders",
    src: "",
    body: "Browns fan and a Shedeur Sanders believer. Sundays are locked in.",
  },
  {
    id: "anime",
    title: "Anime",
    sub: "Naruto · JJK · Vinland Saga",
    src: "photos/anime-naruto.jpg",
    body: "Naruto is my all-time favorite. JJK and Vinland Saga are right behind it.",
    photos: [
      { caption: "Naruto · all-time favorite", src: "photos/anime-naruto.jpg" },
      { caption: "Jujutsu Kaisen", src: "photos/anime-jjk.jpg" },
      { caption: "Vinland Saga", src: "photos/anime-vinland.jpg" },
    ],
  },
  {
    id: "courtside",
    title: "Courtside",
    sub: "Wolves · Ant Edwards",
    src: "",
    body: "Timberwolves all the way. Ant Edwards slander is not tolerated.",
  },
  {
    id: "next",
    title: "Next stop",
    sub: "San Francisco · Summer 2027",
    scene: "sf",
    body: "This summer I'm a software engineering intern at Coinbase in San Francisco.",
  },
];

// Calm instrumentals. The player plays 30s previews and skips any song that has none.
export const tracks = [
  { title: "Nuvole Bianche", artist: "Ludovico Einaudi" },
  { title: "River Flows in You", artist: "Yiruma" },
  { title: "One Summer's Day", artist: "Joe Hisaishi" },
  { title: "Aruarian Dance", artist: "Nujabes" },
  { title: "Sadness and Sorrow", artist: "Toshio Masuda" },
  { title: "On the Nature of Daylight", artist: "Max Richter" },
];

// Your photos. Drop files in web/public/photos/ and put the path here,
// e.g. headshot: "photos/headshot.jpg". Empty = placeholder frame.
export const photos = {
  headshot: "photos/headshot.jpg",
  campus: "", // you at UMBC / Meyerhoff / ColorStack
};
