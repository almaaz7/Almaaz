export default function Floating3D() {
  return (
    <div aria-hidden="true">
      <div className="shape-3d animate-float-slow top-[12%] left-[6%] w-40 h-40 md:w-56 md:h-56 bg-primary/30 rounded-3xl rotate-12 blur-3xl" />
      <div className="shape-3d animate-float-medium top-[35%] right-[4%] w-44 h-44 md:w-64 md:h-64 bg-accent-violet/30 rounded-full blur-3xl" />
      <div className="shape-3d animate-float-fast bottom-[10%] left-[12%] w-32 h-32 md:w-48 md:h-48 bg-secondary/30 rotate-45 blur-3xl" />
      <div className="shape-3d animate-float-slow bottom-[30%] right-[18%] w-24 h-24 md:w-40 md:h-40 bg-primary/20 rounded-full blur-3xl" />
    </div>
  );
}
