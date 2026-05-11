/* eslint-disable @next/next/no-img-element */
import TiltCard from "./TiltCard";

type Project = {
  title: string;
  org: string;
  image: string;
  href: string;
  accent: "primary" | "secondary" | "accent-violet";
  tags: string[];
};

const PROJECTS: Project[] = [
  {
    title: "UKSoccerShop",
    org: "Global E-Commerce // Football Apparel",
    image: "/project-uksoccer.png",
    href: "https://www.uksoccershop.com",
    accent: "primary",
    tags: ["Node.js", "Next.js", "PostgreSQL"],
  },
  {
    title: "UNDP J&K",
    org: "Govt of J&K // SDG Dashboard",
    image: "/project-undp-jk.png",
    href: "https://sdg.jk.gov.in/",
    accent: "accent-violet",
    tags: ["Laravel", "Typesense", "Nginx"],
  },
  {
    title: "UNDP Mizoram",
    org: "Govt of Mizoram // SDG Dashboard",
    image: "/project-undp-mizoram.png",
    href: "https://sdgdashboard.mizoram.gov.in/",
    accent: "accent-violet",
    tags: ["Laravel", "MySQL", "Linux"],
  },
  {
    title: "JSI KMS",
    org: "JSI India // Knowledge Mgmt Hub",
    image: "/project-jsi-kms.png",
    href: "https://kms.jsiindia.in/JSI-DMS/",
    accent: "secondary",
    tags: ["Laravel", "Typesense", "1M+ rows"],
  },
  {
    title: "Darveys",
    org: "Luxury Marketplace // 200K+ members",
    image: "/project-darveys.png",
    href: "https://www.darveys.com/",
    accent: "secondary",
    tags: ["React.js", "Laravel", "Redis"],
  },
];

const ACCENT = {
  primary: { ring: "ring-primary/40", text: "text-primary", dot: "bg-primary" },
  secondary: {
    ring: "ring-secondary/40",
    text: "text-secondary",
    dot: "bg-secondary",
  },
  "accent-violet": {
    ring: "ring-accent-violet/40",
    text: "text-accent-violet",
    dot: "bg-accent-violet",
  },
} as const;

export default function Projects() {
  return (
    <section className="mb-20 md:mb-section-gap">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 md:mb-16">
        <div>
          <h2 className="font-headline-md text-white uppercase tracking-tighter text-2xl md:text-3xl">
            Featured Deployments
          </h2>
          <div className="h-1.5 w-24 md:w-32 bg-gradient-to-r from-primary to-secondary rounded-full mt-2" />
        </div>
        <div className="hidden md:block font-code text-[11px] text-primary/60 text-right leading-relaxed">
          5 LIVE INSTANCES
          <br />
          <span className="text-secondary font-bold">
            UPTIME // PRODUCTION
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((p) => {
          const a = ACCENT[p.accent];
          return (
            <TiltCard
              key={p.href}
              max={5}
              className="glass-card rounded-2xl overflow-hidden depth-shadow group/card"
            >
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-surface-container-low">
                  <img
                    alt={`${p.title} screenshot`}
                    src={p.image}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover/card:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/95 via-surface-container-lowest/30 to-transparent opacity-80 group-hover/card:opacity-100 transition-opacity" />
                  {/* live badge */}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-surface-container-low/80 backdrop-blur-md border border-white/10 rounded-full px-2.5 py-1">
                    <span className="relative flex h-2 w-2">
                      <span
                        className={`animate-ping absolute inline-flex h-full w-full rounded-full ${a.dot} opacity-75`}
                      />
                      <span
                        className={`relative inline-flex rounded-full h-2 w-2 ${a.dot}`}
                      />
                    </span>
                    <span className="font-code text-[10px] uppercase tracking-widest text-on-surface-variant">
                      LIVE
                    </span>
                  </div>
                  {/* open-in-new arrow */}
                  <div className="absolute bottom-3 right-3 w-9 h-9 rounded-lg bg-primary text-on-primary flex items-center justify-center shadow-lg shadow-primary/30 opacity-0 group-hover/card:opacity-100 group-hover/card:-translate-y-0.5 transition-all duration-300">
                    <span className="material-symbols-outlined text-lg">
                      arrow_outward
                    </span>
                  </div>
                </div>
                <div className="p-5 md:p-6 space-y-3">
                  <div>
                    <h3
                      className={`font-bold text-lg ${a.text} tracking-tight`}
                    >
                      {p.title}
                    </h3>
                    <div className="font-code text-[11px] uppercase tracking-widest text-on-surface-variant mt-1">
                      {p.org}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="font-code text-[10px] px-2 py-0.5 rounded-md border border-white/10 text-on-surface-variant bg-white/[0.03]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            </TiltCard>
          );
        })}
      </div>
    </section>
  );
}
