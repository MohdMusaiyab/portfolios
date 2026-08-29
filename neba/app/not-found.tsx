import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[80vh] flex flex-col items-center justify-center text-center">
      <div className="space-y-6">
        <h1 className="font-serif text-7xl md:text-9xl text-foreground tracking-tight">
          404
        </h1>
        <p className="text-lg md:text-xl font-sans text-muted max-w-md mx-auto leading-relaxed">
          The page you are looking for does not exist, or has been moved.
        </p>
        
        <div className="pt-8">
          <Link 
            href="/"
            className="group inline-flex items-center gap-3 text-sm md:text-base font-sans font-medium uppercase tracking-widest text-foreground transition-colors hover:text-accent relative overflow-hidden"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 rotate-180">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
            <span className="w-8 h-px bg-foreground group-hover:bg-accent transition-colors" />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
