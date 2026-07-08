type Group = {
  label: string;
  accent: "primary" | "secondary" | "accent-violet" | "primary-fixed-dim";
  glow?: "primary" | "secondary";
  items: string[];
};

const GROUPS: Group[] = [
  {
    label: "BACKEND_CORE",
    accent: "primary",
    glow: "primary",
    items: [
      "Python",
      "Django",
      "Django REST Framework",
      "Celery",
      "FastAPI",
      "Node.js",
      "Express.js",
      "Spring Boot",
    ],
  },
  {
    label: "UI_INFRASTRUCTURE",
    accent: "secondary",
    glow: "secondary",
    items: ["React.js", "Next.js", "TypeScript", "Tailwind", "ES6+"],
  },
  {
    label: "PERSISTENCE_LAYER",
    accent: "accent-violet",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Typesense",
      "SQLAlchemy",
    ],
  },
  {
    label: "AI_ML_LAYER",
    accent: "secondary",
    items: ["LLM Integration", "RAG", "MCP", "LangChain"],
  },
  {
    label: "PIPELINE_DEVOPS",
    accent: "primary-fixed-dim",
    items: [
      "Docker",
      "RabbitMQ",
      "Zuul",
      "Zookeeper",
      "Maven",
      "Nginx",
      "Linux",
      "PM2",
      "Git",
    ],
  },
];

const TEXT: Record<Group["accent"], string> = {
  primary: "text-primary",
  secondary: "text-secondary",
  "accent-violet": "text-accent-violet",
  "primary-fixed-dim": "text-primary-fixed-dim",
};
const DOT: Record<Group["accent"], string> = {
  primary: "bg-primary",
  secondary: "bg-secondary",
  "accent-violet": "bg-accent-violet",
  "primary-fixed-dim": "bg-primary-fixed-dim",
};
const BORDER: Record<Group["accent"], string> = {
  primary: "border-primary/10",
  secondary: "border-secondary/10",
  "accent-violet": "border-accent-violet/10",
  "primary-fixed-dim": "border-white/10",
};

export default function Stack() {
  return (
    <section className="mb-20 md:mb-section-gap" id="stack">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 md:mb-16">
        <div className="relative">
          <h2 className="font-headline-md text-white tracking-tighter mb-2 uppercase text-3xl md:text-4xl">
            Technical Registry
          </h2>
          <div className="h-1.5 w-24 md:w-32 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </div>
        <div className="hidden md:block font-code text-[11px] text-primary/60 text-right leading-relaxed">
          ANALYZING STACK DEPTH...
          <br />
          <span className="text-secondary font-bold">OPTIMIZATION COMPLETE</span>
        </div>
      </div>
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 md:gap-8 [column-fill:balance]">
        {GROUPS.map((g) => (
          <div
            key={g.label}
            className="space-y-4 md:space-y-6 break-inside-avoid mb-8 md:mb-10"
          >
            <h3
              className={`font-label-caps text-[12px] ${TEXT[g.accent]} flex items-center gap-2 font-bold ${
                g.glow === "primary"
                  ? "neon-glow-primary"
                  : g.glow === "secondary"
                    ? "neon-glow-secondary"
                    : ""
              }`}
            >
              <span
                className={`w-2 h-2 ${DOT[g.accent]} rounded-full animate-pulse`}
              />{" "}
              {g.label}
            </h3>
            <div className="flex flex-wrap gap-3">
              {g.items.map((item) => (
                <span
                  key={item}
                  className={`stack-item bg-surface-container-high px-5 py-3 rounded-lg border ${BORDER[g.accent]} text-on-surface font-code text-[13px] font-medium`}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
