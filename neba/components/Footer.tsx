export default function Footer() {
  return (
    <footer className="py-24">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
        
        <div>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl text-foreground mb-8">
            Let&apos;s build<br />something together.
          </h2>
          <a
            href="mailto:nebafatima2004@gmail.com"
            className="group inline-flex items-center gap-4 text-xl md:text-2xl font-sans text-muted hover:text-foreground transition-colors"
          >
            <span>nebafatima2004@gmail.com</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>

        <div className="flex flex-col md:items-end gap-6">
          <p className="text-base font-sans text-muted">+91 95803 81707</p>
          <a
            href="https://linkedin.com/in/nebafatima"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 text-base font-sans uppercase tracking-widest text-muted hover:text-foreground transition-colors"
          >
            <span>LinkedIn</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300">
              <path d="M7 17l9.2-9.2M17 17V7H7"/>
            </svg>
          </a>
          <a
            href="https://github.com/NebaFatima"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 text-base font-sans uppercase tracking-widest text-muted hover:text-foreground transition-colors"
          >
            <span>GitHub</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300">
              <path d="M7 17l9.2-9.2M17 17V7H7"/>
            </svg>
          </a>
          <a
            href="https://drive.google.com/file/d/1dchE3mQzPLGa4SpEEiACs3DrA2s75Tds/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 text-base font-sans uppercase tracking-widest text-muted hover:text-foreground transition-colors"
          >
            <span>Resume</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-y-1 transition-transform duration-300">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>
            </svg>
          </a>
        </div>

      </div>
      
      <div className="mt-24 pt-8 border-t border-subtle flex justify-between items-center">
        <span className="text-sm font-sans text-muted">© {new Date().getFullYear()} Neba Fatima</span>
        <span className="text-sm font-sans text-muted uppercase tracking-widest">Noida, India</span>
      </div>
    </footer>
  );
}
