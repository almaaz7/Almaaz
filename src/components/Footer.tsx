export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-primary/10 mt-12 md:mt-16 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-violet/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="flex flex-col md:flex-row justify-between items-center py-12 md:py-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto gap-10 md:gap-16 relative z-10">
        <div className="flex flex-col gap-4 md:gap-6 items-center md:items-start text-center md:text-left">
          <div className="text-2xl md:text-3xl text-white font-black tracking-tighter">
            ALMAAZ{" "}
            <span className="text-primary neon-glow-primary">AHMED</span>
          </div>
          <div className="font-code text-[10px] md:text-[11px] text-primary/40 uppercase tracking-[0.25em] md:tracking-[0.3em] font-bold">
            BUILT WITH ARCHITECTURAL PRECISION. ©2026.
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-6 md:gap-12 font-label-caps text-[11px] tracking-[0.18em] md:tracking-[0.2em] font-black">
          <a
            className="text-on-surface-variant hover:text-primary transition-all hover:-translate-y-1"
            href="https://github.com/almaaz7"
          >
            GITHUB.CORE
          </a>
          <a
            className="text-on-surface-variant hover:text-primary transition-all hover:-translate-y-1"
            href="https://linkedin.com/in/almaazahmed"
          >
            LINKEDIN.NET
          </a>
          <a
            className="text-on-surface-variant hover:text-primary transition-all hover:-translate-y-1"
            href="#"
          >
            TECHNICAL.MD
          </a>
          <a
            className="text-on-surface-variant hover:text-primary transition-all hover:-translate-y-1"
            href="#"
          >
            INFRA_STATUS
          </a>
        </div>
      </div>
    </footer>
  );
}
