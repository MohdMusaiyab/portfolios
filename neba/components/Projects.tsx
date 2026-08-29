export default function Projects() {
  const projects = [
    {
      title: "In-Browser Chatroom",
      description:
        "A zero-install, real-time messaging platform using WebSockets. Engineered with role-based access control, UUID room generation, and lightweight in-memory data structures.",
      stack: "Python, Flask, SocketIO",
      year: "2026",
      link: "https://github.com/NebaFatima", // Assuming they will link to GitHub
    },
    {
      title: "AI-Based Touchless Canvas",
      description:
        "A real-time gesture-controlled drawing system. Optimized rendering pipeline to reduce processing overhead by 50% and implemented EMA smoothing for jitter-free input.",
      stack: "Python, OpenCV, MediaPipe",
      year: "2026",
      link: "https://github.com/NebaFatima",
    },
  ];

  return (
    <section className="py-24 border-b border-subtle">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
        <h3 className="text-sm font-sans uppercase tracking-[0.2em] text-muted font-medium">
          Selected Engineering Work
        </h3>
        <p className="text-base font-sans text-muted max-w-sm md:text-right">
          Architectural studies and functional applications focusing on real-time data and optimization.
        </p>
      </div>

      <div className="border-t border-subtle group/list">
        {projects.map((item, index) => (
          <a
            key={index}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group block py-10 border-b border-subtle transition-all duration-500 -mx-6 px-6 md:-mx-12 md:px-12 hover:bg-neutral-100/80 hover:!opacity-100 group-hover/list:opacity-50"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-4 flex flex-col justify-center">
                <h4 className="font-serif text-3xl text-foreground group-hover:text-accent group-hover:translate-x-3 transition-all duration-500">
                  {item.title}
                </h4>
              </div>
              <div className="md:col-span-5 flex flex-col justify-center">
                <p className="text-base font-sans text-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="md:col-span-2 flex flex-col justify-center">
                <span className="text-sm font-sans uppercase tracking-wider text-muted">
                  {item.stack}
                </span>
              </div>
              <div className="md:col-span-1 flex flex-col justify-center md:text-right">
                <div className="relative flex justify-start md:justify-end items-center w-full min-h-[30px]">
                  {/* Year text slides up and disappears on hover */}
                  <span className="absolute left-0 md:left-auto md:right-0 text-sm font-sans uppercase tracking-wider text-muted transition-all duration-500 group-hover:-translate-y-4 group-hover:opacity-0">
                    {item.year}
                  </span>
                  
                  {/* Arrow slides up from bottom on hover */}
                  <div className="absolute left-0 md:left-auto md:right-0 flex items-center gap-2 text-sm font-sans uppercase tracking-wider text-accent opacity-0 translate-y-4 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 whitespace-nowrap">
                    <span>View</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17l9.2-9.2M17 17V7H7"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
