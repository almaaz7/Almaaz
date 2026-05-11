export default function CTA() {
  return (
    <section
      className="relative py-14 md:py-24 text-center rounded-3xl md:rounded-[4rem] overflow-hidden border border-primary/20 glass-card depth-shadow"
      id="contact"
    >
      <div className="absolute inset-0 grid-overlay opacity-20" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="relative z-10 px-5 md:px-6">
        <h2 className="text-white mb-6 md:mb-8 uppercase tracking-tighter neon-glow-primary text-3xl sm:text-4xl md:text-5xl font-black">
          Initialize Collaboration?
        </h2>
        <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto mb-10 md:mb-14 opacity-90 text-base md:text-lg">
          Seeking a strategic engineer for{" "}
          <span className="text-white font-bold">high-impact systems</span> or
          technical consultancy? Let&apos;s architect the future together.
        </p>
        <a
          className="inline-flex items-center justify-center gap-3 md:gap-6 bg-primary text-on-primary px-8 md:px-16 py-4 md:py-6 rounded-2xl font-label-caps text-label-caps font-black hover:scale-105 transition-all shadow-[0_0_60px_rgba(0,229,255,0.4)] group depth-shadow"
          href="mailto:almaaz.ahmed.7@gmail.com"
        >
          ESTABLISH_CONNECTION{" "}
          <span className="material-symbols-outlined text-xl md:text-2xl group-hover:translate-x-2 transition-transform">
            send
          </span>
        </a>
      </div>
    </section>
  );
}
