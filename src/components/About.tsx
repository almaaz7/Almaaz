/* eslint-disable @next/next/no-img-element */
import TiltCard from "./TiltCard";

type Frame = {
  src: string;
  tag: string;
  caption: string;
  accent: "primary" | "secondary" | "accent-violet";
};

const FRAMES: Frame[] = [
  {
    src: "/almaaz1.png",
    tag: "BUILD_MODE",
    caption: "Heads-down at the keyboard — where most of the work happens.",
    accent: "primary",
  },
  {
    src: "/almaaz2.png",
    tag: "EVENT_MODE",
    caption:
      "Tech events and meetups — staying close to the broader engineering community.",
    accent: "accent-violet",
  },
  {
    src: "/almaaz3.png",
    tag: "OFF_KEYBOARD",
    caption: "Reset cycles between sprints — quiet weekends, longer walks.",
    accent: "secondary",
  },
];

const ACCENT = {
  primary: { text: "text-primary", dot: "bg-primary" },
  secondary: { text: "text-secondary", dot: "bg-secondary" },
  "accent-violet": { text: "text-accent-violet", dot: "bg-accent-violet" },
} as const;

export default function About() {
  return (
    <section className="mb-20 md:mb-section-gap">
      <div className="flex items-center gap-4 md:gap-6 mb-10 md:mb-16">
        <h2 className="font-headline-md text-white uppercase tracking-tighter text-2xl md:text-3xl">
          Off the Keyboard
        </h2>
        <div className="flex-1 h-[2px] bg-gradient-to-r from-primary/30 to-transparent" />
        <div className="hidden sm:block font-code text-[11px] text-on-surface-variant uppercase bg-surface-container px-3 py-1 rounded">
          OPERATOR.LOG
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 md:gap-6">
        {FRAMES.map((f) => {
          const a = ACCENT[f.accent];
          return (
            <TiltCard
              key={f.src}
              max={4}
              className="glass-card rounded-2xl overflow-hidden depth-shadow group/frame"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-surface-container-low">
                <img
                  alt={f.tag}
                  src={f.src}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover/frame:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/95 via-surface-container-lowest/10 to-transparent" />
                <div className="absolute top-3 left-3 flex items-center gap-2 px-2.5 py-1 rounded-full bg-surface-container-low/80 backdrop-blur-md border border-white/10">
                  <span className={`w-1.5 h-1.5 rounded-full ${a.dot}`} />
                  <span
                    className={`font-code text-[10px] font-bold uppercase tracking-widest ${a.text}`}
                  >
                    {f.tag}
                  </span>
                </div>
                <div className="absolute bottom-0 inset-x-0 p-4">
                  <p className="text-on-surface text-sm leading-relaxed opacity-90">
                    {f.caption}
                  </p>
                </div>
              </div>
            </TiltCard>
          );
        })}
      </div>
    </section>
  );
}
