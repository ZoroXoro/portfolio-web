// Editorial content for the public site. Projects and certificates are NOT here:
// they are managed in /admin and served by the API (see lib/portfolio.ts).

export const site = {
  brand: "Zoro",
  mark: "ZORO",
  legalName: "Harsh Kamble",
  url: "https://portfolio-web-fawn-nine.vercel.app",
  description:
    "Zoro is a Mumbai-based developer who builds complete web apps, Flutter apps and the systems behind them, and is now building LLM features into real products.",
  statement: "I build complete products — web, mobile and the systems behind them — and I’m putting LLMs to work inside them.",
  // Fallbacks when the profile API is unreachable; the admin profile wins when present.
  contact: {
    email: "harshworks20@gmail.com",
    github: "https://github.com/ZoroXoro",
    linkedin: "https://www.linkedin.com/in/harsh-kamble-xzro/",
    location: "Mumbai, India",
  },
} as const;

export const facts = [
  { label: "Based", value: "Mumbai, India" },
  { label: "Role", value: "Full-stack developer, DigitioHub" },
  { label: "Builds", value: "Web, mobile and back end" },
  { label: "Now", value: "RAG pipelines and LLM agents" },
] as const;

export const nav = [
  { id: "full-stack", label: "Full-stack" },
  { id: "live-sites", label: "Live sites" },
  { id: "ai", label: "AI" },
  { id: "capabilities", label: "Capabilities" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

// Zoro's three swords, each guarding one side of the work (named homage; the models are original)
export const swords = [
  { id: "wado", name: "Wado Ichimonji", kanji: "和道一文字", section: "full-stack", guards: "Full-stack work" },
  { id: "kitetsu", name: "Sandai Kitetsu", kanji: "三代鬼徹", section: "live-sites", guards: "Live client sites" },
  { id: "enma", name: "Enma", kanji: "閻魔", section: "ai", guards: "AI engineering" },
] as const;

export type SwordId = (typeof swords)[number]["id"];

// Character art at the head of a section, keyed by section id: transparent PNGs in public/zoro/.
// A section without an entry shows none.
export const sectionArt: Record<string, { src: string; width: number; height: number; side: "left" | "right" }> = {
  "full-stack": { src: "/zoro/dressrosa.png", width: 896, height: 896, side: "right" },
  "live-sites": { src: "/zoro/wano.png", width: 896, height: 896, side: "right" },
  ai: { src: "/zoro/haki.png", width: 896, height: 896, side: "right" },
  capabilities: { src: "/zoro/thriller-bark.png", width: 896, height: 896, side: "right" },
  about: { src: "/zoro/back.png", width: 896, height: 896, side: "right" },
  contact: { src: "/zoro/asura.png", width: 896, height: 896, side: "right" },
};

// `evidence` lists lowercase keywords matched against a project's stack and company; a match proves the capability.
export const capabilities = [
  {
    name: "Web applications",
    enables:
      "Server-rendered Next.js front ends, the APIs behind them, and admin panels that non-technical staff can run without a developer.",
    evidence: ["next", "react"],
    // Also points at the "More live sites" index (data/shipped-sites.ts)
    liveSites: true,
  },
  {
    name: "Mobile apps",
    enables:
      "Cross-platform Flutter apps on Firebase, shipped to the Play Store with accounts and subscription access.",
    evidence: ["flutter"],
  },
  {
    name: "Systems & data",
    enables:
      "Inventory, production and dispatch software that replaces spreadsheets, with stock history you can audit.",
    evidence: ["himalaya"],
  },
  {
    name: "AI integration",
    enables:
      "LLM features inside real products: retrieval over a client’s own content and assistants that answer questions and route bookings.",
    evidence: ["rag", "llm", "langchain"],
  },
] as const;

export const stack = [
  { group: "Languages", items: ["Python", "JavaScript", "SQL", "R"] },
  { group: "Interfaces", items: ["React", "Next.js", "Tailwind CSS", "Flutter", "Streamlit"] },
  { group: "Services & data", items: ["Node.js", "Express", "FastAPI", "Firebase", "Supabase", "MongoDB", "PostgreSQL"] },
  { group: "AI", items: ["LangChain", "Mistral AI", "OpenAI API", "Anthropic API", "Gemini API", "Ollama", "ChromaDB", "Pinecone"] },
  { group: "Tools", items: ["Git & GitHub", "Power BI", "Linux"] },
] as const;

export const about = {
  approach: [
    "I like owning a product from the first conversation to the release: the data model, the API, the interface, the store listing. Most of what I’ve shipped was built for businesses that needed it running — a fruit importer, a therapy clinic, a composites factory.",
    "That keeps me honest about the unglamorous parts: admin panels people can actually use, stock numbers that reconcile, pages that load on a phone. I’m now bringing the same standard to LLM work — retrieval pipelines and tool-using assistants that hold up with real users.",
  ],
  // Newest first; `current` marks roles still running
  experience: [
    {
      role: "Full-stack developer",
      company: "DigitioHub",
      location: "Mumbai",
      period: "Aug 2026 – present",
      current: true,
      points: [
        "Build and ship client websites and web apps end to end, from design through deployment.",
      ],
    },
    {
      role: "Data analyst & software developer",
      company: "Himalaya Composites Pvt Ltd",
      location: "Ahmedabad",
      period: "Feb – Apr 2026",
      current: false,
      points: [
        "Analyse raw-material data behind daily production.",
        "Built a store inventory system that tracks the items and raw materials used each day.",
        "Built an ERP covering stock, production and dispatch, with an auditable history.",
        "Rebuilt the company website with an admin side for updates.",
      ],
    },
    {
      role: "Co-founder & full-stack developer",
      company: "Fusionexlabs",
      location: "Mumbai",
      period: "2024 – present",
      current: true,
      points: [
        "Lolo Fruits: wholesale fruit marketplace site and subscription Flutter app on Firebase (Apr 2025 – Mar 2026).",
        "Dr. Pooja’s Rehab & Therapy Clinic: Next.js site with an assistant for bookings and clinic questions (Oct – Dec 2025).",
      ],
    },
  ],
  record: [
    { label: "Education", value: "BSc Computer Science, Patkar Varde College", meta: "2022 – 2025" },
    { label: "Recognition", value: "DIPAM Intercollegiate Project Competition, 2nd prize", meta: "Dec 2024" },
    { label: "Languages", value: "English, Hindi, Marathi, German (A2)", meta: "" },
  ],
} as const;
