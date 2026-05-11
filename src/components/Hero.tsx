/* eslint-disable @next/next/no-img-element */
import Floating3D from "./Floating3D";

export default function Hero() {
  return (
    <section
      id="work"
      className="flex flex-col items-center justify-start pt-6 md:pt-10 pb-12 md:pb-20 relative overflow-hidden"
    >
      <Floating3D />
      <div className="absolute inset-0 -z-10 grid-overlay opacity-50" />
      <div className="absolute inset-0 -z-10 hero-glow" />
      <div className="relative w-full flex flex-col items-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center select-none pointer-events-none z-0">
          <div className="font-display-lg text-[18vw] md:text-[15vw] leading-none text-outline uppercase tracking-tighter opacity-10">
            ARCHITECT
          </div>
        </div>
        <div className="z-10 flex flex-col items-center text-center w-full">
          <div className="inline-flex items-center gap-2 mb-8 md:mb-10 bg-surface-container-low/80 px-4 md:px-6 py-2 rounded-full border border-primary/20 glass-card depth-shadow">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary" />
            </span>
            <span className="font-label-caps text-[10px] md:text-[11px] text-primary tracking-[0.18em] md:tracking-[0.2em]">
              SYSTEMS_ONLINE // AVAILABLE
            </span>
          </div>
          <div className="relative mb-8 group">
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 md:w-96 md:h-96 mx-auto">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-[80px] opacity-30 group-hover:opacity-50 transition-opacity duration-700" />
              <div className="absolute inset-0 rounded-full ring-2 ring-primary/30 shadow-[0_0_60px_rgba(0,229,255,0.35)] z-10 pointer-events-none" />
              <div className="w-full h-full relative z-10 rounded-full overflow-hidden border border-primary/20 transition-transform duration-700 group-hover:scale-110">
                <img
                  alt="Almaaz Ahmed"
                  className="w-full h-full object-cover"
                  src="/hero.png"
                />
              </div>
            </div>
          </div>
          <h1 className="mb-5 md:mb-6 flex flex-col md:flex-row gap-x-4 md:gap-x-6 items-center text-4xl sm:text-5xl md:text-7xl font-black leading-[1.05]">
            <span className="text-white tracking-tighter">ALMAAZ</span>
            <span className="text-primary tracking-tighter neon-glow-primary">
              AHMED
            </span>
          </h1>
          <p className="font-body-lg text-on-surface-variant max-w-2xl mb-8 md:mb-10 opacity-90 leading-relaxed text-base md:text-lg px-2">
            <span className="font-code text-secondary text-xs sm:text-sm block mb-4 uppercase tracking-[0.3em] font-bold neon-glow-secondary">
              Full-Stack Developer // Java + Node // 2+ YRS
            </span>
            Engineering government digital platforms and high-traffic
            e-commerce systems across{" "}
            <span className="text-white font-bold">Spring Boot</span>{" "}
            microservices and{" "}
            <span className="text-white font-bold">Node.js + Next.js</span>{" "}
            stacks — sub-100ms latency, zero-downtime cutovers.
          </p>

          {/* Dual-stack pill row */}
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-8 md:mb-10">
            <span className="font-code text-[10px] md:text-[11px] uppercase tracking-widest text-primary bg-primary/10 border border-primary/30 px-3 py-1 rounded-full">
              JAVA / SPRING BOOT
            </span>
            <span className="font-code text-[10px] md:text-[11px] uppercase tracking-widest text-secondary bg-secondary/10 border border-secondary/30 px-3 py-1 rounded-full">
              NODE / NEXT.JS
            </span>
            <span className="font-code text-[10px] md:text-[11px] uppercase tracking-widest text-accent-violet bg-accent-violet/10 border border-accent-violet/30 px-3 py-1 rounded-full">
              MICROSERVICES
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 w-full sm:w-auto items-stretch sm:items-center">
            <a
              className="bg-primary text-on-primary px-6 md:px-10 py-3.5 md:py-4 rounded-xl font-label-caps text-label-caps font-black flex items-center justify-center gap-3 hover:scale-105 transition-all shadow-2xl shadow-primary/40 group depth-shadow"
              href="#experience"
            >
              VIEW_DEPLOYMENTS{" "}
              <span className="material-symbols-outlined text-[20px] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                north_east
              </span>
            </a>
            <a
              className="border-2 border-primary/40 text-primary px-5 md:px-8 py-3.5 md:py-4 rounded-xl font-label-caps text-label-caps text-center hover:bg-primary/10 hover:border-primary transition-all backdrop-blur-md depth-shadow flex items-center justify-center gap-2"
              href="/resume-java.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="material-symbols-outlined text-base">
                description
              </span>
              RESUME.JAVA
            </a>
            <a
              className="border-2 border-secondary/40 text-secondary px-5 md:px-8 py-3.5 md:py-4 rounded-xl font-label-caps text-label-caps text-center hover:bg-secondary/10 hover:border-secondary transition-all backdrop-blur-md depth-shadow flex items-center justify-center gap-2"
              href="/resume-node.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="material-symbols-outlined text-base">
                description
              </span>
              RESUME.NODE
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
