/* eslint-disable @next/next/no-img-element */
import TiltCard from "./TiltCard";

const CONTEXT_IMG = "/almaaz1.png";
const NEC_IMG = "/nec_certificate.png";

type Project = {
  title: string;
  accent: "primary" | "secondary" | "accent-violet" | "tertiary";
  description: React.ReactNode;
  tags: string[];
  links?: { label: string; href: string }[];
};

const VELOCITY_PROJECTS: Project[] = [
  {
    title: "UPYOG — NIUA Sanitation Platform",
    accent: "primary",
    description: (
      <>
        Developed{" "}
        <span className="text-primary">Spring Boot microservices</span> for
        India&apos;s urban sanitation digitization initiative. Configured{" "}
        Zuul API gateway routing, Zookeeper service discovery, and
        Docker-based deployments with JPA/Hibernate persistence on PostgreSQL.
      </>
    ),
    tags: ["JAVA", "SPRING_BOOT", "ZUUL", "ZOOKEEPER", "JPA"],
  },
  {
    title: "UKSoccerShop — Global E-Commerce",
    accent: "secondary",
    description: (
      <>
        Backend re-platforming of a flagship storefront from PHP/Zencart to{" "}
        <span className="text-secondary">Node.js / Next.js</span> across 25+
        modules. Built a multi-marketplace sync engine taking 5+ channels live
        (Amazon, Fruugo, Walmart, Shopify, Merchandising Plaza) with RabbitMQ
        event flows.
      </>
    ),
    tags: ["NODE_JS", "NEXT_JS", "POSTGRES", "RABBITMQ", "TYPESENSE"],
    links: [
      { label: "uksoccershop.com", href: "https://www.uksoccershop.com" },
    ],
  },
  {
    title: "UNDP & KMS — Government Platforms",
    accent: "accent-violet",
    description: (
      <>
        Shipped full-stack Django apps for UNDP J&amp;K, UNDP Mizoram, and the
        JSI KMS enterprise platform. Engineered Typesense collections indexing{" "}
        <span className="text-accent-violet">1M+ rows</span> with sub-50ms
        full-text search replacing MySQL LIKE queries, backed by Celery
        re-indexing pipelines.
      </>
    ),
    tags: ["DJANGO", "DRF", "CELERY", "TYPESENSE"],
    links: [
      { label: "UNDP J&K", href: "https://sdg.jk.gov.in/" },
      { label: "UNDP Mizoram", href: "https://sdgdashboard.mizoram.gov.in/" },
      { label: "JSI KMS", href: "https://kms.jsiindia.in/JSI-DMS/" },
    ],
  },
  {
    title: "Darveys — Luxury Marketplace",
    accent: "tertiary",
    description: (
      <>
        Built a React.js storefront and Django REST APIs powering 200K+ members
        and 125+ global brands. Cut inventory-sync latency by{" "}
        <span className="text-on-surface">200–400ms</span> via a Redis-backed
        Celery worker pipeline and Redis session store.
      </>
    ),
    tags: ["REACT_JS", "DJANGO", "CELERY", "REDIS"],
    links: [{ label: "darveys.com", href: "https://www.darveys.com/" }],
  },
];

const ACCENT_STYLES = {
  primary: {
    bar: "bg-primary",
    text: "text-white",
    glow: "neon-glow-primary",
    tag: "text-primary bg-primary/10 border-primary/20",
  },
  secondary: {
    bar: "bg-secondary",
    text: "text-white",
    glow: "neon-glow-secondary",
    tag: "text-secondary bg-secondary/10 border-secondary/20",
  },
  "accent-violet": {
    bar: "bg-accent-violet",
    text: "text-white",
    glow: "",
    tag: "text-accent-violet bg-accent-violet/10 border-accent-violet/20",
  },
  tertiary: {
    bar: "bg-on-surface-variant",
    text: "text-white",
    glow: "",
    tag: "text-on-surface-variant bg-white/5 border-white/10",
  },
} as const;

export default function Experience() {
  return (
    <section className="mb-20 md:mb-section-gap" id="experience">
      <div className="flex items-center gap-4 md:gap-6 mb-10 md:mb-16">
        <h2 className="font-headline-md text-white uppercase tracking-tighter text-2xl md:text-3xl">
          Professional Dossier
        </h2>
        <div className="flex-1 h-[2px] bg-gradient-to-r from-primary/30 to-transparent" />
        <div className="hidden sm:block font-code text-[11px] text-on-surface-variant uppercase bg-surface-container px-3 py-1 rounded">
          MASTER_LOG.26
        </div>
      </div>
      <div className="space-y-8 md:space-y-12">
        {/* Velocity */}
        <TiltCard max={4} className="glass-card p-0 rounded-2xl overflow-hidden group relative isolate depth-shadow">
          <div className="absolute -right-20 -bottom-20 w-64 h-64 opacity-5 pointer-events-none group-hover:opacity-20 transition-opacity -z-10">
            <img
              alt=""
              className="w-full h-full object-cover grayscale"
              src={CONTEXT_IMG}
            />
          </div>
          <div className="relative z-10 bg-surface-container-high/80 p-5 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-primary/10">
            <div className="flex items-center gap-4 md:gap-6 min-w-0">
              <div className="shrink-0 w-12 h-12 md:w-16 md:h-16 bg-primary/10 rounded-xl flex items-center justify-center text-primary border border-primary/30 group-hover:scale-110 transition-transform shadow-inner">
                <span className="material-symbols-outlined text-2xl md:text-3xl">
                  developer_mode_tv
                </span>
              </div>
              <div className="min-w-0">
                <h3 className="text-white font-bold text-lg md:text-2xl tracking-tight">
                  Software Developer
                </h3>
                <div className="text-primary dossier-tag tracking-[0.15em] md:tracking-[0.2em] font-bold mt-1 text-[11px] md:text-xs break-words">
                  Velocity Software Solutions // Noida, IN
                </div>
              </div>
            </div>
            <div className="self-start md:self-auto px-4 md:px-6 py-1.5 md:py-2 bg-primary text-on-primary rounded-lg font-code text-[10px] md:text-[12px] uppercase tracking-widest font-black shadow-lg shadow-primary/20">
              ACTIVE_NODE
            </div>
          </div>
          <div className="relative z-10 p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-x-8 md:gap-x-12 gap-y-8 md:gap-y-10">
            {VELOCITY_PROJECTS.map((p) => {
              const s = ACCENT_STYLES[p.accent];
              return (
                <div key={p.title} className="space-y-5">
                  <div className="flex items-center gap-3">
                    <span className={`w-2 h-6 ${s.bar} rounded-full`} />
                    <h4
                      className={`font-bold ${s.text} uppercase text-md tracking-widest ${s.glow}`}
                    >
                      {p.title}
                    </h4>
                  </div>
                  <p className="text-on-surface-variant text-md leading-relaxed opacity-90">
                    {p.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className={`stack-item font-code text-[11px] px-3 py-1.5 border rounded-md font-bold ${s.tag}`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {p.links && p.links.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {p.links.map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`group/link inline-flex items-center gap-1.5 font-code text-[11px] font-bold px-2.5 py-1 rounded-md border border-white/10 bg-white/[0.02] text-on-surface-variant hover:bg-white/5 hover:border-white/20 hover:text-white transition-colors`}
                        >
                          <span className="material-symbols-outlined text-[14px]">
                            open_in_new
                          </span>
                          {l.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="relative z-10 bg-surface-container-low/50 px-6 md:px-10 py-4 md:py-5 border-t border-white/5 flex justify-between items-center gap-4">
            <span className="dossier-tag text-on-surface-variant font-bold">
              TIMESTAMP: APR_2024 — PRESENT
            </span>
            <div className="flex gap-6 opacity-30 group-hover:opacity-100 transition-opacity text-primary">
              <span className="material-symbols-outlined text-xl">router</span>
              <span className="material-symbols-outlined text-xl">
                cloud_done
              </span>
            </div>
          </div>
        </TiltCard>

        {/* NEC */}
        <TiltCard max={4} className="glass-card p-0 rounded-2xl overflow-hidden group depth-shadow">
          <div className="bg-surface-container-high/40 p-5 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/10">
            <div className="flex items-center gap-4 md:gap-6 min-w-0">
              <div className="shrink-0 w-12 h-12 md:w-16 md:h-16 bg-white/5 rounded-xl flex items-center justify-center text-on-surface-variant border border-white/10 shadow-inner">
                <span className="material-symbols-outlined text-2xl md:text-3xl">
                  memory
                </span>
              </div>
              <div className="min-w-0">
                <h3 className="text-white font-bold text-lg md:text-2xl tracking-tight opacity-90">
                  Internship Trainee
                </h3>
                <div className="text-on-surface-variant dossier-tag tracking-[0.15em] md:tracking-[0.2em] font-bold mt-1 text-[11px] md:text-xs break-words">
                  NEC Corporation India Pvt. Ltd
                </div>
              </div>
            </div>
            <div className="self-start md:self-auto px-4 md:px-6 py-1.5 md:py-2 border-2 border-white/10 text-on-surface-variant rounded-lg font-code text-[10px] md:text-[12px] uppercase tracking-widest font-bold">
              LOG_ARCHIVED
            </div>
          </div>
          <div className="p-6 md:p-10 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 md:gap-10 items-center">
            <div className="min-w-0">
              <p className="text-on-surface-variant text-md leading-relaxed mb-4 opacity-80">
                Built an{" "}
                <span className="text-white">Employee Management System</span>{" "}
                with Java + Spring Boot in a microservices architecture.
                Implemented CRUD APIs, role-based access, and inter-service
                REST communication with Spring Security and JPA/Hibernate.
              </p>
              <p className="text-on-surface-variant text-sm opacity-70 mb-5">
                Completed the NEC India Gakkou freshers training programme in{" "}
                <span className="text-white">Java, Go, Microservices, Linux,
                MySQL &amp; Python</span> — FY 23-24.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="stack-item font-code text-[11px] text-on-surface-variant bg-white/5 px-3 py-1.5 border border-white/10 rounded-md">
                  SPRING_BOOT
                </span>
                <span className="stack-item font-code text-[11px] text-on-surface-variant bg-white/5 px-3 py-1.5 border border-white/10 rounded-md">
                  SPRING_SECURITY
                </span>
                <span className="stack-item font-code text-[11px] text-on-surface-variant bg-white/5 px-3 py-1.5 border border-white/10 rounded-md">
                  HIBERNATE_ORM
                </span>
              </div>
            </div>
            <a
              href={NEC_IMG}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block w-full md:w-72 rounded-xl overflow-hidden border border-primary/20 hover:border-primary/50 transition-all depth-shadow group/cert"
              aria-label="View NEC certificate of achievement"
            >
              <img
                alt="NEC India — Certificate of Achievement awarded to Almaaz Ahmed"
                className="w-full h-auto object-contain bg-white transition-transform duration-500 group-hover/cert:scale-105"
                src={NEC_IMG}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/70 via-transparent to-transparent" />
              <div className="absolute bottom-2 right-2 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-primary text-on-primary font-code text-[10px] font-bold uppercase tracking-widest shadow-lg shadow-primary/30 opacity-0 group-hover/cert:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-[14px]">
                  open_in_full
                </span>
                Certificate
              </div>
            </a>
          </div>
          <div className="bg-surface-container-low/50 px-6 md:px-10 py-4 md:py-5 border-t border-white/5">
            <span className="dossier-tag text-on-surface-variant font-bold text-[11px] md:text-xs">
              TIMESTAMP: OCT_2023 — DEC_2023
            </span>
          </div>
        </TiltCard>

        {/* Education */}
        <TiltCard max={3} className="glass-card p-0 rounded-2xl overflow-hidden group depth-shadow">
          <div className="p-5 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-6">
            <div className="flex items-center gap-4 md:gap-6 min-w-0">
              <div className="shrink-0 w-12 h-12 md:w-16 md:h-16 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary border border-secondary/30 shadow-inner">
                <span className="material-symbols-outlined text-2xl md:text-3xl">
                  school
                </span>
              </div>
              <div className="min-w-0">
                <h3 className="text-white font-bold text-base md:text-2xl tracking-tight">
                  B.Tech, Computer Science &amp; Engineering
                </h3>
                <div className="text-secondary dossier-tag tracking-[0.15em] md:tracking-[0.2em] font-bold mt-1 text-[11px] md:text-xs break-words">
                  Raj Kumar Goel Institute of Technology // Ghaziabad
                </div>
              </div>
            </div>
            <div className="flex flex-row md:flex-col md:items-end gap-3 md:gap-2 shrink-0">
              <span className="font-code text-[11px] text-on-surface-variant uppercase tracking-widest">
                2020 — 2024
              </span>
              <span className="font-code text-[12px] text-secondary font-bold">
                CGPA 8.25
              </span>
            </div>
          </div>
        </TiltCard>
      </div>
    </section>
  );
}
