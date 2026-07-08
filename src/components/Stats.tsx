import CountUp from "./CountUp";

export default function Stats() {
  return (
    <section className="mb-20 md:mb-section-gap">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        <div className="glass-card p-6 md:p-10 rounded-2xl sm:col-span-2 relative overflow-hidden group border-l-4 border-l-accent-violet depth-shadow">
          <div className="absolute top-0 right-0 p-4 md:p-6 text-accent-violet opacity-20 group-hover:opacity-40 transition-opacity">
            <span className="material-symbols-outlined text-5xl md:text-7xl">
              dynamic_feed
            </span>
          </div>
          <h3 className="font-label-caps text-[11px] text-accent-violet mb-3 md:mb-4 tracking-[0.2em] font-bold uppercase">
            _EXECUTION_LOG
          </h3>
          <p className="font-body-md text-on-surface leading-relaxed italic text-base md:text-lg pr-12 md:pr-16">
            &quot;Two and a half years of production work across e-commerce and
            government platforms — Python / Django REST services, Celery
            pipelines, Redis caching, Typesense search, and RabbitMQ event
            flows. Sub-100ms latency targets, zero-downtime cutovers.&quot;
          </p>
        </div>
        <div className="glass-card p-6 md:p-10 rounded-2xl flex flex-col justify-center border-l-4 border-l-primary group depth-shadow">
          <div className="text-primary text-4xl md:text-5xl font-black mb-2 tracking-tighter neon-glow-primary group-hover:scale-110 transition-transform origin-left">
            <CountUp to={2.5} suffix="+Y" suffixClassName="text-2xl ml-1" />
          </div>
          <div className="font-label-caps text-[11px] text-on-surface-variant uppercase tracking-widest font-bold">
            Production Ops
          </div>
        </div>
        <div className="glass-card p-6 md:p-10 rounded-2xl flex flex-col justify-center border-l-4 border-l-secondary group depth-shadow">
          <div className="text-secondary text-4xl md:text-5xl font-black mb-2 tracking-tighter neon-glow-secondary group-hover:scale-110 transition-transform origin-left">
            <CountUp to={1} suffix="M+" suffixClassName="text-2xl ml-1" />
          </div>
          <div className="font-label-caps text-[11px] text-on-surface-variant uppercase tracking-widest font-bold">
            Records Indexed
          </div>
        </div>
      </div>
    </section>
  );
}
