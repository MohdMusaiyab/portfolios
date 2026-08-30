export default function Hero() {
  return (
    <header className="pt-32 pb-16 md:pt-48 md:pb-24 border-b border-subtle">
      {/* Eyebrow or Meta Info */}
      <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-12 md:mb-20 gap-4">
        <h2 className="text-sm font-sans uppercase tracking-[0.2em] text-foreground font-bold">
          Neba Fatima
        </h2>
        <p className="text-sm font-sans uppercase tracking-[0.2em] text-muted font-medium">
          Software Developer
        </p>
      </div>

      {/* Main Headline */}
      <div className="max-w-4xl">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight text-foreground">
          Engineering scalable <span className="italic text-muted">systems</span> &<br />
          purposeful interfaces.
        </h1>
      </div>

      {/* Sub-headline / Positioning */}
      <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
        <div className="md:col-span-6 md:col-start-7 lg:col-span-5 lg:col-start-8">
          <p className="text-lg md:text-xl leading-relaxed text-foreground font-sans">
            Computer Science & Engineering student based in India. I build 
            robust backend architectures in Java and Python, with a focus on real-time 
            communication, computer vision, and clean enterprise interfaces.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-8">
            <a
              href="mailto:nebafatima2004@gmail.com"
              className="group inline-flex items-center gap-3 text-sm md:text-base font-sans font-medium uppercase tracking-widest text-foreground transition-colors hover:text-accent relative overflow-hidden"
            >
              <span className="w-8 h-px bg-foreground group-hover:bg-accent transition-colors" />
              <span>Email</span>
            </a>
            
            {/* Animated Link */}
            <a
              href="https://github.com/NebaFatima"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm md:text-base font-sans font-medium uppercase tracking-widest text-muted transition-colors hover:text-foreground"
            >
              <span>GitHub</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>

            {/* Animated Link */}
            <a
              href="https://linkedin.com/in/nebafatima"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm md:text-base font-sans font-medium uppercase tracking-widest text-muted transition-colors hover:text-foreground"
            >
              <span>LinkedIn</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>

            {/* Resume Link */}
            <a
              href="https://drive.google.com/file/d/1dchE3mQzPLGa4SpEEiACs3DrA2s75Tds/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm md:text-base font-sans font-medium uppercase tracking-widest text-muted transition-colors hover:text-foreground"
            >
              <span>Resume</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
